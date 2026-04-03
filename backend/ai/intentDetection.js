const Ticket = require('../models/Ticket');

// Simple regex based intent detection
const detectIntent = (text) => {
    const lowerText = text.toLowerCase();

    // Regex for PNR (e.g., PNR07ST92)
    const pnrMatch = text.match(/PNR[A-Z0-9]{5,}/i);
    // Regex for Ticket ID (e.g., TIDE0PQ1L)
    const ticketIdMatch = text.match(/TID[A-Z0-9]{5,}/i);

    const id = pnrMatch ? pnrMatch[0].toUpperCase() : (ticketIdMatch ? ticketIdMatch[0].toUpperCase() : null);

    // Cancel Ticket
    if (lowerText.includes('cancel')) {
        return { intent: 'cancel_ticket', id };
    }

    // Refund Status
    if (lowerText.includes('refund')) {
        return { intent: 'refund_status', id };
    }

    // Track PNR
    if (lowerText.includes('track') || lowerText.includes('status') || (lowerText.includes('pnr') && !id) || (id && lowerText.includes('pnr') && lowerText.length > 15)) {
        return { intent: 'track_ticket', id };
    }

    // Trip Planning
    if (lowerText.includes('plan') || lowerText.includes('trip') || lowerText.includes('suggest')) {
        return { intent: 'trip_planner' };
    }

    // If just an ID is provided, assume track
    if (id && lowerText.length < 15) {
        return { intent: 'track_ticket', id };
    }

    return { intent: 'general_query' };
};

const handleQuery = async (query) => {
    const result = detectIntent(query);
    const id = result.id;

    switch (result.intent) {
        case 'track_ticket':
            if (!id) return "Please provide your PNR number or Ticket ID to track the ticket.";
            const ticket = await Ticket.findOne({
                $or: [{ pnr: id }, { ticketId: id }]
            });
            if (!ticket) return `No ticket found with ID ${id}.`;
            return `🎟️ Ticket Status for ${id}: ${ticket.status}. Journey: ${ticket.origin} to ${ticket.destination} on ${new Date(ticket.travelDate).toLocaleDateString()}.`;

        case 'cancel_ticket':
            if (id) {
                return `To cancel ticket ${id}, please navigate to the 'Cancel Ticket' page and enter this ID. (Our policy: 80% refund for cancellations).`;
            }
            return "To cancel a ticket, please navigate to the 'Cancel Ticket' page or provide your PNR/Ticket ID here.";

        case 'refund_status':
            if (id) {
                const refundTicket = await Ticket.findOne({
                    $or: [{ pnr: id }, { ticketId: id }]
                });
                if (!refundTicket) return `No ticket found with ID ${id} to check refund status.`;
                if (refundTicket.status !== 'Cancelled') return `Ticket ${id} is currently ${refundTicket.status}. Refund is only applicable for cancelled tickets.`;
                return `💰 Refund Status for ${id}: ${refundTicket.refundStatus}. Amount: $${refundTicket.refundAmount}.`;
            }
            return "You can check your refund status in the 'Refund Status' section or by providing your PNR/Ticket ID here.";

        case 'trip_planner':
            return "I can help you plan your trip! 🌍 Tell me your destination and budget, or ask for suggestions.";

        default:
            return "I'm TravelGenie AI. 🤖 I can help you track tickets, check refund status, or plan your next trip. How can I assist you today?";
    }
};

module.exports = { detectIntent, handleQuery };
