const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetRole: { type: String, enum: ['all', 'student', 'faculty'], default: 'all' }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);