const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Ensure this is set in environment
});

// Route to generate content
app.post('/generate', async (req, res) => {
  const { topic, type } = req.body;

  if (!topic || !type) {
    return res.status(400).json({ error: 'Topic and type are required.' });
  }

  let prompt;
  switch (type) {
    case 'captions':
      prompt = `Generate 5 engaging and creative social media captions for the topic: "${topic}". Make them relevant and suitable for platforms like Instagram or Twitter.`;
      break;
    case 'hashtags':
      prompt = `Generate 20 relevant and popular hashtags for social media posts about "${topic}". List them separated by spaces.`;
      break;
    case 'ideas':
      prompt = `Generate 5 creative and innovative post ideas for social media about "${topic}". Each idea should be a brief description.`;
      break;
    default:
      return res.status(400).json({ error: 'Invalid type. Choose captions, hashtags, or ideas.' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
    });

    const generatedContent = response.choices[0].message.content.trim();
    res.json({ content: generatedContent });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate content. Check API key and try again.' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
