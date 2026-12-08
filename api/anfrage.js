// Terminanfrage: schickt eine Mail an den Laden, Antworten-Klick geht an die anfragende Person.
// Weg 1: Brevo (wenn BREVO_API_KEY gesetzt ist, dasselbe Konto wie für den Newsletter). Weg 2: FormSubmit. Scheitern beide, meldet die Seite das und bietet WhatsApp an.
const TO = 'willkommen@traumland-regensburg.de';
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FIELDS = ['Anlass', 'Wunschtag', 'Tageszeit', 'name', 'email', 'Telefon', 'Kind', 'Nachricht'];
const LABELS = { name: 'Name', email: 'E-Mail', Kind: 'Kind / Geburtstermin' };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b._honey) return res.status(200).json({ ok: true });
  const name = String(b.name || '').slice(0, 120).trim();
  const email = String(b.email || '').slice(0, 200).trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'invalid' });
  const subject = `Terminanfrage von ${name}: ${b.Anlass || 'Anfrage'}`;
  const rows = FIELDS.filter((f) => b[f]).map((f) => `<tr><td style="padding:6px 14px 6px 0;color:#555;vertical-align:top">${LABELS[f] || f}</td><td style="padding:6px 0"><b>${esc(b[f]).replace(/\n/g, '<br>')}</b></td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#22283a"><p>Neue Anfrage über die Website. <b>Einfach auf „Antworten“ klicken</b>, dann geht Ihre Mail direkt an ${esc(name)}.</p><table>${rows}</table></div>`;

  if (process.env.BREVO_API_KEY) {
    try {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          sender: { name: 'Traumland Website', email: process.env.MAIL_FROM || TO },
          to: [{ email: TO, name: 'Traumland' }],
          replyTo: { email, name },
          subject,
          htmlContent: html,
        }),
      });
      if (r.ok) return res.status(200).json({ ok: true, via: 'brevo' });
    } catch {}
  }
  try {
    const payload = { _subject: subject, _replyto: email, _template: 'table', _captcha: 'false' };
    for (const f of FIELDS) if (b[f]) payload[f] = b[f];
    const r = await fetch(`https://formsubmit.co/ajax/${TO}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://www.traumland-regensburg.de', Referer: 'https://www.traumland-regensburg.de/termin' },
      body: JSON.stringify(payload),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && String(j.success) !== 'false') return res.status(200).json({ ok: true, via: 'formsubmit' });
  } catch {}
  return res.status(502).json({ ok: false });
}
