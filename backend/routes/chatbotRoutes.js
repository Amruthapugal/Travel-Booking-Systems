const express = require('express');
const { processChat } = require('../controllers/chatbotController');
const router = express.Router();

router.post('/query', processChat);

module.exports = router;
