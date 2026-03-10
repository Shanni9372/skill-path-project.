const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Roadmap title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    estimatedDuration: {
      type: String,
      default: '3-6 months',
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Intermediate',
    },
    skills: [
      {
        skill: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Skill',
          required: true,
        },
        order: {
          type: Number,
          required: true,
        },
        isRequired: {
          type: Boolean,
          default: true,
        },
      },
    ],
    color: {
      type: String,
      default: '#6366f1',
    },
    icon: {
      type: String,
      default: '🎯',
    },
    enrolledCount: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

roadmapSchema.index({ category: 1 });

module.exports = mongoose.model('Roadmap', roadmapSchema);
