const mongoose = require('mongoose');
const Ticket = require('./models/Ticket');

async function checkTicket() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/travelgenie');
        console.log('Connected to MongoDB');
        const pnr = 'PNR07ST92';
        const ticket = await Ticket.findOne({ pnr });
        if (ticket) {
            console.log('Ticket found:', JSON.stringify(ticket, null, 2));
        } else {
            console.log('Ticket not found with PNR:', pnr);
            const allTickets = await Ticket.find({}).limit(5);
            console.log('Some tickets in DB:', JSON.stringify(allTickets, null, 2));
        }
    } catch (err) {
        console.error('Connection error:', err.message);
    } finally {
        await mongoose.disconnect();
    }
}

checkTicket();
