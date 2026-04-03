const ChatHistory = require('../models/ChatHistory');
const { handleQuery } = require('../ai/intentDetection');

// @desc    Process chat message
// @route   POST /api/chatbot/query
const processChat = async (req, res) => {
    const { userId, message } = req.body;
    try {
        const botResponse = await handleQuery(message);

        let history = await ChatHistory.findOne({ userId });
        if (!history) {
            history = new ChatHistory({ userId, messages: [] });
        }

        history.messages.push({ sender: 'User', text: message });
        history.messages.push({ sender: 'Bot', text: botResponse });

        await history.save();

        res.json({ response: botResponse });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { processChat };
