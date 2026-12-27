module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.APP_PASSCODE || req.headers['x-passcode'] !== process.env.APP_PASSCODE) return res.status(401).end();
  const r = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + process.env.VOICE_ID, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: String(req.body.text || '').slice(0, 600), model_id: 'eleven_v3' })
  });
  if (!r.ok) return res.status(r.status).send(await r.text());
  res.setHeader('Content-Type', 'audio/mpeg');
  res.send(Buffer.from(await r.arrayBuffer()));
};
