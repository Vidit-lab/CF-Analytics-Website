#!/usr/bin/env node
/**
 * Seed script: Import user_features.csv into MongoDB behavior_396 collection
 * Usage: node seed.js
 * Requires: MONGODB_URI in .env
 */

require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const Behavior = require('./models/Behavior');

// Minimal CSV parser (no external deps)
function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const vals = line.split(',');
    const obj = {};
    headers.forEach((h, i) => {
      const v = vals[i]?.trim();
      obj[h] = v === '' || v === undefined ? null : isNaN(v) ? v : Number(v);
    });
    return obj;
  });
}

async function seed() {
  console.log('🌱 Connecting to MongoDB Atlas...');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('✅ Connected');

  // Drop and re-create for idempotency
  await Behavior.deleteMany({});
  console.log('🗑️  Cleared existing behavior_396 documents');

  // Load CSV — adjust path as needed
  const csvPath = path.join(__dirname, '../user_features.csv');
  if (!fs.existsSync(csvPath)) {
    console.error('❌ user_features.csv not found at:', csvPath);
    console.log('   Place the CSV at the project root or update the path in seed.js');
    process.exit(1);
  }

  const raw = fs.readFileSync(csvPath, 'utf8');
  const rows = parseCSV(raw);

  console.log(`📄 Parsed ${rows.length} rows from CSV`);

  // Insert in batches of 100
  const BATCH = 100;
  for (let i = 0; i < rows.length; i += BATCH) {
    await Behavior.insertMany(rows.slice(i, i + BATCH), { ordered: false });
  }

  console.log(`✅ Inserted ${rows.length} documents into behavior_396`);
  await mongoose.disconnect();
  console.log('🔌 Disconnected. Seeding complete!');
}

seed().catch(err => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
