import { Metadata } from 'next';
import PredictionPage from './PredictionClient';
export const metadata: Metadata = { title: 'Prediction — CFInsight' };
export default function Page() { return <PredictionPage />; }
