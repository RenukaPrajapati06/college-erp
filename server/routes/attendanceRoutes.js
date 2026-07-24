const express = require('express');
const router = express.Router();
const { verifyToken, isFaculty, isStudent } = require('../middleware/authMiddleware');
const {
  markAttendance, getStudentAttendance, getStudentsForAttendance
} = require('../controllers/attendanceController');

router.post('/mark', verifyToken, isFaculty, markAttendance);
router.get('/students-list', verifyToken, isFaculty, getStudentsForAttendance);
router.get('/my-attendance', verifyToken, isStudent, getStudentAttendance);

module.exports = router;