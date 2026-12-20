import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 2026-12-13: AdSense was removed; 2026-12-14 the Withchcompany account meta + loader came back for revenue.
// 2026-12-21: the layout may carry AdSense, but only our own publisher id.
const PUB = 'ca-pub-4490818204529253';
test('AdSense wiring in the layout uses only our publisher id', () => {
  const layout = readFileSync('src/layouts/Base.astro', 'utf8');
  const ids = [...new Set(layout.match(/ca-pub-\d{10,}/g) || [])];
  assert.deepEqual(ids.filter((id) => id !== PUB), []);
  for (const m of layout.match(/adsbygoogle\.js[^"']*/g) || []) assert.ok(m.includes('client=' + PUB), m);
});
