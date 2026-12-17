import { test, expect } from '@playwright/test';

// トップ画面から案件選択画面への遷移（issue #490 E2E導入の第一弾）。
// 判定・進捗はlocalStorageのみで完結し、バックエンド接続は不要。
test.describe('トップ画面と案件選択', () => {
  test('トップ画面にタイトルと「検定を受ける」が表示される', async ({ page }) => {
    await page.goto('./');

    await expect(page.getByRole('heading', { name: 'ハンコマスター検定' })).toBeVisible();
    await expect(page.getByRole('button', { name: '検定を受ける' })).toBeVisible();
    await expect(page.getByText(/現在の階級:/)).toBeVisible();
  });

  test('「検定を受ける」で案件選択画面へ遷移し、戻れる', async ({ page }) => {
    await page.goto('./');

    await page.getByRole('button', { name: '検定を受ける' }).click();
    await expect(page.getByRole('heading', { name: '案件を選択してください' })).toBeVisible();
    await expect(page).toHaveURL(/screen=selection/);

    await page.getByRole('button', { name: '戻る' }).click();
    await expect(page.getByRole('button', { name: '検定を受ける' })).toBeVisible();
  });

  test('未実装の実績は押せず、プレイ履歴は押せる', async ({ page }) => {
    await page.goto('./');

    await expect(page.getByRole('button', { name: /実績/ })).toBeDisabled();
    await expect(page.getByRole('button', { name: /プレイ履歴/ })).toBeEnabled();
  });
});
