import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

// public/manifest.json（PWAマニフェスト）の整合性テスト（#490）。
// 表示名・テーマ色・アイコン実在が崩れると、ホーム画面追加時の
// 見た目が静かに壊れるため固定する。

type Manifest = {
  name: string;
  short_name: string;
  description: string;
  start_url: string;
  display: string;
  background_color: string;
  theme_color: string;
  icons: { src: string; sizes: string; type: string; purpose: string }[];
};

const publicDir = path.resolve(__dirname, '../../public');
const manifest = JSON.parse(
  readFileSync(path.join(publicDir, 'manifest.json'), 'utf8'),
) as Manifest;

describe('manifest.json (#490)', () => {
  it('アプリ名・短縮名・説明を持ち、standaloneで起動する', () => {
    expect(manifest.name).toBe('はんこマスター検定');
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.description).toBeTruthy();
    expect(manifest.start_url).toBe('.');
    expect(manifest.display).toBe('standalone');
  });

  it('theme_colorがルートレイアウトのthemeColorと一致する', () => {
    const layout = readFileSync(path.resolve(__dirname, '../app/layout.tsx'), 'utf8');
    const match = /themeColor:\s*"([^"]+)"/.exec(layout);
    expect(match).not.toBeNull();
    expect(manifest.theme_color).toBe(match?.[1]);
    expect(manifest.background_color).toMatch(/^#[0-9A-Fa-f]{6}$/);
  });

  it('192・512・maskableのアイコンを宣言し、実ファイルが存在する', () => {
    const sizes = manifest.icons.map((icon) => icon.sizes);
    expect(sizes).toContain('192x192');
    expect(sizes).toContain('512x512');
    expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(true);
    for (const icon of manifest.icons) {
      expect(icon.type).toBe('image/png');
      expect(existsSync(path.join(publicDir, icon.src)), icon.src).toBe(true);
    }
  });
});
