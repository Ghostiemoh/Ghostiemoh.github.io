// Runs after `vite build` (npm "postbuild"). The site is a single-page app, so
// every route is served the homepage index.html and only gets its own title and
// share card once JavaScript runs. Link previewers (LinkedIn, X, WhatsApp, Slack)
// never run it, so this writes a static copy of index.html for /writing and for
// each post, with that page's own head. Vercel serves these files before the
// catch-all rewrite. It also writes /llms.txt, a plain-text map of the site.

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { clipDescription, parseFrontmatter, renderHead, renderRss } from './prerender-lib.mjs';
import { caseStudies, dataDesk, profile, writingSeries } from '../src/utils/portfolioData.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://ghostiemoh.com';
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const posts = readdirSync(join(root, 'src', 'content', 'writing'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const slug = f.replace(/\.md$/, '');
    const fm = parseFrontmatter(readFileSync(join(root, 'src', 'content', 'writing', f), 'utf8'));
    return { slug, ...fm };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

function write(path, html) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

write(
  join(dist, 'writing', 'index.html'),
  renderHead(template, {
    url: `${SITE}/writing`,
    title: `Writing | ${profile.name}`,
    description:
      'Long-form write-ups of data analysis work: the question, the first reading that turned out wrong, and the number a decision could rest on.',
    image: `${SITE}/og.png`
  })
);

// The standalone pages each get their own static file. Without one, Vercel has
// no route for them and would serve the 404 page.
const pages = [
  {
    path: 'services',
    title: `Services | ${profile.name}`,
    description:
      'Data cleaning, SQL reporting, Excel and Power BI dashboards, and on-chain analysis. What you send, what you get, and a short brief form to start.'
  },
  {
    path: 'nigeria',
    title: `Nigeria Data Desk | ${profile.name}`,
    description:
      'Nigeria’s inflation, GDP, and telecoms figures from the latest NBS releases, rebuilt and checked, with a plain read of what each one means and what to watch next.'
  },
  {
    path: 'tools',
    title: `Free tools and files | ${profile.name}`,
    description:
      'Free Power BI custom visuals, including a Nigeria hex tile map and a dumbbell chart, plus the real workbooks and report files behind each case study.'
  }
];
for (const page of pages) {
  write(
    join(dist, page.path, 'index.html'),
    renderHead(template, {
      url: `${SITE}/${page.path}`,
      title: page.title,
      description: page.description,
      image: `${SITE}/og.png`
    })
  );
}

for (const post of posts) {
  // A JPG copy of the thumbnail, because not every previewer renders WebP.
  const og = `/images/og/${post.slug}.jpg`;
  const image = existsSync(join(dist, og)) ? `${SITE}${og}` : `${SITE}/og.png`;
  write(
    join(dist, 'writing', post.slug, 'index.html'),
    renderHead(template, {
      url: `${SITE}/writing/${post.slug}`,
      title: `${post.title} | ${profile.name}`,
      description: post.description,
      image,
      imageAlt: post.title,
      type: 'article',
      published: post.date
    })
  );
}

const llms = [
  `# ${profile.name}, ${profile.title}`,
  '',
  `> ${profile.summary}`,
  '',
  `Based in ${profile.location}. Contact: ${profile.email}. Code: ${profile.github}`,
  '',
  '## Pages',
  '',
  `- [Services](${SITE}/services): ${pages[0].description}`,
  `- [Nigeria Data Desk](${SITE}/nigeria): ${dataDesk.map((d) => `${d.indicator} ${d.headline.value} (${d.period})`).join(', ')}.`,
  `- [Free tools and files](${SITE}/tools): ${pages[2].description}`,
  `- [RSS feed](${SITE}/rss.xml)`,
  '',
  '## Case studies',
  '',
  ...caseStudies.map((c) => `- [${c.title}](${SITE}/#work): ${clipDescription(c.outcome, 220)}`),
  '',
  '## Writing',
  '',
  ...posts.map((p) => `- [${p.title}](${SITE}/writing/${p.slug}) (${p.date}): ${clipDescription(p.description, 220)}`),
  ''
].join('\n');
writeFileSync(join(dist, 'llms.txt'), llms);

writeFileSync(
  join(dist, 'rss.xml'),
  renderRss({
    site: SITE,
    title: `${profile.name}: data analysis writing`,
    description: profile.summary,
    posts: posts.map((p) => ({
      ...p,
      category: writingSeries.find((x) => x.id === p.series)?.label
    }))
  })
);

console.log(`prerendered /writing, ${pages.length} pages and ${posts.length} posts, wrote llms.txt and rss.xml`);
