const express = require('express');
const router = express.Router();
const { verifyToken, isFaculty, isStudent } = require('../middleware/authMiddleware');
const {
  addMarks, getStudentMarks, getStudentsForMarks
} = require('../controllers/marksController');

router.post('/add', verifyToken, isFaculty, addMarks);
router.get('/students-list', verifyToken, isFaculty, getStudentsForMarks);
router.get('/my-marks', verifyToken, isStudent, getStudentMarks);

module.exports = router;