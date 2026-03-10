const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    skillName: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      unique: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Web Development', 'Data Science', 'DevOps', 'Mobile Development', 'Cybersecurity', 'Database', 'Other'],
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    description: {
      type: String,
      required: true,
    },
    estimatedHours: {
      type: Number,
      default: 20,
    },
    tags: [String],
    icon: {
      type: String,
      default: '⭐',
    },
    xpReward: {
      type: Number,
      default: 100,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, difficulty: 1 });
skillSchema.index({ tags: 1 });

module.exports = mongoose.model('Skill', skillSchema);
