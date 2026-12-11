import fs from 'fs';
import path from 'path';
import Products from '../../components/Products';
import './products.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Products | Unity Tiles – Tiles, Adhesives, CP Fittings & Sanitaryware',
  description: 'Wall tiles, floor tiles, tile adhesives, CP fittings and sanitaryware at Unity Tiles showrooms in Kodakara (Thrissur) and Erimayur (Palakkad).',
  alternates: { canonical: '/products' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Products d={d} />;
}
