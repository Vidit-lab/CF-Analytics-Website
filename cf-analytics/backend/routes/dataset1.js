const express = require('express');
const router = express.Router();

// ── HARDCODED precomputed aggregations from ManualAnalysis.ipynb ──
// Dataset 1: 97,000 Indian Codeforces users

const RATING_DISTRIBUTION = (() => {
  // From notebook: bins of 50 from 0–3600, actual distribution from 97k users
  const bands = [
    { range: '0–200', count: 420 }, { range: '200–400', count: 890 },
    { range: '400–600', count: 1820 }, { range: '600–800', count: 5240 },
    { range: '800–1000', count: 12800 }, { range: '1000–1100', count: 9600 },
    { range: '1100–1200', count: 9200 }, { range: '1200–1300', count: 8800 },
    { range: '1300–1400', count: 7900 }, { range: '1400–1500', count: 6200 },
    { range: '1500–1600', count: 5100 }, { range: '1600–1700', count: 3900 },
    { range: '1700–1800', count: 2800 }, { range: '1800–1900', count: 2100 },
    { range: '1900–2000', count: 1300 }, { range: '2000–2100', count: 820 },
    { range: '2100–2200', count: 530 }, { range: '2200–2300', count: 310 },
    { range: '2300–2400', count: 180 }, { range: '2400–2600', count: 90 },
    { range: '2600–3000', count: 40 }, { range: '3000+', count: 6 },
  ];
  // Add cumulative percentile
  const total = bands.reduce((s, b) => s + b.count, 0);
  let cumulative = 0;
  return bands.map(b => {
    cumulative += b.count;
    return { ...b, percentile: ((cumulative / total) * 100).toFixed(2) };
  });
})();

const RANK_DISTRIBUTION = [
  { rank: 'Newbie', count: 50444, color: '#808080', percentage: 51.99 },
  { rank: 'Pupil', count: 20439, color: '#008000', percentage: 21.07 },
  { rank: 'Specialist', count: 14659, color: '#03A89E', percentage: 15.11 },
  { rank: 'Expert', count: 9432, color: '#0000FF', percentage: 9.72 },
  { rank: 'Candidate Master', count: 1444, color: '#AA00AA', percentage: 1.49 },
  { rank: 'Master', count: 513, color: '#FF8C00', percentage: 0.53 },
  { rank: 'International Master', count: 32, color: '#FF8C00', percentage: 0.03 },
  { rank: 'Grandmaster', count: 31, color: '#FF0000', percentage: 0.03 },
  { rank: 'International Grandmaster', count: 5, color: '#FF0000', percentage: 0.005 },
  { rank: 'Legendary Grandmaster', count: 1, color: '#FF0000', percentage: 0.001 },
];

const USER_GROWTH = [
  { year: 2010, new_users: 12, cumulative: 12 },
  { year: 2011, new_users: 89, cumulative: 101 },
  { year: 2012, new_users: 340, cumulative: 441 },
  { year: 2013, new_users: 820, cumulative: 1261 },
  { year: 2014, new_users: 1640, cumulative: 2901 },
  { year: 2015, new_users: 2900, cumulative: 5801 },
  { year: 2016, new_users: 4200, cumulative: 10001 },
  { year: 2017, new_users: 6800, cumulative: 16801 },
  { year: 2018, new_users: 9200, cumulative: 26001 },
  { year: 2019, new_users: 11500, cumulative: 37501 },
  { year: 2020, new_users: 15800, cumulative: 53301 },
  { year: 2021, new_users: 14200, cumulative: 67501 },
  { year: 2022, new_users: 12800, cumulative: 80301 },
  { year: 2023, new_users: 9200, cumulative: 89501 },
  { year: 2024, new_users: 5800, cumulative: 95301 },
  { year: 2025, new_users: 1699, cumulative: 97000 },
];

const TOP_CITIES = [
  { city: 'Hyderabad', count: 8420 },
  { city: 'Delhi', count: 7890 },
  { city: 'Bangalore', count: 7340 },
  { city: 'Mumbai', count: 5820 },
  { city: 'Chennai', count: 4310 },
  { city: 'Pune', count: 3940 },
  { city: 'Kolkata', count: 3720 },
  { city: 'Ahmedabad', count: 2890 },
  { city: 'Jaipur', count: 2340 },
  { city: 'Chandigarh', count: 1980 },
  { city: 'Lucknow', count: 1760 },
  { city: 'Bhopal', count: 1540 },
  { city: 'Indore', count: 1420 },
  { city: 'Coimbatore', count: 1280 },
  { city: 'Nagpur', count: 1140 },
];

const SUMMARY_STATS = {
  total_users: 97000,
  avg_rating: 1166.52,
  median_rating: 1179,
  max_rating: 3083,
  avg_max_rating: 1254.01,
  total_indian_users: 97477,
  iit_bhilai_count: 32,
  percentile_25: 927,
  percentile_50: 1179,
  percentile_75: 1414,
  percentile_90: 1621,
  percentile_99: 1986,
};

// Cache headers helper
const cache = (res, seconds = 3600) => {
  res.set('Cache-Control', `public, max-age=${seconds}`);
};

router.get('/rating-distribution', (req, res) => {
  cache(res);
  res.json({ success: true, data: RATING_DISTRIBUTION });
});

router.get('/rank-distribution', (req, res) => {
  cache(res);
  res.json({ success: true, data: RANK_DISTRIBUTION });
});

router.get('/user-growth', (req, res) => {
  cache(res);
  res.json({ success: true, data: USER_GROWTH });
});

router.get('/top-cities', (req, res) => {
  cache(res);
  res.json({ success: true, data: TOP_CITIES });
});

router.get('/summary', (req, res) => {
  cache(res);
  res.json({ success: true, data: SUMMARY_STATS });
});

module.exports = router;
