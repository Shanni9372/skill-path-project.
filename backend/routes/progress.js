const express = require('express');
const Progress = require('../models/Progress');
const User = require('../models/User');
const Skill = require('../models/Skill');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/progress/user
router.get('/user', protect, async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user._id })
      .populate('skillId')
      .populate('roadmapId')
      .sort({ updatedAt: -1 });

    const stats = {
      totalSkills: progress.length,
      completed: progress.filter(p => p.status === 'completed').length,
      inProgress: progress.filter(p => p.status === 'in_progress').length,
      totalXp: req.user.xp,
      level: req.user.level,
      streak: req.user.streak,
    };

    res.json({ success: true, progress, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route POST /api/progress/update
router.post('/update', protect, async (req, res) => {
  try {
    const { skillId, roadmapId, status, completionPercentage, notes, timeSpentHours } = req.body;

    let progress = await Progress.findOne({ userId: req.user._id, skillId });

    const wasCompleted = progress?.status === 'completed';

    if (progress) {
      progress.status = status || progress.status;
      progress.completionPercentage = completionPercentage ?? progress.completionPercentage;
      if (notes) progress.notes = notes;
      if (timeSpentHours) progress.timeSpentHours += timeSpentHours;
      if (status === 'completed' && !wasCompleted) {
        progress.completedAt = new Date();
      }
      await progress.save();
    } else {
      progress = await Progress.create({
        userId: req.user._id,
        skillId,
        roadmapId,
        status: status || 'in_progress',
        completionPercentage: completionPercentage || 0,
        notes,
        timeSpentHours: timeSpentHours || 0,
        completedAt: status === 'completed' ? new Date() : undefined,
      });
    }

    // Award XP for completion
    if (status === 'completed' && !wasCompleted) {
      const skill = await Skill.findById(skillId);
      const xpGain = skill?.xpReward || 100;
      const user = await User.findById(req.user._id);
      user.xp += xpGain;
      user.level = user.calculateLevel();
      await user.save();
    }

    await progress.populate('skillId');
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route GET /api/progress/roadmap/:roadmapId
router.get('/roadmap/:roadmapId', protect, async (req, res) => {
  try {
    const progress = await Progress.find({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    }).populate('skillId');

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
