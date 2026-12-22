
import Products from '../../components/Products';
import { getSite } from '../../lib/content';
import './products.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tiles, Sanitaryware & CP Fittings | Unity Tiles',

  description:
    'Browse wall tiles, floor tiles, adhesives, CP fittings and sanitaryware. Ask about designs and availability on WhatsApp.',

  alternates: {
    canonical: '/products',
  },
};

export default async function Page() {
  const d = await getSite();

  return <Products d={d} />;
}
