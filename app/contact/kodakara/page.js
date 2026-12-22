import fs from 'fs';
import path from 'path';
import Contact from '../../../components/Contact';
import '../contact.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Kodakara Showroom | Unity Tiles, Thrissur',
  description: 'Call, WhatsApp or visit the Unity Tiles showroom in Kodakara, Thrissur.',
  alternates: { canonical: '/contact/kodakara' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Contact d={d} branch={0} />;
}
