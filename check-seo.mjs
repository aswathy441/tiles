const BASE = 'http://localhost:3000';
const T = ' | Unity Tiles';

// [URL, title, H1, description-ൻ്റെ തുടക്കം, ഒരു keyword]
const pages = [
  ['/', 'Tiles & Sanitaryware Showrooms in Kerala', 'Tiles and Sanitaryware Showrooms in Kerala', 'Wall and floor tiles, sanitaryware', 'tiles shop Kerala'],
  ['/about', 'About Unity Tiles | Tile Showroom in Kodakara', 'About Unity Tiles', 'Unity Tiles began in 2009'],
  ['/products', 'Tiles, Sanitaryware & CP Fittings', 'Our Products', 'Browse wall tiles, floor tiles'],
  ['/products/floor-tiles', 'Floor Tiles in Thrissur & Palakkad', 'Floor Tiles for Every Room', 'See vitrified, ceramic', 'floor tiles Kerala'],
  ['/products/wall-tiles', 'Wall Tiles in Thrissur & Palakkad', 'Wall Tiles', 'Choose wall tiles', 'wall tiles Kerala'],
  ['/products/bathroom-tiles', 'Bathroom Tiles in Thrissur & Palakkad', 'Bathroom Tiles', 'Bathroom floor and wall tiles', 'bathroom tiles Kerala'],
  ['/products/kitchen-tiles', 'Kitchen Wall & Floor Tiles in Thrissur', 'Kitchen Tiles', 'Kitchen backsplash', 'kitchen tiles Kerala'],
  ['/products/vitrified-tiles', 'Vitrified Tiles: GVT, PGVT & More', 'Vitrified Tiles', 'Compare GVT, PGVT', 'vitrified tiles Kerala'],
  ['/products/outdoor-parking-tiles', 'Outdoor & Parking Tiles in Thrissur', 'Outdoor and Parking Tiles', 'Tiles for car porches', 'parking tiles Kerala'],
  ['/products/adhesives-epoxy', 'Tile Adhesive & Epoxy Grout in Thrissur', 'Tile Adhesives, Epoxy and Waterproofing', 'Tile adhesives, epoxy grout', 'tile adhesive shop near me'],
  ['/products/cp-fittings', 'CP Fittings, Taps & Showers in Kodakara', 'CP Fittings, Taps and Showers', 'Faucets, pillar taps', 'bathroom fittings shop near me'],
  ['/products/sanitaryware', 'Sanitaryware Showroom in Kodakara', 'Sanitaryware', 'Wash basins, water closets', 'sanitaryware shop near me'],
  ['/brands', 'Tile & Bathware Brands: Kajaria, Somany', 'Brands We Stock', 'Explore Kajaria', 'Kajaria tiles Kerala'],
  ['/projects', 'Tile Project Ideas from Kerala Homes', 'Projects and Tile Ideas', 'Real rooms and the tiles', 'luxury bathroom designs'],
  ['/gallery', 'Tile Design Gallery: Moroccan & Stone', 'Tile Design Gallery', 'See Moroccan, mosaic', 'modern home tile designs'],
  ['/contact', 'Contact Unity Tiles | Kodakara & Alathur', 'Contact Us', 'Call, WhatsApp or visit Unity Tiles'],
  ['/locations/thrissur', 'Tiles & Sanitaryware in Thrissur', 'Tiles and Sanitaryware in Thrissur', 'Shopping for tiles in Thrissur?', 'tiles showroom in Kodakara'],
  ['/locations/palakkad', 'Tiles & Sanitaryware in Palakkad', 'Tiles and Sanitaryware in Palakkad', 'Tiles and sanitaryware for Palakkad', 'tiles showroom in Alathur']
];

const clean = (s = '') =>
  s.replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

for (const [url, title, h1, desc, key] of pages) {
  const res = await fetch(BASE + url);
  const html = await res.text();
  const get = (re) => clean(html.match(re)?.[1]);
  const fullTitle = title.includes('Unity Tiles') ? title : title + T;

  const wrong = [];
  if (res.status !== 200) wrong.push('status ' + res.status);
  if (get(/<title>(.*?)<\/title>/s) !== fullTitle) wrong.push('title');
  if (get(/<h1[^>]*>(.*?)<\/h1>/s) !== h1) wrong.push('H1');
  if (!get(/name="description" content="([^"]*)"/).startsWith(desc)) wrong.push('description');
  if (key && !get(/name="keywords" content="([^"]*)"/).includes(key)) wrong.push('keywords');
  if (!html.includes('rel="canonical"')) wrong.push('canonical');

  console.log(wrong.length ? 'WRONG' : 'OK   ', url, wrong.join(', '));
}