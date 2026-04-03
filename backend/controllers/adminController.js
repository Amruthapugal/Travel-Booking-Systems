const User = require('../models/User');
const Ticket = require('../models/Ticket');
const ChatHistory = require('../models/ChatHistory');

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalTickets = await Ticket.countDocuments();
        const refundRequests = await Ticket.countDocuments({ refundStatus: { $ne: 'None' } });

        // Calculate chatbot usage (total messages)
        const histories = await ChatHistory.find({});
        let chatbotUsage = 0;
        histories.forEach(h => {
            chatbotUsage += h.messages.length;
        });

        // Get recent queries (last 5 chat sessions with user names)
        const recentHistories = await ChatHistory.find({})
            .sort({ updatedAt: -1 })
            .limit(5)
            .populate('userId', 'name');

        const recentQueries = recentHistories.map(h => {
            const lastUserMessage = h.messages.filter(m => m.sender === 'User').pop();
            return {
                id: h._id,
                userName: h.userId ? h.userId.name : 'Unknown User',
                lastMessage: lastUserMessage ? lastUserMessage.text : 'No messages',
                updatedAt: h.updatedAt
            };
        });

        // Simple usage analytics (last 7 days - mock but structured)
        const usageAnalytics = [60, 80, 40, 90, 70, 85, 95];

        res.json({
            stats: {
                totalUsers,
                totalTickets,
                refundRequests,
                chatbotUsage
            },
            recentQueries,
            usageAnalytics
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboardStats };
