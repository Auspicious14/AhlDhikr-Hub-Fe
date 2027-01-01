import { GetServerSideProps } from 'next';

const generateSitemap = () => {
  const baseUrl = 'https://ahl-dhikr-hub.vercel.app';
  const staticPages = [
    '',
    '/ask',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages
    .map(url => `
    <url>
      <loc>${baseUrl}${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>${url === '' ? '1.0' : '0.8'}</priority>
    </url>
  `)
    .join('')}
</urlset>`;

  return sitemap;
};

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemap = generateSitemap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

// This is a dummy component because this page is for server-side rendering of the sitemap
const SitemapPage = () => {};

export default SitemapPage;
