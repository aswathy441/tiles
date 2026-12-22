import fs from 'fs';
import path from 'path';
import Contact from '../../../components/Contact';
import '../../contact/contact.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tiles & Sanitaryware in Thrissur | Unity Tiles',
  description: 'Shopping for tiles in Thrissur? Visit Unity Tiles at Kodakara for tiles, sanitaryware and fittings. Call or WhatsApp us.',
  keywords: ['tiles showroom in Kodakara', 'tiles shop in Kodakara', 'tiles showroom in Thrissur', 'tile showroom Thrissur', 'tiles shop near me', 'tiles showroom near me'],
  alternates: { canonical: '/locations/thrissur' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Contact d={d} branch={0} />;
}