import fs from 'fs';
import path from 'path';
import About from '../../components/About';
import './about.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'About Unity Tiles | Tile Showroom in Kodakara',
  description: 'Unity Tiles began in 2009 in Thrissur district. Meet our team and see how we help you choose tiles, fittings and sanitaryware.',
  alternates: { canonical: '/about' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <About d={d} />;
}