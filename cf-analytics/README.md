# CFInsight — Codeforces Analytics Platform

> A production-grade full-stack analytics platform for 97,000 Indian Codeforces users.

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS |
| 3D / Animation | Three.js, React Three Fiber, React Three Drei |
| Charts | Recharts |
| Backend | Node.js + Express |
| Database | MongoDB Atlas (`behavior_396` collection) |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
# Backend
cd backend
npm install
cp .env .env.local   # Edit MONGODB_URI with your Atlas credentials

# Frontend
cd ../frontend
npm install
cp .env.local.example .env.local   # Edit NEXT_PUBLIC_API_URL if needed
```

### 2. Seed the Database

Place `user_features.csv` (the 369-row behavioral dataset) in the project root, then:

```bash
cd backend
node seed.js
```

### 3. Run Development Servers

```bash
# Terminal 1: Backend
cd backend
node server.js   # Runs on http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm run dev      # Runs on http://localhost:3000
```

### 4. Production Build

```bash
cd frontend
npm run build
npm start
```

---

## 📊 Data Architecture

### Dataset 1 — 97,000 Indian Users (Hardcoded Aggregations)
Fetched from Codeforces API. Heavy aggregations precomputed from `ManualAnalysis.ipynb` and hardcoded in `backend/routes/dataset1.js` for instant responses:

| Chart | Endpoint | Data |
|-------|----------|------|
| Rating Distribution | `/api/dataset1/rating-distribution` | 22 rating bins with percentiles |
| Rank Distribution | `/api/dataset1/rank-distribution` | 10 rank tiers with counts |
| User Growth | `/api/dataset1/user-growth` | Year-by-year cumulative growth 2010–2025 |
| Top Cities | `/api/dataset1/top-cities` | Top 15 Indian cities by user count |

### Dataset 2 — 369 Behavioral Profiles (Live MongoDB)
Stored in `behavior_396` MongoDB collection. Schema:

```
handle, contest_count, growth_velocity, time_to_1400, time_to_1600,
upsolve_ratio, in_contest_solve_ratio, avg_difficulty,
submission_freq, active_days, accuracy, rating, rank
```

| Chart | Endpoint | Notes |
|-------|----------|-------|
| Scatter Plot | Client-side (fallback data) | Dynamic X/Y/Size axes |
| Box Plot | `/api/dataset2/boxplot` | Live MongoDB aggregation |
| Radar | `/api/dataset2/radar` | Topic mastery by rank tier |
| Correlation Heatmap | `/api/dataset2/correlation` | Precomputed 4×4 matrix |
| 3D Scatter | Client-side (fallback data) | Three.js via R3F |

---

## 🗂️ Project Structure

```
cf-analytics/
├── backend/
│   ├── server.js              # Express app entry
│   ├── .env                   # MongoDB URI (fill this)
│   ├── seed.js                # CSV → MongoDB importer
│   ├── models/
│   │   └── Behavior.js        # Mongoose schema
│   └── routes/
│       ├── dataset1.js        # Hardcoded D1 aggregations
│       ├── dataset2.js        # Live MongoDB D2 queries
│       └── stats.js           # Platform stats
└── frontend/
    ├── app/
    │   ├── layout.tsx          # Root layout + Navigation
    │   ├── page.tsx            # Landing page (3D hero + flashcards)
    │   ├── analysis/
    │   │   ├── page.tsx        # Server component (data fetching)
    │   │   ├── AnalysisDashboard.tsx  # Client dashboard
    │   │   └── charts/
    │   │       ├── RatingHistogram.tsx
    │   │       ├── RankBarChart.tsx
    │   │       ├── GrowthLineChart.tsx
    │   │       ├── TopCitiesChart.tsx
    │   │       ├── RadarChart.tsx
    │   │       ├── ScatterPlot.tsx
    │   │       ├── CorrelationHeatmap.tsx
    │   │       └── Scene3DScatter.tsx
    │   ├── prediction/
    │   │   └── PredictionClient.tsx  # ML placeholder + heuristic model
    │   └── about/
    │       └── page.tsx        # Personal narrative + timeline
    ├── components/
    │   ├── Navigation.tsx      # Sticky nav with scroll detection
    │   ├── Scene3D.tsx         # Three.js hero background
    │   ├── AnimatedCounter.tsx # Intersection-observer counter
    │   └── ScrollReveal.tsx    # Scroll-triggered reveal
    └── lib/
        └── api.ts              # API client with graceful fallbacks
```

---

## 🔮 ML Integration (Prediction Page)

The prediction endpoint is API-ready. To connect a real ML model:

```javascript
// POST /api/predict
// Request body:
{
  contest_count: 50,
  avg_difficulty: 1400,
  upsolve_ratio: 0.45,
  in_contest_solve_ratio: 0.35,
  active_days: 200,
  accuracy: 0.52
}
// Response:
{ predicted_rating: 1680, confidence: 0.82, rank: "Expert" }
```

Add `backend/routes/predict.js` and wire it to your trained sklearn/XGBoost model via a Python subprocess or FastAPI sidecar.

---

## 🎨 Design System

- **Background**: `#030712` (deep black)
- **Accent**: Purple `#8b5cf6` → Blue `#2563eb` → Cyan `#06b6d4`
- **Glass cards**: `backdrop-filter: blur(16px)` + `rgba(255,255,255,0.04)` background
- **Fonts**: Inter (body) + Space Grotesk (headings)
- **Animations**: CSS transitions + IntersectionObserver (no heavy GSAP dep needed)

---

## 📝 Key Insights from the Data

1. **51.99%** of Indian CF users are Newbies — half the ecosystem is just starting
2. **Hyderabad** has more CF users than any other Indian city
3. **Avg difficulty (r=0.74)** is the strongest predictor of rating growth
4. **2020** saw a 72% spike in new registrations due to COVID lockdowns
5. Grandmasters solve problems averaging **2200+ difficulty** vs Newbies at **850**
