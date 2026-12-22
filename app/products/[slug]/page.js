
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

import ProductCategory from '../../../components/ProductCategory';
import { SITE_URL } from '../../../lib/site';

import '../products.css';
import './category.css';

export const dynamic = 'force-dynamic';

const load = () => {
  const filePath = path.join(process.cwd(), 'data/site.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

// Category page content

const PAGES = {
  'floor-tiles': {
    source: 'Floor Tiles',
    title: 'Floor Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'See vitrified, ceramic, wooden and rustic floor tiles for every room. Visit our showrooms or ask for options on WhatsApp.',
    keywords: [
      'floor tiles Kerala',
      'floor tiles in Thrissur',
      'floor tiles in Palakkad',
      'ceramic tiles Kerala',
      'floor tiles near me',
    ],
    h1: 'Floor Tiles for Every Room',
    intro: [
      'Explore floor tile options for homes and other spaces, including vitrified, ceramic, wooden and rustic designs.',
      'Visit our showrooms to compare the available collections and get guidance on choosing tiles for your space.',
    ],
  },

  'wall-tiles': {
    source: 'Wall Tiles',
    title: 'Wall Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'Choose wall tiles for bathrooms, kitchens and outdoor walls. See designs at our showrooms or ask on WhatsApp.',
    keywords: [
      'wall tiles Kerala',
      'wall tiles near me',
    ],
    h1: 'Wall Tiles',
    intro: [
      'Explore wall tile options for bathrooms, kitchens and outdoor walls at Unity Tiles.',
      'Compare the designs displayed at our showrooms and ask our team for help choosing tiles for your space.',
    ],
  },

  'bathroom-tiles': {
    source: 'Wall Tiles',
    itemNames: ['Bathroom Tiles'],
    title: 'Bathroom Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'Bathroom floor and wall tiles with help choosing grip, finish and size for wet areas. Visit Unity Tiles or WhatsApp us.',
    keywords: [
      'bathroom tiles Kerala',
      'bathroom tiles in Thrissur',
      'bathroom tiles in Palakkad',
      'bathroom tiles near me',
    ],
    h1: 'Bathroom Tiles',
    intro: [
      'Explore bathroom tile options from the bathroom wall tile collection listed by Unity Tiles.',
      'When choosing tiles for wet areas, consider the intended use, grip, finish, size and maintenance. Ask our team for product-specific guidance.',
    ],
  },

  'kitchen-tiles': {
    source: 'Wall Tiles',
    itemNames: ['Kitchen Tiles'],
    title: 'Kitchen Wall & Floor Tiles in Thrissur | Unity Tiles',
    description:
      'Kitchen backsplash and floor tiles that are easy to wipe and maintain. See designs at Unity Tiles or enquire on WhatsApp.',
    keywords: [
      'kitchen tiles Kerala',
      'kitchen tiles in Thrissur',
      'kitchen tiles in Palakkad',
      'kitchen tiles showroom',
      'kitchen tiles near me',
    ],
    h1: 'Kitchen Tiles',
    intro: [
      'Explore kitchen wall tile options listed in the Unity Tiles collection, including designs for kitchen walls and backsplash areas.',
      'When selecting kitchen tiles, consider cleaning, maintenance, the installation area and the finish you prefer.',
    ],
  },

  'vitrified-tiles': {
    source: 'Floor Tiles',
    itemNames: [
      'GVT',
      'PGVT',
      'Double Charged',
      'Full Body',
      'Soluble Salt',
    ],
    title: 'Vitrified Tiles: GVT, PGVT & More | Unity Tiles',
    description:
      'Compare GVT, PGVT, double charged and full body vitrified tiles with help from our showroom team in Kerala.',
    keywords: [
      'vitrified tiles Kerala',
      'vitrified tiles near me',
    ],
    h1: 'Vitrified Tiles',
    intro: [
      'Explore vitrified tile categories listed in the Unity Tiles floor tile collection, including GVT, PGVT, double charged and full body options.',
      'Compare available designs and ask our showroom team about the specifications and suitability of each product.',
    ],
  },

  'outdoor-parking-tiles': {
    source: 'Outdoor & Parking Tiles',
    title: 'Outdoor & Parking Tiles in Thrissur | Unity Tiles',
    description:
      'Tiles for car porches, walkways and outdoor areas. Ask about grip, thickness and load before you choose.',
    keywords: [
      'outdoor tiles Kerala',
      'parking tiles Kerala',
      'parking tiles near me',
    ],
    h1: 'Outdoor and Parking Tiles',
    intro: [
      'Explore outdoor tile options from the outdoor wall tile and exterior floor tile entries in our current product collection.',
      'For parking and outdoor areas, ask about grip, thickness, load suitability and the installation requirements of the selected product.',
    ],
  },

  'adhesives-epoxy': {
    source: 'Tile Adhesives & Accessories',
    title: 'Tile Adhesive & Epoxy Grout in Thrissur | Unity Tiles',
    description:
      'Tile adhesives, epoxy grout, waterproofing and spacers in Kodakara and Alathur. Ask which suits your surface.',
    keywords: [
      'tile adhesive shop near me',
    ],
    h1: 'Tile Adhesives, Epoxy and Waterproofing',
    intro: [
      'Explore tile adhesives, epoxy, waterproofing, spacers, flooring solutions and wall construction solutions listed in our collection.',
      'The correct installation product depends on the surface, tile type and site conditions. Ask our team for product-specific guidance.',
    ],
  },

  'cp-fittings': {
    source: 'CP Fittings',
    title: 'CP Fittings, Taps & Showers in Kodakara | Unity Tiles',
    description:
      'Faucets, pillar taps and overhead showers for bathroom and kitchen. See options at Unity Tiles or WhatsApp us.',
    keywords: [
      'bathroom fittings shop near me',
    ],
    h1: 'CP Fittings, Taps and Showers',
    intro: [
      'Explore CP fittings listed in our collection, including pillar taps, faucets and overhead showers for bathrooms and kitchens.',
      'Compare available designs and ask our showroom team about product details and availability.',
    ],
  },

  sanitaryware: {
    source: 'Sanitaryware',
    title: 'Sanitaryware Showroom in Kodakara | Unity Tiles',
    description:
      'Wash basins, water closets and bath tubs at Unity Tiles. Visit our showroom or ask about models on WhatsApp.',
    keywords: [
      'sanitaryware shop near me',
    ],
    h1: 'Sanitaryware',
    intro: [
      'Explore sanitaryware options listed in our collection, including bath tubs, wash basins and water closets.',
      'Compare the available designs and ask our showroom team about dimensions, installation requirements and availability.',
    ],
  },
};


// Find a category in site.json
const findCategory = (data, categoryName) =>
  data.range.find((category) => category.t === categoryName);

// Build the product cards for each URL from the existing JSON
const getCategoryForPage = (data, currentSlug) => {
  const config = PAGES[currentSlug];

  if (!config) return null;

  if (currentSlug === 'outdoor-parking-tiles') {
    const wallCategory = findCategory(data, 'Wall Tiles');
    const floorCategory = findCategory(data, 'Floor Tiles');

    const outdoorWall = (wallCategory?.items || []).filter(
      (item) => item.name === 'Outdoor Tiles'
    );

    const exteriorFloor = (floorCategory?.items || []).filter(
      (item) => item.name === 'Exterior'
    );

    return {
      t: 'Outdoor & Parking Tiles',
      s: 'Tiles for outdoor spaces, walkways and parking areas',
      image: floorCategory?.image || wallCategory?.image || '',
      items: [...outdoorWall, ...exteriorFloor],
    };
  }

  const sourceCategory = findCategory(data, config.source);

  if (!sourceCategory) return null;

  const items = config.itemNames
    ? (sourceCategory.items || []).filter((item) =>
        config.itemNames.includes(item.name)
      )
    : sourceCategory.items || [];

  return {
    ...sourceCategory,
    t: config.h1,
    items,
  };
};

const getPageUrl = (currentSlug) =>
  `${SITE_URL}/products/${currentSlug}`;

// Metadata for each product page
export function generateMetadata({ params }) {
  const config = PAGES[params.slug];

  if (!config) return {};

  const pageUrl = `/products/${params.slug}`;

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: config.title,
      description: config.description,
      url: getPageUrl(params.slug),
      siteName: 'Unity Tiles',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
    },
  };
}

export default function Page({ params }) {
  const currentSlug = params.slug;
  const config = PAGES[currentSlug];

  if (!config) notFound();

  const data = load();
  const cat = getCategoryForPage(data, currentSlug);

  if (!cat || !cat.items.length) notFound();

  const pageUrl = getPageUrl(currentSlug);

  const others = Object.entries(PAGES)
    .filter(([otherSlug]) => otherSlug !== currentSlug)
    .map(([otherSlug, otherConfig]) => ({
      t: otherConfig.h1,
      slug: otherSlug,
    }));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Products',
            item: `${SITE_URL}/products`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: config.h1,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: config.h1,
        description: config.description,
        url: pageUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: cat.items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            image: item.image
              ? `${SITE_URL}${item.image}`
              : undefined,
          })),
        },
      },
    ],
  };

  const seo = {
    ...config,
    categoryTitle: config.h1,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      <ProductCategory
        d={data}
        cat={cat}
        seo={seo}
        others={others}
      />
    </>
  );
}
