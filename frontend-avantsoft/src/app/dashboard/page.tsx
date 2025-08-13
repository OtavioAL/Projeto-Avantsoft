import dynamic from 'next/dynamic';

const ProtectedDashboard = dynamic(() => import('@/modules/dashboard/ProtectedDashboard'));

export default function DashboardPage() {
  return <ProtectedDashboard />;
}
