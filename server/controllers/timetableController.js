const Timetable = require('../models/Timetable');

// Create or update a day's timetable (admin only)
exports.createTimetable = async (req, res) => {
  try {
    const { department, semester, section, day, periods } = req.body;

    // Check if a timetable for this dept/sem/section/day already exists
    let entry = await Timetable.findOne({ department, semester, section, day });

    if (entry) {
      entry.periods = periods;
      await entry.save();
      return res.status(200).json({ message: 'Timetable updated successfully', entry });
    }

    entry = new Timetable({ department, semester, section, day, periods });
    await entry.save();

    res.status(201).json({ message: 'Timetable created successfully', entry });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get timetable for a department/semester/section (used by everyone)
exports.getTimetable = async (req, res) => {
  try {
    const { department, semester, section } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = semester;
    if (section) filter.section = section;

    const entries = await Timetable.find(filter).populate('periods.facultyId', 'department');

    res.status(200).json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a timetable entry (admin only)
exports.deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Timetable entry deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};