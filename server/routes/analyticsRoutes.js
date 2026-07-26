const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const { getDashboardStats } = require('../controllers/analyticsController');

router.get('/stats', verifyToken, isAdmin, getDashboardStats);

module.exports = router;