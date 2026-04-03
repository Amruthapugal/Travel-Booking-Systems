const express = require('express');
const { registerUser, loginUser, registerAdmin, loginAdmin, getPendingUsers, updateUserStatus } = require('../controllers/authController');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/admin/register', registerAdmin);
router.post('/admin/login', loginAdmin);

// Admin only routes (Should add admin middleware later if exists)
router.get('/users/pending', getPendingUsers);
router.put('/users/:id/status', updateUserStatus);

module.exports = router;
