import { describe, it, expect, vi, afterEach } from 'vitest';

// next.config.mjs は環境変数で basePath（GitHub Pages配信時の
// /hanko-master-kentei 配下）を決め、public/ 配下の静的アセット
// （効果音等）を参照するクライアント側へ NEXT_PUBLIC_BASE_PATH
// として渡す。ここがずれると配信先でアセットが404になるため、
// ローカルとGitHub Actionsの両方の導出を固定する（#490）。
// 設定はモジュール読み込み時に決まるため、テストごとに読み込み直す。
async function loadNextConfig() {
  vi.resetModules();
  const mod = await import('../../next.config.mjs');
  return mod.default;
}

describe('next.config.mjs（basePathと環境変数の導出）', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('ローカルではbasePath・assetPrefixが空で、静的書き出しが有効', async () => {
    vi.stubEnv('GITHUB_ACTIONS', '');

    const config = await loadNextConfig();

    expect(config.basePath).toBe('');
    expect(config.assetPrefix).toBe('');
    expect(config.output).toBe('export');
    expect(config.images?.unoptimized).toBe(true);
    expect(config.env?.NEXT_PUBLIC_BASE_PATH).toBe('');
  });

  it('GitHub Actionsでは/hanko-master-kentei配下をbasePathにし、クライアントへも渡す', async () => {
    vi.stubEnv('GITHUB_ACTIONS', 'true');

    const config = await loadNextConfig();

    expect(config.basePath).toBe('/hanko-master-kentei');
    expect(config.assetPrefix).toBe('/hanko-master-kentei/');
    expect(config.env?.NEXT_PUBLIC_BASE_PATH).toBe('/hanko-master-kentei');
  });

  it("GITHUB_ACTIONSが'true'以外ではローカル扱いになる", async () => {
    vi.stubEnv('GITHUB_ACTIONS', 'false');

    const config = await loadNextConfig();

    expect(config.basePath).toBe('');
    expect(config.env?.NEXT_PUBLIC_BASE_PATH).toBe('');
  });
});
