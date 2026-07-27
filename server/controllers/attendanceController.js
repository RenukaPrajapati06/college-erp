const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const sendEmail = require('../config/emailConfig');
const User = require('../models/User');

// Faculty marks attendance for multiple students at once
exports.markAttendance = async (req, res) => {
  try {
    const { subject, date, records } = req.body;

    const faculty = await Faculty.findOne({ userId: req.user.id });
    if (!faculty) return res.status(404).json({ message: 'Faculty profile not found' });

    const attendanceDocs = records.map((r) => ({
      studentId: r.studentId,
      subject,
      date,
      status: r.status,
      markedBy: faculty._id
    }));

    await Attendance.insertMany(attendanceDocs);

    // Send email to absent students (don't block the response on this)
    const absentRecords = records.filter((r) => r.status === 'absent');
    for (const r of absentRecords) {
      const student = await Student.findById(r.studentId).populate('userId', 'name email');
      if (student?.userId?.email) {
        sendEmail(
          student.userId.email,
          `Absence Recorded - ${subject}`,
          `Hi ${student.userId.name},\n\nYou were marked absent for ${subject} on ${date}.\n\nRegards,\nCollege ERP`
        );
      }
    }

    res.status(201).json({ message: 'Attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get attendance for a specific student (used by student's own view)
exports.getStudentAttendance = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) return res.status(404).json({ message: 'Student profile not found' });

    const records = await Attendance.find({ studentId: student._id }).sort({ date: -1 });

    const total = records.length;
    const present = records.filter(r => r.status === 'present').length;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

    res.status(200).json({ records, total, present, percentage });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all students (for faculty to select and mark attendance)
exports.getStudentsForAttendance = async (req, res) => {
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