const Notice = require('../models/Notice');
const sendEmail = require('../config/emailConfig');
const User = require('../models/User');

// Post a notice (admin or faculty)
exports.createNotice = async (req, res) => {
  try {
    const { title, description, targetRole } = req.body;

    const notice = new Notice({
      title,
      description,
      postedBy: req.user.id,
      targetRole: targetRole || 'all'
    });

    await notice.save();

    // Send email to relevant users (don't block response)
    const filter = targetRole && targetRole !== 'all' ? { role: targetRole } : {};
    const recipients = await User.find(filter);

    for (const user of recipients) {
      sendEmail(
        user.email,
        `New Notice: ${title}`,
        `Hi ${user.name},\n\n${description}\n\nRegards,\nCollege ERP`
      );
    }

    res.status(201).json({ message: 'Notice posted successfully', notice });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get notices relevant to the logged-in user's role
exports.getNotices = async (req, res) => {
  try {
    const role = req.user.role;

    const notices = await Notice.find({
      $or: [{ targetRole: 'all' }, { targetRole: role }]
    })
      .populate('postedBy', 'name role')
      .sort({ createdAt: -1 });

    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a notice (only the person who posted it, or admin)
exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ message: 'Notice not found' });

    if (notice.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this notice' });
    }

    await Notice.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Notice deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};