import fs from 'fs';
import path from 'path';
import Projects from '../../components/Projects';
import './projects.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Projects | Unity Tiles – Kodakara, Thrissur',
  description: 'Explore projects by Unity Tiles: tiles, CP fittings and sanitaryware in real homes and spaces.',
  alternates: { canonical: '/projects' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Projects d={d} />;
}
