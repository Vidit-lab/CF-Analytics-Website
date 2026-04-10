import { Suspense } from 'react';
import { getRatingDistribution, getRankDistribution, getUserGrowth, getTopCities, getRadarData, getCorrData } from '@/lib/api';
import AnalysisDashboard from './AnalysisDashboard';

export const metadata = { title: 'Analysis — CFInsight', description: 'Interactive analytics dashboard for 97,000 Indian Codeforces users.' };

export default async function AnalysisPage() {
  const [ratingDist, rankDist, userGrowth, topCities, radarData, corrData] = await Promise.all([
    getRatingDistribution(), getRankDistribution(), getUserGrowth(), getTopCities(), getRadarData(), getCorrData()
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-purple-400">Loading dashboard...</div>}>
      <AnalysisDashboard
        ratingDist={ratingDist}
        rankDist={rankDist}
        userGrowth={userGrowth}
        topCities={topCities}
        radarData={radarData}
        corrData={corrData}
      />
    </Suspense>
  );
}
