const express = require('express');
const { trackTicket, cancelTicket, getRefundStatus, bookTicket } = require('../controllers/ticketController');
const router = express.Router();

router.get('/track/:pnr', trackTicket);
router.put('/cancel/:ticketId', cancelTicket);
router.get('/refund/:ticketId', getRefundStatus);
router.post('/book', bookTicket);

module.exports = router;
