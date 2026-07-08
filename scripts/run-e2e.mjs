import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import process from 'node:process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const BASE_URL = 'http://127.0.0.1:4173';

function wait(ms) {
  return delay(ms);
}

async function waitForServer() {
  const deadline = Date.now() + 30000;

  while (Date.now() < deadline) {
    try {
      const response = await globalThis.fetch(BASE_URL);
      if (response.ok) {
        return;
      }
    } catch {
      await wait(1000);
    }
  }

  throw new Error('E2E server did not become ready in time.');
}

async function run() {
  const server = spawn(
    process.platform === 'win32' ? 'cmd.exe' : 'npm',
    process.platform === 'win32'
      ? ['/c', 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort']
      : ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'],
    {
      stdio: 'inherit',
      shell: false,
    },
  );

  let browser;

  try {
    await waitForServer();

    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
    const consoleIssues = [];
    const pageErrors = [];

    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleIssues.push(message.text());
      }
    });

    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    const title = await page.locator('h1').textContent();
    const metricCount = await page.locator('[data-testid="metric-card"]').count();
    const chartCount = await page.locator('[data-testid="chart-container"]').count();

    assert.equal(title, '如意数据大屏');
    assert.ok(metricCount >= 1, 'Expected at least one metric card.');
    assert.ok(chartCount >= 1, 'Expected at least one chart container.');
    assert.equal(consoleIssues.length, 0, `Console errors found: ${consoleIssues.join(', ')}`);
    assert.equal(pageErrors.length, 0, `Page errors found: ${pageErrors.join(', ')}`);

    globalThis.console.log('E2E verification passed.');
  } finally {
    await browser?.close();

    if (process.platform === 'win32') {
      server.kill('SIGTERM');
    } else {
      server.kill();
    }
  }
}

run().catch((error) => {
  globalThis.console.error(error);
  process.exitCode = 1;
});
