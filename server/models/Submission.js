const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  submittedFileUrl: { type: String, required: true },
  status: { type: String, enum: ['submitted', 'late', 'graded'], default: 'submitted' }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);