const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['Video', 'Course', 'Documentation', 'Article', 'Book', 'Tool', 'Other'],
      default: 'Article',
    },
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true,
    },
    description: String,
    isFree: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    thumbnail: String,
  },
  { timestamps: true }
);

resourceSchema.index({ skillId: 1 });

module.exports = mongoose.model('Resource', resourceSchema);
