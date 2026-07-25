const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { createNotice, getNotices, deleteNotice } = require('../controllers/noticeController');

router.post('/create', verifyToken, createNotice); // admin or faculty (checked via targetRole logic, kept simple)
router.get('/view', verifyToken, getNotices);
router.delete('/:id', verifyToken, deleteNotice);

module.exports = router;