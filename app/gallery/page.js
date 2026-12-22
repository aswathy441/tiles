import Gallery from '../../components/Gallery';
import { getSite } from '../../lib/content';
import './gallery.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tile Design Gallery: Moroccan & Stone | Unity Tiles',
  description: 'See Moroccan, mosaic and natural stone look tile designs, and ask us about sizes and availability.',
  keywords: ['modern home tile designs'],
  alternates: { canonical: '/gallery' }
};

export default async function Page() {
  const d = await getSite();
  return <Gallery d={d} />;
}