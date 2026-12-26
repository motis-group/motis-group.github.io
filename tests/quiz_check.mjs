import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const PORT = 8437;
const BASE = `http://localhost:${PORT}`;
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--directory', 'out'], { stdio: 'ignore' });
const browser = await chromium.launch({ channel: 'chrome' });
const found = [];
const answers = new Map();

async function open(page, path) {
  for (let tries = 0; ; tries++) {
    try {
      return await page.goto(BASE + path, { waitUntil: 'networkidle' });
    } catch (error) {
      if (tries === 20) throw error;
      await new Promise((done) => setTimeout(done, 100));
    }
  }
}

try {
  const first = await browser.newPage();
  await open(first, '/start/');
  const options = await first.$$eval('fieldset', (sets) => sets.map((set) => [...set.querySelectorAll('label')].map((label) => label.textContent.trim())));
  await first.close();

  const jobs = options[0].flatMap((a) => options[1].flatMap((b) => options[2].map((c) => [a, b, c])));
  const total = jobs.length;
  await Promise.all(
    [...Array(6)].map(async () => {
      const page = await browser.newPage();
      for (let picked = jobs.shift(); picked; picked = jobs.shift()) {
        await open(page, '/start/');
        for (const [i, label] of picked.entries()) {
          await page.locator('fieldset').nth(i).getByText(label, { exact: true }).click();
        }
        await page.getByRole('link', { name: 'Continue' }).click();
        await page.waitForURL(/catches=/, { waitUntil: 'networkidle' });
        answers.set(picked.join(' / '), (await page.locator('main').innerText()).trim());
      }
    }),
  );

  if (total !== 128 || answers.size !== total) found.push(`${answers.size} of ${total} combinations reached an answer, want 128`);
  const seen = new Map();
  for (const [route, text] of answers) {
    if (seen.has(text)) found.push(`"${route}" gets the same page as "${seen.get(text)}"`);
    else seen.set(text, route);
    if (route.endsWith('/ Nobody') && /your own people spotted it|don’t think you should pay me/.test(text)) found.push(`"${route}" is told that somebody would notice`);
    if (route.includes('go past me') && /the person who knows/.test(text)) found.push(`"${route}" is told to ask somebody else`);
  }
  mkdirSync('tests/out', { recursive: true });
  writeFileSync('tests/out/quiz-answers.md', [...answers].sort().map(([route, text]) => `# ${route}\n\n${text}\n`).join('\n'));
} finally {
  await browser.close();
  server.kill();
}

found.slice(0, 12).forEach((line) => console.log(`FAILED ${line}`));
console.log(`${answers.size} combinations, ${found.length} failures`);
process.exit(found.length ? 1 : 0);
