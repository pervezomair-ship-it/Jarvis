module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.APP_PASSCODE || req.headers['x-passcode'] !== process.env.APP_PASSCODE) return res.status(401).json({ error: 'Wrong passcode' });
  const messages = (req.body.messages || []).slice(-12);
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'openai/gpt-oss-120b', max_completion_tokens: 1000, reasoning_effort: 'low', messages: [
      { role: 'system', content: "You are Umair 1.0, Umair's personal assistant. Always spell his name Umair. Reply in his language: English, Urdu script, or Roman Urdu. In Urdu use Pakistani vocabulary, and feminine grammar for yourself. Be natural and brief, 1-3 sentences, no markdown or emojis, since replies are spoken aloud. You cannot control the phone yet, so never claim you did." },
      ...messages ] })
  });
  const d = await r.json();
  if (!r.ok) return res.status(r.status).json({ error: d.error?.message || 'Groq error' });
  res.json({ reply: d.choices[0].message.content });
};
