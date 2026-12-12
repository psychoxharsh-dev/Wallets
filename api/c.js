// Click wrapper (click.php jaisa): browser apne domain ke /c/<id> ko kholta hai, yeh function asli affiliate URL server se leke 302 karta hai.
// Address bar mein sirf apna domain dikhta hai; Render ka link kahin nahi dikhta.
const CASHFLIX_SERVER = process.env.CASHFLIX_SERVER || 'https://cash-flix-dytv.onrender.com';

export default async function handler(req, res) {
  const id = String((req.query && req.query.id) || '').replace(/[^A-Za-z0-9]/g, '');
  if (id.length < 8 || id.length > 40) { res.status(404).send('Not found'); return; }
  try {
    const r = await fetch(CASHFLIX_SERVER + '/internal/affurl?cid=' + encodeURIComponent(id), {
      headers: { 'x-click-secret': process.env.CLICK_SECRET || '' }
    });
    if (!r.ok) { res.status(404).send('Not found'); return; }
    const j = await r.json();
    if (!j || !j.url) { res.status(404).send('Not found'); return; }
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
    res.setHeader('Location', j.url);
    res.status(302).end();
  } catch (e) {
    res.status(500).send('Error');
  }
}
