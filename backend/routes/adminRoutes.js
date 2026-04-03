const express = require('express');
const { getDashboardStats } = require('../controllers/adminController');
const router = express.Router();

// Admin only routes
router.get('/stats', getDashboardStats);

module.exports = router;
