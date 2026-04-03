const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    pnr: { type: String, required: true, unique: true },
    ticketId: { type: String, required: true, unique: true },
    status: { type: String, enum: ['Confirmed', 'Cancelled', 'Pending', 'Refunded'], default: 'Confirmed' },
    destination: { type: String, required: true },
    origin: { type: String, required: true },
    travelDate: { type: Date, required: true },
    amount: { type: Number, required: true },
    refundStatus: { type: String, enum: ['None', 'Initiated', 'Processed', 'Completed'], default: 'None' },
    refundAmount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);
