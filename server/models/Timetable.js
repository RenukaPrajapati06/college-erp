const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  section: { type: String },
  day: { type: String, required: true },
  periods: [{
    time: String,
    subject: String,
    facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Timetable', timetableSchema);