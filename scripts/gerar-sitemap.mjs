import { writeFileSync } from 'node:fs';
import { services } from '../src/data/site.js';
import { blogPosts } from '../src/data/blog.js';
import { latestUpdates } from '../src/data/atualizacoes.js';

const base = 'https://www.mcqueenstudio.com.br';
const paths = [
  '/',
  '/bio/',
  '/servicos/',
  '/galeria/',
  '/blog/',
  '/atualizacoes/',
  '/sobre/',
  '/contato/',
  ...services.map((service) => `/${service.slug}/`),
  ...blogPosts.map((post) => `/blog/${post.slug}/`),
  ...latestUpdates.map((update) => `/atualizacoes/${update.slug}/`),
];
const uniquePaths = [...new Set(paths)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniquePaths.map((path) => `  <url><loc>${base}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`Sitemap gerado com ${uniquePaths.length} URLs.`);
