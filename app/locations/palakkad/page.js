import fs from 'fs';
import path from 'path';
import Contact from '../../../components/Contact';
import '../../contact/contact.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tiles & Sanitaryware in Palakkad | Unity Tiles',
  description: 'Tiles and sanitaryware for Palakkad homes. Visit our Alathur showroom at Erimayur, or call or WhatsApp us.',
  keywords: ['tiles showroom in Alathur', 'tiles shop in Alathur', 'tiles showroom in Palakkad', 'tile showroom Palakkad', 'tiles shop near me', 'tiles showroom near me'],
  alternates: { canonical: '/locations/palakkad' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Contact d={d} branch={1} />;
}