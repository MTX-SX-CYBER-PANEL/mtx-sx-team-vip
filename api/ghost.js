
export default async function handler(req, res) {
  try {
    const { name, team_code } = req.query;
    if (!name || !team_code) { res.status(400).json({ error: "missing" }); return; }
    const target = `http://217.154.239.23:14008/ghost?name=${encodeURIComponent(name)}&team_code=${encodeURIComponent(team_code)}`;
    const r = await fetch(target);
    const text = await r.text();
    res.setHeader('Content-Type','text/plain; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin','*');
    res.status(200).send(text);
  } catch (err) { console.error(err); res.status(500).json({ error: 'proxy error' }); }
}
