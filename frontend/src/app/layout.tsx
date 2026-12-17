import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
// 共通フォント「M PLUS Rounded 1c」はGoogle Fonts CDNから直読みせず、
// @fontsourceで同梱する（issue #490）。font-family名は共通テーマ
// （bootstrap-theme.css）の指定と一致する。
import "@fontsource/m-plus-rounded-1c/400.css";
import "@fontsource/m-plus-rounded-1c/700.css";
import "./globals.css";
import ServiceWorkerRegistration from "../components/ServiceWorkerRegistration";
import UpdateNotifier from "../components/UpdateNotifier";
import { CONTENT_SECURITY_POLICY } from "../lib/contentSecurityPolicy";

export const metadata: Metadata = {
  title: "ハンコマスター検定",
  description: "日本の伝統的なマナー、ハンコ捺印の極意を学ぶ。",
  // GitHub PagesのbasePath配下（/hanko-master-kentei/）に配信されるため、
  // Next.jsのMetadata APIがbasePathを自動付与しないルート相対パス（先頭"/"）ではなく、
  // ページ自身のURLを基準に解決される相対パスを使う（next.config.mjsの
  // basePath設定と二重管理にならないようにするため）。
  manifest: "manifest.json",
  icons: {
    icon: [
      { url: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#D93A21",
  // セーフエリア（ノッチ等）へコンテンツが潜り込まないよう、viewport-fitを
  // 有効にし、globals.cssのenv(safe-area-inset-*)で余白を確保する（issue #490）。
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {/* CSPはGitHub Pagesでヘッダー付与できないためmetaで付与する
            （issue #490。方針はlib/contentSecurityPolicy.ts参照）。
            Reactがmetaをheadへ巻き上げるため、body先頭に置いても
            ビルド成果物ではhead内に出力される。 */}
        <meta httpEquiv="Content-Security-Policy" content={CONTENT_SECURITY_POLICY} />
        <ServiceWorkerRegistration />
        <UpdateNotifier />
        {children}
      </body>
    </html>
  );
}
