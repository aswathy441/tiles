import { SITE_URL } from '../lib/site';

export default function sitemap() {
  const u = SITE_URL;
  const now = new Date();

  const pages = [
    ['', 1.0],
    ['/products', 0.9],
    ['/brands', 0.8],
    ['/projects', 0.8],
    ['/gallery', 0.7],
    ['/about', 0.7],
    ['/contact', 0.8],
    ['/locations/thrissur', 0.8],
    ['/locations/palakkad', 0.8]
  ];

  return pages.map(([path, priority]) => ({
    url: u + path,
    lastModified: now,
    changeFrequency: 'monthly',
    priority
  }));
}