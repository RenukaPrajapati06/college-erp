const User = require('../models/User');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const bcrypt = require('bcryptjs');

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('userId', 'name email phone');
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add a student (creates User + Student together)
exports.addStudent = async (req, res) => {
  try {
    const { name, email, password, phone, rollNumber, department, semester, section, admissionYear } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role: 'student', phone });
    await newUser.save();

    const newStudent = new Student({
      userId: newUser._id, rollNumber, department, semester, section, admissionYear
    });
    await newStudent.save();

    res.status(201).json({ message: 'Student added successfully', student: newStudent });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update a student
exports.updateStudent = async (req, res) => {
  try {
    const { department, semester, section, admissionYear } = req.body;
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { department, semester, section, admissionYear },
      { new: true }
    );
    res.status(200).json({ message: 'Student updated', student: updated });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    await User.findByIdAndDelete(student.userId);
    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all faculty
exports.getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find().populate('userId', 'name email phone');
    res.status(200).json(faculty);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add faculty
exports.addFaculty = async (req, res) => {
  try {
    const { name, email, password, phone, department, subjectsAssigned, designation } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role: 'faculty', phone });
    await newUser.save();

    const newFaculty = new Faculty({
      userId: newUser._id, department, subjectsAssigned, designation
    });
    await newFaculty.save();

    res.status(201).json({ message: 'Faculty added successfully', faculty: newFaculty });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update faculty
exports.updateFaculty = async (req, res) => {
  try {
    const { department, subjectsAssigned, designation } = req.body;
    const updated = await Faculty.findByIdAndUpdate(
      req.params.id,
      { department, subjectsAssigned, designation },
      { new: true }
    );
    res.status(200).json({ message: 'Faculty updated', faculty: updated });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete faculty
exports.deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: 'Faculty not found' });

    await User.findByIdAndDelete(faculty.userId);
    await Faculty.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Faculty deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};