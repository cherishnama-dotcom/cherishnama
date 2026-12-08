// Same-origin inquiry endpoint. The browser posts here (cherishnama.com/api/inquiry),
// and this server forwards it to Web3Forms. No cross-origin request from the browser.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }
  try {
    const d = (req.body && typeof req.body === 'object') ? req.body : {};
    if (d.botcheck) return res.status(200).json({ success: true });

    const resp = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: 'db03ae5c-4697-4f75-8706-9a9df4a83a25',
        subject: 'New inquiry from Cherishnama website',
        from_name: 'Cherishnama Website',
        Name: d.name || '',
        'Email or phone': d.contact || '',
        'Event type': d.eventType || '',
        'Event date': d.eventDate || '',
        'Guest count': d.guests || '',
        Message: d.message || ''
      })
    });

    const result = await resp.json().catch(() => ({ success: false }));
    return res.status(resp.ok ? 200 : 502).json(result);
  } catch (e) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}
