// Fails if the built one-pager links to any other page. Run after `npm run build`.
import { readFileSync } from 'node:fs';

const pages = [
  { file: 'dist/index.html', blog: '/blog/', work: '/work/', home: '/' },
  { file: 'dist/id/index.html', blog: '/id/blog/', work: '/id/work/', home: '/id/' },
];
const footerAllowed = (page) => [page.blog, page.work, page.home, 'mailto:rajakjak@gmail.com', 'https://www.instagram.com/radhiarrazzaaq/', 'https://www.youtube.com/@radhiarrazzaaq'];
const hrefs = (html) => [...html.matchAll(/<a\b[^>]*?\bhref=["']([^"']*)["'][^>]*>/g)].map((m) => ({ href: m[1], tag: m[0] }));
const isLanguageSwitch = ({ tag }) => /\bhreflang=/.test(tag);

let failed = false;
for (const page of pages) {
  const html = readFileSync(page.file, 'utf8');
  const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/);
  const footer = footerMatch ? footerMatch[0] : '';
  const rest = footer ? html.replace(footer, '') : html;
  const bad = [];
  for (const link of hrefs(rest)) {
    const ok = link.href.startsWith('#') || link.href.startsWith('https://wa.me/') || isLanguageSwitch(link);
    if (!ok) bad.push(`body/header: ${link.href}`);
  }
  for (const link of hrefs(footer)) {
    const ok = link.href.startsWith('#') || isLanguageSwitch(link) || footerAllowed(page).includes(link.href);
    if (!ok) bad.push(`footer: ${link.href}`);
  }
  const total = hrefs(html).length;
  if (bad.length) { failed = true; console.error(`FAIL ${page.file}\n  ${bad.join('\n  ')}`); }
  else console.log(`OK   ${page.file} (${total} links, all anchors, wa.me, language switch or allowed footer links)`);
}
process.exit(failed ? 1 : 0);
