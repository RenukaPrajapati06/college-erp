const Marks = require('../models/Marks');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');

// Faculty enters marks for multiple students at once
exports.addMarks = async (req, res) => {
  try {
    const { subject, examType, totalMarks, records } = req.body;
    // records = [{ studentId, marksObtained }, ...]

    const faculty = await Faculty.findOne({ userId: req.user.id });
    if (!faculty) return res.status(404).json({ message: 'Faculty profile not found' });

    const marksDocs = records.map((r) => ({
      studentId: r.studentId,
      subject,
      examType,
      marksObtained: r.marksObtained,
      totalMarks,
      enteredBy: faculty._id
    }));

    await Marks.insertMany(marksDocs);

    res.status(201).json({ message: 'Marks added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get marks for a specific student (used by student's own view)
exports.getStudentMarks = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) return res.status(404).json({ message: 'Student profile not found' });

    const records = await Marks.find({ studentId: student._id }).sort({ createdAt: -1 });

    res.status(200).json({ records });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all students (for faculty to select and enter marks) - reuses same logic as attendance
exports.getStudentsForMarks = async (req, res) => {
  try {
    const { department, semester } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = semester;

    const students = await Student.find(filter).populate('userId', 'name email');
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};