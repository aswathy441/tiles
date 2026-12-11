import fs from 'fs';
import path from 'path';
import Brands from '../../components/Brands';
import './brands.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Our Brands | Unity Tiles – Top Tile & Bathroom Brands',
  description: 'Leading tile, adhesive, CP fitting and sanitaryware brands under one roof at Unity Tiles, Kodakara (Thrissur) and Erimayur (Palakkad).',
  alternates: { canonical: '/brands' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Brands d={d} />;
}
