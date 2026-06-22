const express = require('express');
const router = express.Router();
const { register, login, updateProfile, forgotPassword, resetPassword } = require('../controll/auth-controll');
const { protect } = require('../middleware/auth-middleware');

router.post('/register', register);
router.post('/login', login);
router.put('/update-profile', protect, updateProfile);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;
