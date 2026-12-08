// Terminanfrage: schickt eine Mail an den Laden, Antworten-Klick geht an die anfragende Person.
// Weg 1: Resend (wenn RESEND_API_KEY gesetzt ist). Weg 2: FormSubmit. Scheitern beide, meldet die Seite das und bietet WhatsApp an.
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

  if (process.env.RESEND_API_KEY) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.MAIL_FROM || 'Traumland Website <anfrage@traumland-regensburg.de>', to: [TO], reply_to: email, subject, html }),
      });
      if (r.ok) return res.status(200).json({ ok: true, via: 'resend' });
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
