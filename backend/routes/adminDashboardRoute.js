const express = require('express');
const router = express.Router();
const { auth, isAdmin } = require('../middleware/authMiddleware');
const { adminDashboard } = require('../controllers/adminDashboard');

router.get('/dashboard', auth, isAdmin, adminDashboard);

module.exports = router;
