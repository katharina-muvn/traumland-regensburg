// Newsletter-Anmeldung mit Double-Opt-in über Brevo.
// Brevo schickt die Bestätigungsmail, erst nach dem Klick darin ist die Adresse auf der Liste.
// Nötig in Vercel: BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b._honey) return res.status(200).json({ ok: true });
  const email = String(b.email || '').trim().slice(0, 200);
  const vorname = String(b.vorname || '').trim().slice(0, 80);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.einwilligung !== true) return res.status(400).json({ ok: false, error: 'invalid' });
  const { BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID } = process.env;
  if (!BREVO_API_KEY || !BREVO_LIST_ID || !BREVO_DOI_TEMPLATE_ID) return res.status(503).json({ ok: false, error: 'not_configured' });
  try {
    const r = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email,
        attributes: vorname ? { FIRSTNAME: vorname } : {},
        includeListIds: [Number(BREVO_LIST_ID)],
        templateId: Number(BREVO_DOI_TEMPLATE_ID),
        redirectionUrl: 'https://www.traumland-regensburg.de/newsletter/bestaetigt',
      }),
    });
    if (r.ok || r.status === 204) return res.status(200).json({ ok: true });
    return res.status(502).json({ ok: false });
  } catch {
    return res.status(502).json({ ok: false });
  }
}
