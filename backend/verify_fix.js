const mongoose = require('mongoose');
const Ticket = require('./models/Ticket');

async function verifyFix() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/travelgenie');
        console.log('Connected to MongoDB');

        const testPnr = 'PNR07ST92';
        const testTicketId = 'TIDE0PQ1L';

        // Simulate getRefundStatus logic
        console.log(`\nTesting lookup with PNR: ${testPnr}`);
        const ticketByPnr = await Ticket.findOne({
            $or: [{ ticketId: testPnr }, { pnr: testPnr }]
        });

        if (ticketByPnr && ticketByPnr.pnr === testPnr) {
            console.log('SUCCESS: Ticket found by PNR');
        } else {
            console.error('FAILURE: Ticket NOT found by PNR');
        }

        console.log(`\nTesting lookup with Ticket ID: ${testTicketId}`);
        const ticketById = await Ticket.findOne({
            $or: [{ ticketId: testTicketId }, { pnr: testTicketId }]
        });

        if (ticketById && ticketById.ticketId === testTicketId) {
            console.log('SUCCESS: Ticket found by Ticket ID');
        } else {
            console.error('FAILURE: Ticket NOT found by Ticket ID');
        }

    } catch (err) {
        console.error('Error during verification:', err.message);
    } finally {
        await mongoose.disconnect();
    }
}

verifyFix();
