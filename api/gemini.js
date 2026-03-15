// api/gemini.js
// Proxy через OpenRouter — работает в любом регионе, есть бесплатные модели

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API key not configured' });

  try {
    const { type, text, imageBase64, imageMime } = req.body;

    let messages;
    if (type === 'scan' && imageBase64) {
      // Photo scan — vision model
      messages = [{
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: `data:${imageMime};base64,${imageBase64}` } },
          { type: 'text', text: text }
        ]
      }];
    } else {
      // Text search
      messages = [{ role: 'user', content: text }];
    }

    const model = type === 'scan'
      ? 'meta-llama/llama-3.2-11b-vision-instruct:free'
      : 'meta-llama/llama-3.1-8b-instruct:free';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://eyeshadow-vault.vercel.app',
        'X-Title': 'Eyeshadow Vault'
      },
      body: JSON.stringify({ model, messages, temperature: 0.1 })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'OpenRouter error' });
    }

    const result = data.choices?.[0]?.message?.content || '';
    // Return in Gemini-compatible format so frontend works unchanged
    return res.status(200).json({
      candidates: [{ content: { parts: [{ text: result }] } }]
    });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
