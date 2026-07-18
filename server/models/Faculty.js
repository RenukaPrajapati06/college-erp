const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  department: { type: String, required: true },
  subjectsAssigned: [{ type: String }],
  designation: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);