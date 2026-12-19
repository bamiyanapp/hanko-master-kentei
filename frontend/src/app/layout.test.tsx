import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

// ルートレイアウト（issue #490）。CSP meta・セーフエリア・manifest等の
// 土台が消えないよう固定する。SW登録と更新通知は別テストで固定済みの
// ため、ここでは描画されることだけを確認する。
vi.mock('../components/ServiceWorkerRegistration', () => ({
  default: () => <div data-testid="sw-registration" />,
}));
vi.mock('../components/UpdateNotifier', () => ({
  default: () => <div data-testid="update-notifier" />,
}));

import RootLayout, { metadata, viewport } from './layout';
import { CONTENT_SECURITY_POLICY } from '../lib/contentSecurityPolicy';

describe('RootLayout (issue #490)', () => {
  it('viewport-fit=coverとテーマカラーでセーフエリアを有効にする', () => {
    expect(viewport).toMatchObject({
      themeColor: '#D93A21',
      width: 'device-width',
      initialScale: 1,
      viewportFit: 'cover',
    });
  });

  it('タイトル・説明・相対パスのmanifestとアイコンをmetadataで宣言する', () => {
    expect(metadata.title).toBe('ハンコマスター検定');
    expect(metadata.description).toBeTruthy();
    // basePath配下でも解決される相対パスであること
    expect(metadata.manifest).toBe('manifest.json');
    expect(metadata.icons).toMatchObject({
      apple: 'apple-touch-icon.png',
    });
  });

  it('lang=ja・CSP meta・SW登録・更新通知・childrenを描画する', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <p>本文</p>
      </RootLayout>,
    );
    expect(html).toContain('lang="ja"');
    expect(html).toContain('http-equiv="Content-Security-Policy"');
    // CSPの正本（contentSecurityPolicy.ts）の主要ディレクティブが入ること
    expect(CONTENT_SECURITY_POLICY).toContain("default-src 'self'");
    expect(html).toContain('default-src');
    expect(html).toContain('object-src');
    expect(html).toContain('data-testid="sw-registration"');
    expect(html).toContain('data-testid="update-notifier"');
    expect(html).toContain('本文');
  });
});
