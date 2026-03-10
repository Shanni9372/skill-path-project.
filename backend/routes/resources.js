const express = require('express');
const Resource = require('../models/Resource');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/resources
router.get('/', protect, async (req, res) => {
  try {
    const { skillId, type } = req.query;
    const query = {};
    if (skillId) query.skillId = skillId;
    if (type) query.type = type;

    const resources = await Resource.find(query).populate('skillId', 'skillName category');
    res.json({ success: true, resources });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
