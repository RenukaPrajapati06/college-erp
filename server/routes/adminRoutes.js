const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const {
  getAllStudents, addStudent, updateStudent, deleteStudent,
  getAllFaculty, addFaculty, updateFaculty, deleteFaculty
} = require('../controllers/adminController');

// All routes here require login + admin role
router.use(verifyToken, isAdmin);

router.get('/students', getAllStudents);
router.post('/students', addStudent);
router.put('/students/:id', updateStudent);
router.delete('/students/:id', deleteStudent);

router.get('/faculty', getAllFaculty);
router.post('/faculty', addFaculty);
router.put('/faculty/:id', updateFaculty);
router.delete('/faculty/:id', deleteFaculty);

module.exports = router;