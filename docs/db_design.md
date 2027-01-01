# データベース設計 (DynamoDB)

> 現時点ではデータベースを使っていない。
> 進捗はブラウザの `localStorage` へ保存する（`frontend/src/lib/rank.ts`）。
> 本書は、オンラインランキング・プレイ履歴（issue #206）で
> DynamoDBを導入する場合の将来案である。
> `backend/serverless.yml` にもテーブル定義はまだ無い。
>
> issue #206 のテーブル設計は [online-ranking.md](online-ranking.md) を正とする。
> 下記の `Users`・`Scores` は、同書の `players`・`plays` に置き換える。

## 1. テーブル設計

### 1.1 Users テーブル
ユーザーのゲーム進捗を管理する。

- **PK**: `userId` (String) - ユーザー識別子
- **Attributes**:
  - `currentStage` (Number): 現在挑戦中のステージID
  - `totalScore` (Number): 累計スコア（誠意スコアなど）
  - `updatedAt` (String): ISO8601形式の更新日時

### 1.2 Stages テーブル
各ステージの定義とマナー（ルール）を管理する。

- **PK**: `stageId` (Number) - ステージ番号
- **Attributes**:
  - `title` (String): ステージ名 (例: "課長承認")
  - `approver` (String): 承認者名
  - `rules` (Map): 判定基準 (角度、位置、濃さなどの許容範囲)
  - `messages` (List): 差し戻し時のランダムメッセージ集

### 1.3 Scores テーブル (将来)
ハイスコアランキング用のデータ。

- **PK**: `userId` (String)
- **SK**: `stageId` (Number)
- **Attributes**:
  - `clearTime` (Number): クリアまでにかかった時間（秒）
  - `hankoState` (Map): クリア時の捺印データ（座標、回転）

## 2. アクセスパターン
1. **ユーザー進捗取得**: `Users` から `userId` をキーに `GetItem` する
2. **ステージ情報取得**: `Stages` から `stageId` をキーに `GetItem` する
3. **進捗更新**: `UpdateItem` in `Users` (increment `currentStage`)
