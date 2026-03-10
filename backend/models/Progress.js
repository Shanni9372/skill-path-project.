const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true,
    },
    roadmapId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Roadmap',
    },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started',
    },
    completionPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    completedAt: {
      type: Date,
    },
    notes: {
      type: String,
      maxlength: 500,
    },
    timeSpentHours: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

progressSchema.index({ userId: 1, skillId: 1 }, { unique: true });
progressSchema.index({ userId: 1, roadmapId: 1 });

module.exports = mongoose.model('Progress', progressSchema);
