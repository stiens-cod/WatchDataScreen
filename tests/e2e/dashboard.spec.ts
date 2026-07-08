import { expect, test } from '@playwright/test';

test('renders dashboard screen', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('screen-title')).toContainText('当前时间');
  await expect(page.getByTestId('metric-card').first()).toBeVisible();
  await expect(page.getByTestId('chart-container').first()).toBeVisible();
  await expect(page.locator('h1')).toContainText('监控数据大屏');
});
