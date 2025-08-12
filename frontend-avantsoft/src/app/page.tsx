import dynamic from 'next/dynamic';

const Home = dynamic(() => import('@/modules/home'));

export default function HomePage() {
  return <Home />;
}
