/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://www.sakarikos-tours.com',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  additionalPaths: async (config) => {
    const locales = ['en', 'el'];
    const pages = [
      '',
      '/about',
      '/services',
      '/services/airport-transfers',
      '/services/private-transfers',
      '/services/sports-team-logistics',
      '/services/corporate-events',
      '/services/minibus-coach-hire',
      '/services/sightseeing-tours',
      '/fleet',
      '/partners',
      '/contact',
      '/terms',
      '/privacy',
    ];
    const paths = [];
    for (const locale of locales) {
      for (const page of pages) {
        paths.push({
          loc: `/${locale}${page}`,
          changefreq: page === '' ? 'daily' : 'weekly',
          priority: page === '' ? 1.0 : 0.8,
          lastmod: new Date().toISOString(),
        });
      }
    }
    return paths;
  },
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'Googlebot', allow: '/' },
    ],
    additionalSitemaps: ['https://www.sakarikos-tours.com/sitemap.xml'],
  },
};
