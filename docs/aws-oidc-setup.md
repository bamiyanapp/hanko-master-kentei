# AWSのデプロイ認証をOIDCへ切り替える手順

backendのデプロイを、長期アクセスキーからOIDCの一時クレデンシャルへ切り替える手順である（issue #442）。
考え方は、dev-standardsの[aws-oidc-deploy-pattern.md](../dev-standards/docs/infra-auth/aws-oidc-deploy-pattern.md)を参照する。
操作は、すべてスマートフォンのブラウザ（GitHubの画面）でできる。

## 現在の状態

- IAMロールの定義は、[`infra/github-oidc-deploy-role.yml`](../infra/github-oidc-deploy-role.yml)にある。AWSには、まだ作っていない
- workflowの変更は、[`.github/pending-workflow-patches/442.patch`](../.github/pending-workflow-patches/442.patch)にある。まだ適用していない
- 同じパッチに、[定期スキャン](cicd-pipeline-specification.md#定期スキャン)のworkflowも入っている。適用は、1回でよい
- 手順3で変数を登録するまで、デプロイは、従来の長期キーで動く

## 必要な値

| 項目 | 値 |
|---|---|
| OIDCプロバイダーのURL | `https://token.actions.githubusercontent.com` |
| OIDCプロバイダーの対象者（audience） | `sts.amazonaws.com` |
| IAMロール名 | `hanko-master-kentei-github-deploy` |
| ロールを使えるブランチ | `bamiyanapp/hanko-master-kentei`の`main`だけ |
| リージョン | `ap-northeast-1` |
| GitHubに登録する変数名 | `AWS_DEPLOY_ROLE_ARN` |
| 変数に入れる値 | `arn:aws:iam::<AWSアカウントID>:role/hanko-master-kentei-github-deploy`（手順2の結果に表示される） |

## 手順

1. パッチを適用したPRを作り、マージする。PRの作成は、Claude Code（Web版・アプリ）のセッションへ依頼する（「#442のパッチを適用するPRを作って」）。イシューの`@claude`と自動着手は、workflowを変更できない
   - 同じPRで、パッチのファイルを削除し、この文書と[CI/CDの仕様](cicd-pipeline-specification.md#定期スキャン)の状態を更新する
   - パッチ内のdev-standardsの版は、その時点の`ci.yml`の版にそろえる。そろっていないと、CIが失敗する
2. GitHubの「Actions」で「Setup AWS OIDC」を開き、「Run workflow」を押す。成功したら、実行結果のSummaryに出る値をコピーする
3. GitHubの「Settings」→「Secrets and variables」→「Actions」→「Variables」で、`AWS_DEPLOY_ROLE_ARN`を登録する
4. 次に`main`へマージされたときのCDで、`deploy-backend`の成功を確かめる。「OIDCでAWSの一時クレデンシャルを取得する」が実行されていれば、OIDCで動いている
5. 成功したら、`cd.yml`の長期キーの指定と、`setup-aws-oidc.yml`を削除するPRを作る。マージ後に、issue #442を閉じる

手順2の結果に出る値には、AWSアカウントIDが含まれる。このリポジトリは公開のため、実行結果も公開される。
アカウントIDは、認証情報ではない。公開を避けたいときは、手順2の前に、Claudeへ相談する。

## うまくいかないとき

- **手順2が権限不足で失敗する**: 長期キーのIAMユーザーに、IAMを操作する権限が無い。エラーに出た権限を、AWS側で足す必要がある
- **手順4が権限不足で失敗する**: 変数`AWS_DEPLOY_ROLE_ARN`を削除すると、長期キーでのデプロイに戻る。そのうえで、足りない権限をロールの定義に足す

長期キーのSecretsを、他のプロダクトと共有していることがある。Secretsの削除とキーの失効は、他のプロダクトが使っていないことを確かめてから行う。

## ロールの権限

権限は、`backend/serverless.yml`のデプロイに要る範囲を、名前で絞って定義した。現行のIAMユーザーの権限は、確認できていない。
DynamoDBのテーブルを足すなど、使うAWSサービスを増やすときは、ロールの権限も足す。
