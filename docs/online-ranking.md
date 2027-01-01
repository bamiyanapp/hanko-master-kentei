# オンラインランキング・プレイ履歴の設計（issue #206）

> 本書は設計であり、未実装である。実装は issue #573 で行う。
> 端末内のプレイ履歴（`frontend/src/lib/playHistory.ts`）は実装済みである。

## 1. 範囲と決定

issue #206 の決定（2026-12-31）は次のとおりである。

- 端末で作る匿名IDでプレイ履歴を記録し、ランキングを表示する。
- ログイン機構は入れない。後からアカウントを結び付けられる形にする。
- スコアの妥当性チェックとAPI Gatewayのスロットリングで、不正な投稿を抑える。

## 2. 設計の前提となる現状

- `backend/handler.js` の3関数は、501を返すスタブである。呼ぶ画面は無い。
- 画面の記録に残るのは、全ステージに合格してクリアした案件だけである。
- 全8案件は、どれもルールが6件で、うち1件が謎マナー（`custom`）である。
- 謎マナーは常に `good`（70点）のため、1案件の満点は95点、8案件の合計は760点である。
- 画面のCSPは `connect-src 'self'` のため、このままではAPIを呼べない。

## 3. 全体の流れ

1. 利用者がランキング画面で「参加する」を押すと、端末が匿名IDを作る。
2. 参加後に案件をクリアすると、案件IDと各ルールの評価を送る。
3. サーバーが点数を計算し直し、履歴と自己ベストを保存する。
4. ランキング画面は、上位50件を取得して表示する。

参加前の履歴は送らない。端末内の履歴には、各ルールの評価が残っていないためである。

## 4. 匿名IDとアカウントへの結び付け

| 名前 | 作り方 | 用途 | 公開 |
|---|---|---|---|
| `playerId` | 端末の `crypto.randomUUID()` | 本人として送信・削除する鍵 | しない |
| `publicId` | `playerId` のSHA-256の先頭16桁（サーバーで計算） | 一覧の中の自分を見分ける | する |

- `playerId` を知る人は、本人として投稿できる。応答・ログ・URLに出さない。
- 端末は `localStorage` の `hanko-master-kentei:online` に両IDを保存する。
- `crypto.randomUUID` が無い環境では、参加ボタンを無効にする。ゲームは使える。
- ブラウザの保存データが消えると、別の参加者になる。古い記録はランキングに残る。

後からログインを足すときは、`players` の項目に `accountId` を付ける。
紐付けの要求は、ログインの認証と `playerId` の両方を必須にする。
複数の端末を束ねるときは、`accountId` の索引を追加してまとめる。
今回は `accountId` を作らない。

## 5. API

既存のREST API（`http`）は呼ぶ画面が無い。3関数の口をすべてHTTP API（`httpApi`）へ移す。
REST APIを残さないのは、制限の無い入口を作らないためである。
`judgeHanko` と `getStage` は今回の対象外で、501のままにする。

| メソッドとパス | 入力 | 応答 |
|---|---|---|
| `POST /progress`（`updateProgress`） | `playerId`・`playId`・`scenarioId`・`grades` | `publicId`・`displayName`・`overallScore`・`totalBest` |
| `GET /ranking` | なし | 上位50件の `publicId`・`displayName`・`totalBest`・`clearedCount` |
| `POST /players/delete` | `playerId` | 削除した結果（何度呼んでも成功） |

- `grades` はステージごとの評価の配列である。例は `[["good"],["excellent","fail"]]` である。
- 点数と日時は受け取らない。サーバーが計算する。
- `playId` はクリアごとに端末が作る。同じ `playId` の再送は、二重に数えない。
- 画面は、`ApplicationStageFlow` の `onComplete` で各ルールの評価も渡すように直す。

## 6. 不正な投稿の対策

匿名の書き込みのため、不正は完全には防げない。被害を抑える方針にする。
参考は dev-standards の[匿名の書き込みAPIの対策](../dev-standards/docs/backend/api-data/anonymous-write-api-pattern.md)である。

### 妥当性チェック

違反は400で拒否する。エラー文言に入力値を含めない。

- 本文は2KBまで。`playerId` と `playId` はUUIDの形式である。
- `scenarioId` は、バックエンドが持つ案件の一覧にある。
- `grades` のステージ数と各ステージの件数が、案件の定義と一致する。
- 評価は `excellent`・`good`・`fail` のいずれかで、謎マナーの位置は `good` である。
- どのステージも平均60点以上である（画面はこれを満たさないと先へ進めない）。

点数の計算は `judgement.ts` と同じにする。全ルールの平均を四捨五入する。
案件の一覧はバックエンドに複製し、`scenarios.ts` との一致をテストする。

範囲内の偽の満点は通る。`curl` で8案件の95点を送れば、760点になる。

### 呼び出し回数の制限

| 手段 | 初期値 | 目的 |
|---|---|---|
| API Gatewayのスロットリング | 毎秒5回、バースト20回 | 費用の上限 |
| 投稿の送信元IP単位の上限 | 1日500回 | 1か所からの連続投稿の抑制 |
| 投稿の全体の上限 | 1日5000回 | データの増え方の上限 |
| 削除の送信元IP単位の上限 | 1日50回 | 連続呼び出しの抑制 |

- スロットリングは `resources.extensions.HttpApiStage` の `DefaultRouteSettings` に書く。
- `ThrottlingRateLimit` と `ThrottlingBurstLimit` が、生成テンプレートに入ることを確認する。
- 回数の上限は、dev-standards の `shared/lambda/dailyRateLimit.js` を使う。超えたら429を返す。
- 研修では同じIPを多人数が共有するため、IP単位の値に余裕を持たせる。
- `playerId` は作り直せるため、匿名ID単位の上限は置かない。
- CORSは `https://bamiyanapp.github.io` に限る。ブラウザ以外の呼び出しには効かない。

不正な記録は、`publicId` を指定して消す管理スクリプトを用意する。
実行はスマートフォンから操作できる `workflow_dispatch` にする。

## 7. データ設計（DynamoDB）

テーブル名の先頭は `hanko-master-kentei-backend-<stage>-` とする。課金はオンデマンドにする。

| テーブル | キー | 主な属性 |
|---|---|---|
| `players` | PK `playerId` | `publicId`・`bestScores`・`totalBest`・`achievedAt`・`version`・`rankingPk`・`rankingSort` |
| `plays` | PK `playerId`、SK `playId` | `scenarioId`・`grades`・`overallScore`・`playedAt`・`expiresAt`（1年） |
| `rate-limits` | PK `limitKey` | `count`・`expiresAt`（約25時間） |

- ランキングは `players` の索引 `ranking` で引く。PKは固定値 `TOTAL`、SKは `rankingSort` である。
- `rankingSort` は、4桁ゼロ埋めの合計点と「大きい定数 − 到達時刻」を `#` でつなぐ。
- 降順で読むと、合計点が高い順、同点は先に到達した順になる。
- `plays` の追加と `players` の更新は、1つのトランザクションにする。
- `version` の条件で同時更新を検出し、読み直して再試行する。
- 表示名はテーブルに持たず、`publicId` と固定の語の一覧から毎回作る。
- `players` と `plays` は、復旧設定・削除保護・`Retain` を付ける。
- 削除の要求では、その `playerId` の `players` と `plays` をすべて消す。
- 個人を特定する情報は持たない。送信元IPは `rate-limits` にだけ約25時間残る。

## 8. 画面

- トップ画面に「ランキング」ボタンを足す。APIのURLが未設定の間は無効にする。
- ランキング画面は、参加ボタン、上位50件、自分の行の強調を表示する。
- 自分が上位50件に入らない場合は、自分の合計点だけを表示する。順位は数えない。
- 公開の記録の削除に成功したら、端末の両IDも消す。失敗したらIDを残し、やり直せるようにする。
- 送信や取得に失敗しても、ゲームと端末内の履歴は使える。再送の待ち行列は持たない。

## 9. 実装の順序と注意

1. バックエンドを先に入れ、デプロイのログでAPIのURLを確認する。
2. 画面に、URLの定数、CSPの `connect-src`、送信、ランキング画面を足す。

- URLは秘密ではないため、コードの定数にする。CSPも同じ定数を使う。
- `sw-config.js` の `apiHostnames` には追加しない。古いランキングの表示を避ける。
- 共有部品は `sync-manifest.local.json` のsymlinkで取り込む。
- その場合、`cd.yml` の `deploy-backend` のcheckoutに `submodules: true` が要る。
- デプロイ前に、`osls package` の成果物へ共有部品が入ることを確認する。
- Lambdaの実行ロールに、対象テーブルと索引への必要な権限だけを付ける。
- `infra/github-oidc-deploy-role.yml` に、DynamoDBとHTTP APIの権限を足す。
- 現在の `cd.yml` の認証情報で、これらを作れるかは未確認である。
- テストは、妥当性チェック、点数の一致、二重送信、同時更新、削除を対象にする。

## 10. 実装前に確認してほしいこと

推奨のままでよければ、変更は要らない。

| 項目 | 推奨 | 他の案 |
|---|---|---|
| 順位の決め方 | 案件ごとの最高点の合計 | 案件ごとの順位 |
| 表示名 | 自動で付ける架空の名前 | 利用者が自由に入力 |
| 参加方法 | 「参加する」を押した人だけ | 全員を自動で載せる |
| 記録の削除 | 「履歴をすべて消す」で公開の記録も消す | 端末内だけ消す |
| 保存期間 | プレイ履歴は1年、順位は削除まで | すべて削除まで |
| 費用 | 使った分だけの課金で、固定費は足さない | 固定費のある防御（WAF）を足す |

## 11. 採らなかった案

- 点数をそのまま受け取る: 任意の値を送れるため、各ルールの評価から計算し直す。
- 署名の埋め込み: 画面のコードから取り出せるため、防御にならない。
- REST APIのまま使う: ステージ単位のスロットリングを、oslsの標準機能で設定できない。
- 使用量プラン: APIキーを画面に埋め込むことになる。
- 実績ポイントで順位を付ける: 端末の累計値はサーバーで確かめられない。
