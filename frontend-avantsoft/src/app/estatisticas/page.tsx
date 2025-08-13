import dynamic from 'next/dynamic';

const ProtectedStatistics = dynamic(() => import('@/modules/statistics/ProtectedStatistics'));

export default function StatisticsPage() {
  return <ProtectedStatistics />;
}
