import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [target, directory, ...extraWidths] = process.argv.slice(2);
const widthIsValid = (width) => Number.isInteger(width) && width >= 280 && width <= 2560;
if (!target || !directory || !extraWidths.every((value) => widthIsValid(Number(value)))) {
  console.error('Usage: check-layout.mjs <local-html-or-url> <capture-directory> [extra-width ...]');
  process.exit(2);
}

const here = createRequire(import.meta.url);
const fromProject = createRequire(join(process.cwd(), 'package.json'));
let playwright;
if (process.env.ESSENTIAL_PLAYWRIGHT) {
  playwright = here(resolve(process.env.ESSENTIAL_PLAYWRIGHT));
} else {
  for (const load of [fromProject, here]) {
    for (const name of ['playwright', 'playwright-core']) {
      try {
        playwright = load(name);
        break;
      } catch (error) {
        if (error.code !== 'MODULE_NOT_FOUND') throw error;
      }
    }
    if (playwright) break;
  }
}
if (!playwright?.chromium) {
  console.error('Playwright was not found. Use the project’s Playwright or set ESSENTIAL_PLAYWRIGHT to its path.');
  process.exit(2);
}

const url = /^(https?:|file:)/i.test(target) ? new URL(target).href : pathToFileURL(resolve(target)).href;
const outputDirectory = resolve(directory);
await mkdir(outputDirectory, { recursive: true });
const browser = await playwright.chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto(url, { waitUntil: 'load' });

  const css = await page.evaluate(() => {
    const conditions = new Set();
    const seen = new Set();
    let unreadableStylesheets = 0;
    function visitSheet(sheet) {
      if (seen.has(sheet)) return;
      seen.add(sheet);
      if (sheet.media?.mediaText) conditions.add(sheet.media.mediaText);
      try {
        visitRules(sheet.cssRules);
      } catch (error) {
        if (error.name !== 'SecurityError') throw error;
        unreadableStylesheets += 1;
      }
    }
    function visitRules(rules) {
      for (const rule of rules) {
        if (rule instanceof CSSMediaRule) conditions.add(rule.conditionText);
        if (rule.styleSheet) visitSheet(rule.styleSheet);
        if (rule.cssRules) visitRules(rule.cssRules);
      }
    }
    for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) visitSheet(sheet);
    return { conditions: [...conditions], unreadableStylesheets };
  });

  const breakpoints = new Set();
  for (const condition of css.conditions) {
    const widthClauses = condition.match(/\([^()]*(?:\bwidth\b)[^()]*\)/gi) || [];
    for (const clause of widthClauses) {
      for (const [, value, unit] of clause.matchAll(/(\d+(?:\.\d+)?)\s*(px|rem|em)\b/gi)) {
        const pixels = Math.round(Number(value) * (unit.toLowerCase() === 'px' ? 1 : 16));
        if (widthIsValid(pixels)) breakpoints.add(pixels);
      }
    }
  }
  const widths = new Set([320, 390, 768, 1280, 1440, ...extraWidths.map(Number)]);
  for (const edge of breakpoints) {
    for (const width of [edge - 1, edge, edge + 1]) {
      if (widthIsValid(width)) widths.add(width);
    }
  }

  const samples = [];
  for (const width of [...widths].sort((a, b) => a - b)) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(async () => { await document.fonts.ready; });
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const screenshot = `${width}.png`;
    await page.screenshot({ path: join(outputDirectory, screenshot), animations: 'disabled' });
    samples.push({ width, scrollWidth, horizontalOverflow: scrollWidth > width, screenshot });
  }
  const report = { url, height: 900, breakpoints: [...breakpoints].sort((a, b) => a - b), unreadableStylesheets: css.unreadableStylesheets, pageErrors, samples };
  await writeFile(join(outputDirectory, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`${samples.length} viewport captures; ${samples.filter((sample) => sample.horizontalOverflow).length} overflow; ${pageErrors.length} page errors.`);
} finally {
  await browser.close();
}
