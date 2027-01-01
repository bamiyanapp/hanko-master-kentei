# システムアーキテクチャ設計

## 1. 構成概要

現行のMVPは、フロントエンドのみで完結する構成である。
判定・スコア・ランク・進捗は、すべてブラウザ内で処理する。
進捗（実績ポイント・クリア済み案件）とプレイ履歴（案件ごとの自己ベストと全案件のハイスコア表示を含む）は `localStorage` へ保存する。
バックエンド（`backend/handler.js`）はスタブのみで、フロントエンドから呼び出していない。
データベースも現時点では使っていない。

## 2. 技術スタック

- **Frontend**: Next.js (React), TypeScript, Bootstrap
- **Backend**: AWS Lambda, API Gateway（スタブのみ。未接続）
- **Database**: なし（進捗は `localStorage`）。DynamoDBは将来案
- **Infrastructure**: OSLS（Serverless Framework互換のOSSフォーク）
- **AI Integration**: 未実装（Phase 2/3、issue #203〜#209）。AIマナー講師の設計は [ai-manner-instructor.md](ai-manner-instructor.md) にある

## 3. コンポーネント構成

### 3.1 フロントエンド (Next.js)

- 案件選択：8案件（`frontend/src/data/scenarios.ts`）から選ぶ。
- ステージ進行：各案件は起票・再鑑・検閲の3ステージで構成する。
- 捺印ミニゲーム：回転・飛び回る印鑑・長押し・位置合わせ・お辞儀の5種。
- 判定：`frontend/src/lib/judgement.ts` がルールごとに採点する。
- 昇格：`frontend/src/lib/rank.ts` が実績ポイントからランクを決める。
- プレイ履歴：`frontend/src/lib/playHistory.ts` が端末内へ記録し、案件ごとの自己ベストと全案件のハイスコア上位を集計する（issue #206）。オンラインランキングは未実装である（設計は [online-ranking.md](online-ranking.md)）。
- 音声実況：`frontend/src/lib/speech.ts` がブラウザ標準の音声合成で判定コメントを読み上げる（issue #207）。
- エンディング：最高ランク到達後に電子承認システム導入を告げる。

### 3.2 バックエンド (AWS Lambda)

`backend/handler.js` の3関数は未実装であり、入力を反射せず501（`not_implemented`）を返すスタブである。呼ぶ画面は無く、進捗・プレイ履歴は端末内保存で完結する。

- `judgeHanko`: 将来、捺印の合否判定を担う想定。
- `getStage`: 将来、ステージ情報の取得を担う想定。
- `updateProgress`: 将来、進捗の保存を担う想定（issue #206）。

### 3.3 データベース

現時点ではデータベースを使っていない。
`backend/serverless.yml` にもテーブル定義は無い。
将来のテーブル案は [db_design.md](db_design.md) に残す。

## 4. インフラ構成図 (イメージ)

<details>
<summary>ソースを表示（mermaid記法）</summary>

```mermaid
graph TD
    User[User Browser] --> Frontend[Next.js / GitHub Pages]
    Frontend --> LocalStorage[(localStorage)]
    Frontend -.将来.-> APIGateway[Amazon API Gateway]
    APIGateway -.-> Lambda[AWS Lambda]
    Lambda -.-> DynamoDB[(Amazon DynamoDB)]
```

上記の```mermaid```ブロックはPR差分ビュー・API経由でのファイル取得等ではテキストのまま表示され図として確認できない（[bamiyanapp/karuta#824](https://github.com/bamiyanapp/karuta/issues/824)）。ソース（mermaid記法）はこのまま維持する。下記はその画像（常に最新版）である。`enable_mermaid_render`（`render-mermaid-diagrams` job）が`main`へのマージのたびに再レンダリングする。結果は`docs-diagrams`ブランチの`latest/`へ上書き公開している。

</details>

![Architecture (rendered)](https://raw.githubusercontent.com/bamiyanapp/hanko-master-kentei/docs-diagrams/latest/architecture.png)

## 5. デプロイフロー

1. フロントエンドはGitHub Pagesへデプロイする。
2. バックエンドはOSLS（`npx osls deploy`）でAWSへデプロイする。
3. デプロイの正は `.github/workflows/cd.yml` とする。
