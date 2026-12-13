// Atom feed of every article page (Writing, Work, Lab, Fun), newest first, built from src/lib/articles.js.
import { articles } from '../lib/articles.js';
import { SITE } from '../lib/pages.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stamp = (d) => `${d}T00:00:00Z`;

export function GET() {
  const items = Object.entries(articles)
    .map(([path, a]) => ({ path, ...a, modified: a.modified || a.published }))
    .sort((x, y) => y.published.localeCompare(x.published) || x.path.localeCompare(y.path));
  const updated = items.map((i) => i.modified).sort().at(-1);
  const entries = items.map((i) => `  <entry>
    <title>${esc(i.headline)}</title>
    <link rel="alternate" type="text/html" href="${SITE}${i.path}"/>
    <id>${SITE}${i.path}</id>
    <published>${stamp(i.published)}</published>
    <updated>${stamp(i.modified)}</updated>
    <summary>${esc(i.description)}</summary>
  </entry>`);
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>David Wayne Baxter</title>
  <subtitle>Notes on leading engineers and agents, things I built, and the lab.</subtitle>
  <link rel="self" type="application/atom+xml" href="${SITE}/feed.xml"/>
  <link rel="alternate" type="text/html" href="${SITE}/"/>
  <id>${SITE}/</id>
  <updated>${stamp(updated)}</updated>
  <author><name>David Wayne Baxter</name><uri>${SITE}/</uri></author>
${entries.join('\n')}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
