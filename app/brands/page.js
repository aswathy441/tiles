import fs from 'fs';
import path from 'path';
import Brands from '../../components/Brands';
import './brands.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tile & Bathware Brands: Kajaria, Somany | Unity Tiles',
  description: 'Explore Kajaria, RAK Ceramics, Simpolo, Somany and Nitco products at Unity Tiles. Ask about current designs.',
  keywords: ['Kajaria tiles Kerala', 'Somany tiles Kerala', 'RAK tiles Kerala', 'Kajaria tiles showroom near me'],
  alternates: { canonical: '/brands' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Brands d={d} />;
}