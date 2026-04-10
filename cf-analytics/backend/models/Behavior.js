const mongoose = require('mongoose');

const BehaviorSchema = new mongoose.Schema({
  handle: { type: String, required: true, index: true },
  contest_count: { type: Number, index: true },
  growth_velocity: { type: Number },
  time_to_1400: { type: Number },
  time_to_1600: { type: Number },
  upsolve_ratio: { type: Number },
  in_contest_solve_ratio: { type: Number },
  avg_difficulty: { type: Number, index: true },
  submission_freq: { type: Number },
  active_days: { type: Number },
  accuracy: { type: Number },
  total_problems_solved: { type: Number },
  rating: { type: Number, index: true },
  rank: { type: String, index: true },
  title: { type: String },
  city: { type: String },
  organization: { type: String },
  registration_year: { type: Number },
}, {
  collection: 'behavior_396',
  timestamps: false,
});

// Compound indexes for frequent queries
BehaviorSchema.index({ contest_count: 1, avg_difficulty: 1 });
BehaviorSchema.index({ rating: 1, rank: 1 });

module.exports = mongoose.model('Behavior', BehaviorSchema);
