import Projects from '../../components/Projects';
import { getSite } from '../../lib/content';
import './projects.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tile Project Ideas from Kerala Homes | Unity Tiles',
  description: 'Real rooms and the tiles used in them. Get ideas for your living room, bathroom, kitchen and outdoor areas.',
  keywords: ['luxury bathroom designs'],
  alternates: { canonical: '/projects' }
};

export default async function Page() {
  const d = await getSite();
  return <Projects d={d} />;
}