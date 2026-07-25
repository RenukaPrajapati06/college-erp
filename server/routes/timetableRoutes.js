const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const {
  createTimetable, getTimetable, deleteTimetable
} = require('../controllers/timetableController');

router.post('/create', verifyToken, isAdmin, createTimetable);
router.get('/view', verifyToken, getTimetable); // any logged-in role can view
router.delete('/:id', verifyToken, isAdmin, deleteTimetable);

module.exports = router;