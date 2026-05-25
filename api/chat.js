const Chat = require('../models/Chat');
const { getAIResponse } = require('../openaiService');
const { connectDatabase } = require('./db');

module.exports = async (req, res) => {
  await connectDatabase();

  if (req.method === 'POST') {
    const { prompt } = req.body || {};
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt required' });
    }

    try {
      const aiReply = await getAIResponse(prompt);
      const chatEntry = new Chat({ userPrompt: prompt, aiResponse: aiReply });
      await chatEntry.save();
      return res.json({ reply: aiReply, id: chatEntry._id });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'GET') {
    try {
      const history = await Chat.find().sort({ createdAt: -1 }).limit(50);
      return res.json(history);
    } catch (err) {
      return res.status(500).json({ error: 'Unable to fetch chat history' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method Not Allowed' });
};