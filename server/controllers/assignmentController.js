const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Faculty = require('../models/Faculty');
const Student = require('../models/Student');

// Faculty creates an assignment
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, subject, dueDate } = req.body;

    const faculty = await Faculty.findOne({ userId: req.user.id });
    if (!faculty) return res.status(404).json({ message: 'Faculty profile not found' });

    const assignment = new Assignment({
      title, description, subject, dueDate, createdBy: faculty._id
    });
    await assignment.save();

    res.status(201).json({ message: 'Assignment created successfully', assignment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all assignments (visible to everyone logged in)
exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });
    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Student submits an assignment (file upload)
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.body;

    const student = await Student.findOne({ userId: req.user.id });
    if (!student) return res.status(404).json({ message: 'Student profile not found' });

    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const existing = await Submission.findOne({ assignmentId, studentId: student._id });
    if (existing) {
      existing.submittedFileUrl = req.file.path;
      existing.status = 'submitted';
      await existing.save();
      return res.status(200).json({ message: 'Submission updated', submission: existing });
    }

    const submission = new Submission({
      assignmentId,
      studentId: student._id,
      submittedFileUrl: req.file.path,
      status: 'submitted'
    });
    await submission.save();

    res.status(201).json({ message: 'Assignment submitted successfully', submission });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Faculty views all submissions for one assignment
exports.getSubmissions = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const submissions = await Submission.find({ assignmentId })
      .populate({
        path: 'studentId',
        populate: { path: 'userId', select: 'name email' }
      });
    res.status(200).json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Student checks their own submission status for an assignment
exports.getMySubmission = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) return res.status(404).json({ message: 'Student profile not found' });

    const submission = await Submission.findOne({ assignmentId, studentId: student._id });
    res.status(200).json(submission || null);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};