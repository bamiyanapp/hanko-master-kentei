// Content-Security-Policy の値（issue #490）。
//
// 配信は GitHub Pages（静的ホスティング）でレスポンスヘッダーを付与
// できないため、layout.tsx の <meta httpEquiv="Content-Security-Policy">
// で付与する。meta 方式では frame-ancestors / report-uri は無効なため
// 含めない（クリックジャッキング対策はヘッダー付与可能な配信への移行時）。
//
// script-src / style-src の 'unsafe-inline' は、Next.js の静的エクスポートが
// インラインスクリプト（RSCペイロード）とインラインスタイルを出力するため
// 現時点では必須。フォントは @fontsource で同梱済み（#490）のため、
// Google Fonts CDN への許可は含めていない。
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');
