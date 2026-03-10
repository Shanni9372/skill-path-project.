const express = require('express');
const Roadmap = require('../models/Roadmap');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/roadmaps
router.get('/', protect, async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isPublished: true };
    if (category) query.category = category;

    const roadmaps = await Roadmap.find(query)
      .populate('skills.skill')
      .sort({ enrolledCount: -1 });

    res.json({ success: true, count: roadmaps.length, roadmaps });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route GET /api/roadmaps/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id).populate('skills.skill');
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found' });
    res.json({ success: true, roadmap });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route POST /api/roadmaps/:id/enroll
router.post('/:id/enroll', protect, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) return res.status(404).json({ success: false, message: 'Roadmap not found' });

    roadmap.enrolledCount += 1;
    await roadmap.save();

    await User.findByIdAndUpdate(req.user._id, { activeRoadmap: roadmap._id });

    res.json({ success: true, message: 'Enrolled in roadmap', roadmap });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
