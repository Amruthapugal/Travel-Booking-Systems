const Ticket = require('../models/Ticket');

// @desc    Get ticket by PNR
// @route   GET /api/tickets/track/:pnr
const trackTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({ pnr: req.params.pnr });
        if (ticket) {
            res.json(ticket);
        } else {
            res.status(404).json({ message: 'Ticket not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel ticket
// @route   PUT /api/tickets/cancel/:ticketId
const cancelTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            $or: [{ ticketId: req.params.ticketId }, { pnr: req.params.ticketId }]
        });
        if (ticket) {
            ticket.status = 'Cancelled';
            ticket.refundStatus = 'Initiated';
            ticket.refundAmount = ticket.amount * 0.8; // 80% refund policy
            const updatedTicket = await ticket.save();
            res.json(updatedTicket);
        } else {
            res.status(404).json({ message: 'Ticket not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get refund status
// @route   GET /api/tickets/refund/:ticketId
const getRefundStatus = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            $or: [{ ticketId: req.params.ticketId }, { pnr: req.params.ticketId }]
        });
        if (ticket) {
            res.json({
                ticketId: ticket.ticketId,
                pnr: ticket.pnr,
                refundStatus: ticket.refundStatus,
                refundAmount: ticket.refundAmount
            });
        } else {
            res.status(404).json({ message: 'Ticket not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Book a new ticket
// @route   POST /api/tickets/book
const bookTicket = async (req, res) => {
    const { userId, origin, destination, travelDate, amount } = req.body;
    try {
        const pnr = 'PNR' + Math.random().toString(36).substr(2, 6).toUpperCase();
        const ticketId = 'TID' + Math.random().toString(36).substr(2, 6).toUpperCase();

        const ticket = await Ticket.create({
            userId,
            pnr,
            ticketId,
            origin,
            destination,
            travelDate,
            amount,
            status: 'Confirmed'
        });

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { trackTicket, cancelTicket, getRefundStatus, bookTicket };
