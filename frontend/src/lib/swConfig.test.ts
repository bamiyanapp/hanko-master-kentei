import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';

// public/sw-config.js（dev-standards共通sw.jsがimportScriptsで読み込む
// プロダクト固有設定）の単体テスト（#490）。
// GitHub PagesのbasePath配下でもprecache先がずれないよう、
// sw.js自身のURLからbasePathを導出する部分を固定する。

type SwConfig = {
  cacheVersion: string;
  precacheUrls: string[];
  apiHostnames: string[];
  noCacheSameOriginPrefixes: string[];
};

const loadSwConfig = (swPathname: string): SwConfig => {
  const source = readFileSync(path.resolve(__dirname, '../../public/sw-config.js'), 'utf8');
  const self: { location: { pathname: string }; SW_CONFIG?: SwConfig } = {
    location: { pathname: swPathname },
  };
  new Function('self', source)(self);
  if (!self.SW_CONFIG) throw new Error('SW_CONFIGが設定されていない');
  return self.SW_CONFIG;
};

describe('sw-config.js (#490)', () => {
  it('basePath配下では、その配下のトップをprecacheする', () => {
    const config = loadSwConfig('/hanko-master-kentei/sw.js');
    expect(config.precacheUrls).toEqual(['/hanko-master-kentei/']);
  });

  it('basePathなし（ローカル開発）では、ルートをprecacheする', () => {
    const config = loadSwConfig('/sw.js');
    expect(config.precacheUrls).toEqual(['/']);
  });

  it('cacheVersionを持ち、APIはキャッシュ対象に含めない', () => {
    const config = loadSwConfig('/hanko-master-kentei/sw.js');
    expect(config.cacheVersion).toBeTruthy();
    // 現状フロントエンドは外部APIを呼び出していないため空。
    // API呼び出しを追加する場合はホスト名の追記と合わせてここも更新する
    expect(config.apiHostnames).toEqual([]);
    expect(config.noCacheSameOriginPrefixes).toEqual([]);
  });
});
