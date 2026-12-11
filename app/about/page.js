import fs from 'fs';
import path from 'path';
import About from '../../components/About';
import './about.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'About Us | Unity Tiles – Kodakara, Thrissur',
  description: 'Unity Tiles commenced operations in the district of Aloor, Trissur District, in Kerala at the year of 2009. With the help of quality products and customer support, our business grew gradually. The Showroom has steadily maintained market leadership by focusing on uncompromising service quality and by adhering to the core values and principles that defined the vision of the founders. Unity tiles now have grown big and expand our showroom much bigger to help our customers needs and their dreams around kerala.',
  alternates: { canonical: '/about' }
};

export default function Page() {
  const d = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8'));
  return <About d={d} />;
}
