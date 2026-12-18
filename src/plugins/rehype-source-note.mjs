// Inserts a "written and published at dogsanook.com" line in the middle of
// every blog post (before the top-level <h2> nearest the middle of the
// article). It runs at build time, so current AND future posts get it with
// nothing to add in the .md files. See CLAUDE.md §6.
//
// Why the domain is split as `dogsanook<wbr>.com`: the scraper that cloned
// this site (tq88thai.net) does a raw text find-and-replace of
// "dogsanook.com" → its own domain on the HTML it copies (e.g. our footer
// "© dogsanook.com" shows up there as "© tq88thai.net"). Plain text would turn
// this line into a credit for the clone. <wbr> is an invisible (optional
// line-break) element, so readers, copy-paste and Google still get
// "dogsanook.com", but the literal string never appears in the HTML source
// for a find-replace to hit. (An HTML entity like &#46; does NOT work: the
// Markdown pipeline decodes it back to a plain "." on output.)
const text = (value) => ({ type: 'text', value });
const sourceNote = () => ({
  type: 'element',
  tagName: 'p',
  properties: { className: ['source-note'] },
  children: [
    text('บทความนี้เขียนและเผยแพร่ที่เว็บไซต์ dogsanook'),
    { type: 'element', tagName: 'wbr', properties: {}, children: [] },
    text('.com'),
  ],
});

export default function rehypeSourceNote() {
  return (tree, file) => {
    // Only blog posts (the blog collection is the only Markdown on the site,
    // but guard anyway so a future collection doesn't pick this up blindly).
    const path = String(file?.path ?? file?.history?.[0] ?? '');
    if (path && !/[\\/]content[\\/]blog[\\/]/.test(path)) return;

    const kids = tree.children;
    const isEl = (n) => n && n.type === 'element';
    const h2s = [];
    kids.forEach((n, i) => {
      if (isEl(n) && n.tagName === 'h2') h2s.push(i);
    });

    const mid = kids.length / 2;
    let at;
    // Prefer a section break near the middle, but never the first <h2> (that
    // would sit right under the intro, not "in the middle").
    const candidates = h2s.slice(1);
    if (candidates.length) {
      at = candidates.reduce((best, i) => (Math.abs(i - mid) < Math.abs(best - mid) ? i : best));
    } else {
      // No usable heading: put it before the element nearest the middle.
      const els = kids.map((n, i) => (isEl(n) ? i : -1)).filter((i) => i > 0);
      if (!els.length) return;
      at = els.reduce((best, i) => (Math.abs(i - mid) < Math.abs(best - mid) ? i : best));
    }

    kids.splice(at, 0, sourceNote(), text('\n'));
  };
}
