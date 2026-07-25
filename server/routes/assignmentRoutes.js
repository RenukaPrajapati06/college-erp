const express = require('express');
const router = express.Router();
const { verifyToken, isFaculty, isStudent } = require('../middleware/authMiddleware');
const upload = require('../config/multerConfig');
const {
  createAssignment, getAssignments, submitAssignment, getSubmissions, getMySubmission
} = require('../controllers/assignmentController');

router.post('/create', verifyToken, isFaculty, createAssignment);
router.get('/all', verifyToken, getAssignments);
router.post('/submit', verifyToken, isStudent, upload.single('file'), submitAssignment);
router.get('/submissions/:assignmentId', verifyToken, isFaculty, getSubmissions);
router.get('/my-submission/:assignmentId', verifyToken, isStudent, getMySubmission);

module.exports = router;