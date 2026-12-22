
import Home from '../components/Home';
import { getSite } from '../lib/content';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Page() {
  const d = await getSite();

  return <Home d={d} />;
}
