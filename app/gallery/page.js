import fs from 'fs';
import path from 'path';
import Gallery from '../../components/Gallery';
import './gallery.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Gallery | Unity Tiles – Kodakara, Thrissur',
  description: 'Explore gallery by Unity Tiles: tiles, CP fittings and sanitaryware in real homes and spaces.',
  alternates: { canonical: '/gallery' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Gallery d={d} />;
}
