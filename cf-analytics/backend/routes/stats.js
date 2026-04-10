const express = require('express');
const router = express.Router();

router.get('/platform', (req, res) => {
  res.json({
    success: true,
    data: {
      dataset1: { total: 97000, country: 'India', source: 'Codeforces API' },
      dataset2: { total: 369, type: 'Behavioral Features', source: 'Derived from API' },
      last_updated: '2025-04-10',
      platform: 'Codeforces Analytics Platform',
    }
  });
});

module.exports = router;
