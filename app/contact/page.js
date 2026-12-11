import fs from 'fs';
import path from 'path';
import Contact from '../../components/Contact';
import './contact.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Contact | Unity Tiles – Kodakara, Thrissur',
  description: 'Contact Unity Tiles: call, WhatsApp or visit our showrooms in Kodakara (Thrissur) and Erimayur, Alathur (Palakkad).',
  alternates: { canonical: '/contact' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <Contact d={d} />;
}
