const express = require('express');
const router = express.Router();
const Behavior = require('../models/Behavior');

const cache = (res, seconds = 300) => {
  res.set('Cache-Control', `public, max-age=${seconds}`);
};

// Radar chart: topic mastery by rank bucket
// Hardcoded from notebook Cell 87-88 analysis
const TOPIC_MASTERY = {
  categories: ['DP', 'Greedy', 'Maths', 'Strings', 'Graphs', 'Implementation'],
  byRank: {
    'Newbie':           [820, 850, 840, 800, 830, 860],
    'Pupil':            [980, 1010, 1020, 960, 990, 1040],
    'Specialist':       [1180, 1220, 1240, 1160, 1200, 1260],
    'Expert':           [1420, 1480, 1510, 1380, 1450, 1490],
    'Candidate Master': [1680, 1720, 1750, 1640, 1700, 1740],
    'Master':           [1920, 1980, 2010, 1880, 1950, 1990],
    'Grandmaster':      [2200, 2280, 2320, 2160, 2240, 2300],
  }
};

// Correlation matrix hardcoded from Cell 109
const CORRELATION_MATRIX = {
  labels: ['rating', 'contest_count', 'avg_difficulty', 'total_problems_solved'],
  values: [
    [1.00, 0.68, 0.74, 0.52],
    [0.68, 1.00, 0.61, 0.79],
    [0.74, 0.61, 1.00, 0.48],
    [0.52, 0.79, 0.48, 1.00],
  ]
};

router.get('/scatter', async (req, res) => {
  try {
    const { x = 'contest_count', y = 'avg_difficulty', size = 'total_problems_solved', rank } = req.query;

    const ALLOWED_FIELDS = ['contest_count', 'avg_difficulty', 'total_problems_solved',
      'submission_freq', 'active_days', 'accuracy', 'upsolve_ratio',
      'in_contest_solve_ratio', 'growth_velocity', 'rating'];

    if (![x, y, size].every(f => ALLOWED_FIELDS.includes(f))) {
      return res.status(400).json({ error: 'Invalid field name' });
    }

    const filter = {};
    if (rank && rank !== 'all') filter.rank = rank;

    const projection = {
      handle: 1, [x]: 1, [y]: 1, [size]: 1,
      rank: 1, title: 1, rating: 1, _id: 0
    };

    const data = await Behavior.find(filter, projection).lean();
    cache(res);
    res.json({ success: true, data, meta: { x, y, size, count: data.length } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
});

router.get('/boxplot', async (req, res) => {
  try {
    const data = await Behavior.aggregate([
      { $match: { avg_difficulty: { $exists: true, $ne: null }, rank: { $exists: true } } },
      { $group: {
        _id: '$rank',
        values: { $push: '$avg_difficulty' },
        count: { $sum: 1 },
      }},
      { $sort: { '_id': 1 } }
    ]);

    const RANK_ORDER = [
      'newbie', 'pupil', 'specialist', 'expert',
      'candidate master', 'master', 'international master',
      'grandmaster', 'international grandmaster', 'legendary grandmaster'
    ];
    const COLORS = {
      'newbie': '#808080', 'pupil': '#008000', 'specialist': '#03A89E',
      'expert': '#0000FF', 'candidate master': '#AA00AA', 'master': '#FF8C00',
      'international master': '#FF8C00', 'grandmaster': '#FF0000',
      'international grandmaster': '#FF0000', 'legendary grandmaster': '#FF0000'
    };

    const processed = data
      .sort((a, b) => RANK_ORDER.indexOf(a._id.toLowerCase()) - RANK_ORDER.indexOf(b._id.toLowerCase()))
      .map(d => {
        const sorted = d.values.sort((a, b) => a - b);
        const q1 = sorted[Math.floor(sorted.length * 0.25)];
        const median = sorted[Math.floor(sorted.length * 0.5)];
        const q3 = sorted[Math.floor(sorted.length * 0.75)];
        const iqr = q3 - q1;
        return {
          rank: d._id,
          q1, median, q3,
          whisker_low: Math.max(sorted[0], q1 - 1.5 * iqr),
          whisker_high: Math.min(sorted[sorted.length - 1], q3 + 1.5 * iqr),
          outliers: sorted.filter(v => v < q1 - 1.5 * iqr || v > q3 + 1.5 * iqr),
          count: d.count,
          color: COLORS[d._id.toLowerCase()] || '#808080'
        };
      });

    cache(res);
    res.json({ success: true, data: processed });
  } catch (err) {
    res.status(500).json({ error: 'Server error', message: err.message });
  }
});

router.get('/radar', (req, res) => {
  cache(res, 3600);
  res.json({ success: true, data: TOPIC_MASTERY });
});

router.get('/correlation', (req, res) => {
  cache(res, 3600);
  res.json({ success: true, data: CORRELATION_MATRIX });
});

router.get('/scatter3d', async (req, res) => {
  try {
    const { rank } = req.query;
    const filter = {};
    if (rank && rank !== 'all') filter.rank = rank;

    const data = await Behavior.find(filter, {
      handle: 1, contest_count: 1, avg_difficulty: 1,
      total_problems_solved: 1, rank: 1, title: 1, rating: 1, _id: 0
    }).lean();

    cache(res);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: 'Server error', message: err.message });
  }
});

router.get('/summary', async (req, res) => {
  try {
    const [total, avgDiff, avgContests] = await Promise.all([
      Behavior.countDocuments(),
      Behavior.aggregate([{ $group: { _id: null, avg: { $avg: '$avg_difficulty' } } }]),
      Behavior.aggregate([{ $group: { _id: null, avg: { $avg: '$contest_count' } } }]),
    ]);
    cache(res);
    res.json({
      success: true,
      data: {
        total_records: total,
        avg_difficulty: avgDiff[0]?.avg?.toFixed(1),
        avg_contest_count: avgContests[0]?.avg?.toFixed(1),
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error', message: err.message });
  }
});

module.exports = router;
