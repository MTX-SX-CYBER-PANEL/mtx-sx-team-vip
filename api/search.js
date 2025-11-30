
export default async function handler(req, res) {
  try {
    const { region, nickname } = req.query;
    if (!region || !nickname) { res.status(400).json({ error: "missing" }); return; }
    const target = `https://danger-search-nickname.vercel.app/name/${encodeURIComponent(region)}?nickname=${encodeURIComponent(nickname)}`;
    const r = await fetch(target);
    const data = await r.json();
    res.setHeader('Content-Type','application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin','*');
    res.status(200).json(data);
  } catch(err){ console.error(err); res.status(500).json({ error: 'proxy error' }); }
}
