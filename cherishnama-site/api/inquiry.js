// Same-origin inquiry endpoint. The browser posts here (cherishnama.com/api/inquiry),
// and this server forwards it to Web3Forms. No cross-origin request from the browser.

const WEB3FORMS_KEY = 'db03ae5c-4697-4f75-8706-9a9df4a83a25';

async function sendToWeb3Forms(fields) {
  const resp = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...fields })
  });
  const text = await resp.text();
  let json;
  try { json = JSON.parse(text); } catch (e) { json = null; }
  return { status: resp.status, ok: resp.ok, text, json };
}

export default async function handler(req, res) {
  if (req.method === 'GET' && req.query && req.query.diag === '1') {
    try {
      const r = await sendToWeb3Forms({
        subject: 'DIAG test (please ignore)',
        from_name: 'Cherishnama Website',
        Name: 'Diag Test',
        'Email or phone': 'diag@cherishnama.com',
        Message: 'Diagnostic test from server'
      });
      return res.status(200).json({ diag: true, hasFetch: typeof fetch, upstreamStatus: r.status, upstreamBody: r.text });
    } catch (e) {
      return res.status(200).json({ diag: true, hasFetch: typeof fetch, error: String((e && e.message) || e) });
    }
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const d = (req.body && typeof req.body === 'object') ? req.body : {};
    if (d.botcheck) return res.status(200).json({ success: true });

    const r = await sendToWeb3Forms({
      subject: 'New inquiry from Cherishnama website',
      from_name: 'Cherishnama Website',
      Name: d.name || '',
      'Email or phone': d.contact || '',
      'Event type': d.eventType || '',
      'Event date': d.eventDate || '',
      'Guest count': d.guests || '',
      Message: d.message || ''
    });

    if (r.json && r.json.success) return res.status(200).json({ success: true });
    return res.status(200).json({ success: false, message: (r.json && r.json.message) || 'Upstream error' });
  } catch (e) {
    return res.status(200).json({ success: false, message: 'Server error' });
  }
}
