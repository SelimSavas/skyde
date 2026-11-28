// Öne çıkan kapaklarını 1080 × 1080 üretir (300 px tasarımı 3,6 kat ölçekleyerek)
import { createRequire } from "node:module"; import { pathToFileURL } from "node:url"; import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const [page_, outdir] = process.argv.slice(2);
const names = { h1_ada: "ada", h2_defne: "defne", h3_pamuk: "pamuk", h4_haftalar: "haftalar", h5_listeler: "listeler", h6_gece: "gece", h7_uzman: "uzman", h8_topluluk: "topluluk" };
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 3.6 });
await p.goto(pathToFileURL(path.resolve(page_)).href); await p.evaluate(async () => { await document.fonts.ready; }); await p.waitForTimeout(300);
for (const [k, v] of Object.entries(names)) {
  const el = await p.$(`[data-shot="${k}"]`);
  await el.evaluate(e => { e.style.borderRadius = "0"; });
  await el.screenshot({ path: path.join(outdir, `one-cikan-${v}.png`) });
}
await b.close();
