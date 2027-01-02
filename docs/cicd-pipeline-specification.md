# CI/CD Pipeline Specification（hanko-master-kentei固有）

共通のCI/CDパイプライン仕様は
[dev-standards/docs/ci-cd/cicd-security/cicd-pipeline-specification/README.md](../dev-standards/docs/ci-cd/cicd-security/cicd-pipeline-specification/README.md) を参照する。
Architecture・`reusable-ci.yml` / `reusable-cd.yml` の実行内容・リリース運用等が対象である。

本ドキュメントには、共通ドキュメントに書かれていない本リポジトリ固有のデプロイ内容のみを記載する。

## CI（`.github/workflows/ci.yml`）

`dev-standards` の `reusable-ci.yml` を呼び出す（`node_version: "24"` / `workspaces: true`）。
semantic-release によるバージョン管理・リリースは `cd.yml` 側で担うため、非推奨input `enable_release`（reusable-cd.ymlへ移動済み）は指定しない。

## 定期スキャン

dev-standardsの定期スキャンを、`.github/workflows/periodic-scans.yml`で動かす（issue #442）。
**このworkflowは、まだ無い。** [`442.patch`](../.github/pending-workflow-patches/442.patch)の適用後に、動き始める。
適用の手順は、[aws-oidc-setup.md](aws-oidc-setup.md)の手順1である。OIDCの切り替えを待たずに、スキャンは動く。

| スキャン | 実行（日本時間） |
|---|---|
| 依存パッケージの脆弱性 | 毎日 6:23 |
| 依存パッケージの非推奨 | 月曜 6:53 |
| シークレット（全履歴） | 月曜 6:53 |
| Lambdaランタイムのサポート終了 | 月曜 6:53 |

- 検知した内容は、スキャンごとのイシューにまとまる
- すぐに動かすときは、GitHubの「Actions」→「Periodic Scans」→「Run workflow」を使う
- 脆弱性スキャンは、対応時間の記録（`docs/generated/`）を、`main`へ自動で反映する。直接pushできないときは、PRを作ってマージする
- ランタイムのバージョン遅延スキャンは、導入しない。理由は、[`periodic-scans-opt-out.json`](../.github/periodic-scans-opt-out.json)にある

## CD（`.github/workflows/cd.yml`）

`main` ブランチへのpushをトリガーとする独自ワークフローを持つ。
`release` ジョブは `reusable-cd.yml`（semantic-release）を呼び出す（issue #261）。Conventional Commits の履歴からバージョン・GitHubタグ・Releaseを自動生成する。
frontend・backendのデプロイジョブは `needs: release` でその後に実行される。バージョン更新コミットを含む最新の `main` をcheckoutしてからデプロイする。

### frontend（GitHub Pages）

- dev-standardsの共通複合action `deploy-github-pages`（タグ固定参照、`workspaces: true`）を呼び出す
- リポジトリルートで `npm ci`（npm workspaces構成のため）を実行する。次に `frontend` で `npm run build`（Next.jsの静的エクスポート、出力先 `frontend/out`）を実行する。最後に `actions/upload-pages-artifact` → `actions/deploy-pages` でGitHub Pagesへデプロイする

### backend（OSLS / AWS Lambda）

- `backend` で `npx osls deploy`（`serverless.yml` に基づきAWS Lambda / API Gatewayを構築、region: `ap-northeast-1`）
- OSLS（[oss-serverless/osls](https://github.com/oss-serverless/osls)）はServerless Framework互換のOSSフォークで、`serverless.yml`の設定形式・CLIコマンド体系をそのまま引き継ぐ。Serverless Framework v4以降が要求するサインイン・ライセンスキーが不要なため採用している（issue #96）
- デプロイ後、`node seed.js` でDynamoDBへ初期データを投入

### 環境変数（プロダクト固有）

| 変数名 | 説明 |
|---|---|
| `AWS_ACCESS_KEY_ID` | backendデプロイ（`osls deploy`）・seed投入（`seed.js`）で使用するAWS認証情報 |
| `AWS_SECRET_ACCESS_KEY` | 同上 |

長期アクセスキーは、OIDCの一時クレデンシャルへ切り替える予定である（issue #442）。手順と現在の状態は、[aws-oidc-setup.md](aws-oidc-setup.md)を参照する。
