const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');

exports.getDashboardStats = async (req, res) => {
  try {
    // Basic counts
    const totalStudents = await Student.countDocuments();
    const totalFaculty = await Faculty.countDocuments();

    // Attendance overview: present vs absent count (overall)
    const attendanceAgg = await Attendance.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const attendanceOverview = { present: 0, absent: 0 };
    attendanceAgg.forEach((item) => {
      attendanceOverview[item._id] = item.count;
    });

    // Attendance by subject (average %)
    const attendanceBySubject = await Attendance.aggregate([
      {
        $group: {
          _id: '$subject',
          total: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$status', 'present'] }, 1, 0] } }
        }
      },
      {
        $project: {
          subject: '$_id',
          percentage: { $multiply: [{ $divide: ['$present', '$total'] }, 100] },
          _id: 0
        }
      }
    ]);

    // Marks: average marks per subject
    const marksBySubject = await Marks.aggregate([
      {
        $group: {
          _id: '$subject',
          avgMarks: { $avg: '$marksObtained' },
          avgTotal: { $avg: '$totalMarks' }
        }
      },
      {
        $project: {
          subject: '$_id',
          avgPercentage: { $multiply: [{ $divide: ['$avgMarks', '$avgTotal'] }, 100] },
          _id: 0
        }
      }
    ]);

    // Defaulters: students with attendance below 75%
    const studentAttendance = await Attendance.aggregate([
      {
        $group: {
          _id: '$studentId',
          total: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$status', 'present'] }, 1, 0] } }
        }
      },
      {
        $project: {
          percentage: { $multiply: [{ $divide: ['$present', '$total'] }, 100] }
        }
      },
      { $match: { percentage: { $lt: 75 } } }
    ]);

    const defaulterIds = studentAttendance.map((s) => s._id);
    const defaulters = await Student.find({ _id: { $in: defaulterIds } }).populate('userId', 'name email');

    res.status(200).json({
      totalStudents,
      totalFaculty,
      attendanceOverview,
      attendanceBySubject,
      marksBySubject,
      defaulters
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};