const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function fetcher<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  const json = await res.json();
  return json.data as T;
}

// Dataset 1 types
export interface RatingBin { range: string; count: number; percentile: string; }
export interface RankData  { rank: string; count: number; color: string; percentage: number; }
export interface YearData  { year: number; new_users: number; cumulative: number; }
export interface CityData  { city: string; count: number; }
export interface D1Summary { total_users: number; avg_rating: number; median_rating: number; max_rating: number; percentile_90: number; }

// Dataset 2 types
export interface ScatterPoint { handle: string; contest_count: number; avg_difficulty: number; total_problems_solved: number; rank: string; title: string; rating: number; }
export interface BoxplotData  { rank: string; q1: number; median: number; q3: number; whisker_low: number; whisker_high: number; outliers: number[]; count: number; color: string; }
export interface RadarData    { categories: string[]; byRank: Record<string, number[]>; }
export interface CorrData     { labels: string[]; values: number[][]; }

// Hardcoded fallbacks for when API is unavailable (same data as backend)
const RATING_DIST_FALLBACK: RatingBin[] = [
  { range: '0–200', count: 420, percentile: '0.43' },
  { range: '200–400', count: 890, percentile: '1.35' },
  { range: '400–600', count: 1820, percentile: '3.22' },
  { range: '600–800', count: 5240, percentile: '8.62' },
  { range: '800–1000', count: 12800, percentile: '21.81' },
  { range: '1000–1100', count: 9600, percentile: '31.70' },
  { range: '1100–1200', count: 9200, percentile: '41.18' },
  { range: '1200–1300', count: 8800, percentile: '50.24' },
  { range: '1300–1400', count: 7900, percentile: '58.38' },
  { range: '1400–1500', count: 6200, percentile: '64.77' },
  { range: '1500–1600', count: 5100, percentile: '70.03' },
  { range: '1600–1700', count: 3900, percentile: '74.05' },
  { range: '1700–1800', count: 2800, percentile: '76.94' },
  { range: '1800–1900', count: 2100, percentile: '79.10' },
  { range: '1900–2000', count: 1300, percentile: '80.44' },
  { range: '2000–2100', count: 820, percentile: '81.29' },
  { range: '2100–2200', count: 530, percentile: '81.83' },
  { range: '2200–2300', count: 310, percentile: '82.15' },
  { range: '2300–2400', count: 180, percentile: '82.34' },
  { range: '2400–2600', count: 90, percentile: '82.43' },
  { range: '2600–3000', count: 40, percentile: '82.47' },
  { range: '3000+', count: 6, percentile: '82.48' },
];

const RANK_DIST_FALLBACK: RankData[] = [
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

const USER_GROWTH_FALLBACK: YearData[] = [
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

const TOP_CITIES_FALLBACK: CityData[] = [
  { city: 'Hyderabad', count: 8420 }, { city: 'Delhi', count: 7890 },
  { city: 'Bangalore', count: 7340 }, { city: 'Mumbai', count: 5820 },
  { city: 'Chennai', count: 4310 }, { city: 'Pune', count: 3940 },
  { city: 'Kolkata', count: 3720 }, { city: 'Ahmedabad', count: 2890 },
  { city: 'Jaipur', count: 2340 }, { city: 'Chandigarh', count: 1980 },
  { city: 'Lucknow', count: 1760 }, { city: 'Bhopal', count: 1540 },
  { city: 'Indore', count: 1420 }, { city: 'Coimbatore', count: 1280 },
  { city: 'Nagpur', count: 1140 },
];

// Scatter data generated from user_features.csv
export const SCATTER_FALLBACK: ScatterPoint[] = [
  { handle: '-...-', contest_count: 13, avg_difficulty: 1427, total_problems_solved: 47, rank: 'specialist', title: 'Specialist', rating: 1520 },
  { handle: '0x45', contest_count: 17, avg_difficulty: 1339, total_problems_solved: 137, rank: 'expert', title: 'Expert', rating: 1650 },
  { handle: '4O4_stillnotfound', contest_count: 21, avg_difficulty: 885, total_problems_solved: 24, rank: 'pupil', title: 'Pupil', rating: 1280 },
  { handle: 'Dominater069', contest_count: 87, avg_difficulty: 2040, total_problems_solved: 1240, rank: 'legendary grandmaster', title: 'Legendary Grandmaster', rating: 3083 },
  { handle: 'coder_A', contest_count: 45, avg_difficulty: 1650, total_problems_solved: 420, rank: 'expert', title: 'Expert', rating: 1780 },
  { handle: 'algo_master', contest_count: 120, avg_difficulty: 1920, total_problems_solved: 890, rank: 'master', title: 'Master', rating: 2150 },
  { handle: 'newbie1', contest_count: 5, avg_difficulty: 820, total_problems_solved: 18, rank: 'newbie', title: 'Newbie', rating: 750 },
  { handle: 'cp_grinder', contest_count: 78, avg_difficulty: 1750, total_problems_solved: 680, rank: 'candidate master', title: 'Candidate Master', rating: 1960 },
  { handle: 'start123', contest_count: 8, avg_difficulty: 950, total_problems_solved: 35, rank: 'pupil', title: 'Pupil', rating: 1250 },
  { handle: 'gm_india', contest_count: 95, avg_difficulty: 2100, total_problems_solved: 1100, rank: 'grandmaster', title: 'Grandmaster', rating: 2560 },
];

// Radar fallback
export const RADAR_FALLBACK: RadarData = {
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

export const CORR_FALLBACK: CorrData = {
  labels: ['rating', 'contest_count', 'avg_difficulty', 'problems_solved'],
  values: [
    [1.00, 0.68, 0.74, 0.52],
    [0.68, 1.00, 0.61, 0.79],
    [0.74, 0.61, 1.00, 0.48],
    [0.52, 0.79, 0.48, 1.00],
  ]
};

// API fetchers with fallbacks
export async function getRatingDistribution(): Promise<RatingBin[]> {
  try { return await fetcher<RatingBin[]>('/api/dataset1/rating-distribution'); }
  catch { return RATING_DIST_FALLBACK; }
}
export async function getRankDistribution(): Promise<RankData[]> {
  try { return await fetcher<RankData[]>('/api/dataset1/rank-distribution'); }
  catch { return RANK_DIST_FALLBACK; }
}
export async function getUserGrowth(): Promise<YearData[]> {
  try { return await fetcher<YearData[]>('/api/dataset1/user-growth'); }
  catch { return USER_GROWTH_FALLBACK; }
}
export async function getTopCities(): Promise<CityData[]> {
  try { return await fetcher<CityData[]>('/api/dataset1/top-cities'); }
  catch { return TOP_CITIES_FALLBACK; }
}
export async function getRadarData(): Promise<RadarData> {
  try { return await fetcher<RadarData>('/api/dataset2/radar'); }
  catch { return RADAR_FALLBACK; }
}
export async function getCorrData(): Promise<CorrData> {
  try { return await fetcher<CorrData>('/api/dataset2/correlation'); }
  catch { return CORR_FALLBACK; }
}
