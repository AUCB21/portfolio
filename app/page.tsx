import { HomeView } from './components/HomeView';
import { getPushedAt } from '@/lib/github';

export default async function Home() {
  return <HomeView pushed={await getPushedAt()} />;
}
