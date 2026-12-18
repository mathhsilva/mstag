// Renders every slide of posts.js to out/<id>-<n>.png at 1080x1350.
// Usage: node render.js [id ...]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const posts = require('./posts.js');

(async () => {
  const only = process.argv.slice(2);
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const p of posts) {
    if (only.length && !only.includes(p.id)) continue;
    for (let i = 0; i < p.slides.length; i++) {
      const f = path.join(__dirname, `_tmp_${p.id}_${i}.html`);
      fs.writeFileSync(f, p.slides[i]);
      await page.goto('http://localhost:8766/' + path.basename(f), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(__dirname, 'out', `${p.id}-${i + 1}.png`) });
      fs.unlinkSync(f);
    }
    console.log('ok', p.id, p.slides.length);
  }
  await b.close();
})();
