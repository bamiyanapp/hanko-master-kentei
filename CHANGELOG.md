## [1.22.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.22.0...v1.22.1) (2026-12-31)


### Bug Fixes

* **deps:** update dependency @fontsource/m-plus-rounded-1c to v6 ([320bd38](https://github.com/bamiyanapp/hanko-master-kentei/commit/320bd38dde81c010c4d8766efb298bd3ed3bcff5))

# [1.22.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.5...v1.22.0) (2026-12-24)


### Features

* **ci:** dev-standardsの自動着手を取り込む ([#544](https://github.com/bamiyanapp/hanko-master-kentei/issues/544)) ([0c3dbba](https://github.com/bamiyanapp/hanko-master-kentei/commit/0c3dbba9f0daf5f073402d540f149322c929e006))

## [1.21.5](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.4...v1.21.5) (2026-12-24)


### Bug Fixes

* **frontend:** 未知のscoreが混ざっても判定がNaNにならずfailとして扱う ([#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490)) ([#539](https://github.com/bamiyanapp/hanko-master-kentei/issues/539)) ([3bababe](https://github.com/bamiyanapp/hanko-master-kentei/commit/3bababe949ce04c16dcfb35d8264e554afef552e))

## [1.21.4](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.3...v1.21.4) (2026-12-23)


### Bug Fixes

* **frontend:** 許容誤差が無限大や負数のルールで常にexcellentにならないようにする ([#537](https://github.com/bamiyanapp/hanko-master-kentei/issues/537)) ([4722013](https://github.com/bamiyanapp/hanko-master-kentei/commit/4722013b85123094f3c4e6beec26e3d917551e1f)), closes [#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490)

## [1.21.3](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.2...v1.21.3) (2026-12-20)


### Bug Fixes

* **frontend:** お辞儀捺印を掴み直しても現在の傾きから続けて調整できるようにする ([#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490)) ([#532](https://github.com/bamiyanapp/hanko-master-kentei/issues/532)) ([3ee4116](https://github.com/bamiyanapp/hanko-master-kentei/commit/3ee41161621c05c2942941197be2e7b5950252e7))

## [1.21.2](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.1...v1.21.2) (2026-12-20)


### Bug Fixes

* **frontend:** 範囲外スコアや空白だけの名前のプレイ履歴を読み飛ばし上限件数で切る ([#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)) ([#530](https://github.com/bamiyanapp/hanko-master-kentei/issues/530)) ([2929e3d](https://github.com/bamiyanapp/hanko-master-kentei/commit/2929e3dd79026eea962b47944775955f511bdc5b))

## [1.21.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.21.0...v1.21.1) (2026-12-19)


### Bug Fixes

* **frontend:** ランク保存データの負・無限大ポイントと不正なクリア済みidを正規化する ([#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490)) ([#526](https://github.com/bamiyanapp/hanko-master-kentei/issues/526)) ([b65c8c7](https://github.com/bamiyanapp/hanko-master-kentei/commit/b65c8c73957219bf0fa6f4be1eb9a4d78f5b0d33))

# [1.21.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.20.0...v1.21.0) (2026-12-18)


### Features

* **frontend:** プレイ履歴に集計表示と履歴削除を追加する ([#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)) ([#513](https://github.com/bamiyanapp/hanko-master-kentei/issues/513)) ([57273a5](https://github.com/bamiyanapp/hanko-master-kentei/commit/57273a56fe45286208bb4ebc609bb3786f101a75))

# [1.20.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.19.0...v1.20.0) (2026-12-18)


### Features

* **frontend:** プレイ履歴に全案件のハイスコア上位表示を追加する ([#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)) ([#508](https://github.com/bamiyanapp/hanko-master-kentei/issues/508)) ([d675013](https://github.com/bamiyanapp/hanko-master-kentei/commit/d6750138ae86117cf10d1bdd88f6340c79c2d346))

# [1.19.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.18.0...v1.19.0) (2026-12-18)


### Features

* 進められる変更をまとめる ([#506](https://github.com/bamiyanapp/hanko-master-kentei/issues/506)) ([d439e9f](https://github.com/bamiyanapp/hanko-master-kentei/commit/d439e9fd8f555fe8d40926dad7ea3e8e514ca49a)), closes [#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)

# [1.18.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.17.1...v1.18.0) (2026-12-18)


### Features

* 進められる変更をまとめる ([#503](https://github.com/bamiyanapp/hanko-master-kentei/issues/503)) ([17f3aae](https://github.com/bamiyanapp/hanko-master-kentei/commit/17f3aae8bd8b62ad4d449c0c068c31eb42dbab54)), closes [#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)

## [1.17.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.17.0...v1.17.1) (2026-12-18)


### Bug Fixes

* **deps:** update dependency next to v16.5.3 ([#500](https://github.com/bamiyanapp/hanko-master-kentei/issues/500)) ([efc9542](https://github.com/bamiyanapp/hanko-master-kentei/commit/efc95422fa2376518678b09fab6858c616f89388))

# [1.17.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.16.0...v1.17.0) (2026-12-17)


### Features

* 進められる変更をまとめる ([#498](https://github.com/bamiyanapp/hanko-master-kentei/issues/498)) ([578aa1c](https://github.com/bamiyanapp/hanko-master-kentei/commit/578aa1ceb2f3eca932ee23384079a30cfe5c2728)), closes [#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)

# [1.16.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.15.0...v1.16.0) (2026-12-17)


### Features

* 競合解消済みの変更をまとめる ([#495](https://github.com/bamiyanapp/hanko-master-kentei/issues/495)) ([0acd606](https://github.com/bamiyanapp/hanko-master-kentei/commit/0acd606603611bdff7dfc09ff427163a1d46507f)), closes [#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490)

# [1.15.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.14.0...v1.15.0) (2026-12-17)


### Features

* 進められる変更をまとめる ([#493](https://github.com/bamiyanapp/hanko-master-kentei/issues/493)) ([b0dbe28](https://github.com/bamiyanapp/hanko-master-kentei/commit/b0dbe28b4c2a076c75f448e25e1cb8163189cded)), closes [#206](https://github.com/bamiyanapp/hanko-master-kentei/issues/206)

# [1.14.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.16...v1.14.0) (2026-12-17)


### Features

* 棚卸しで進められる変更をまとめる ([#491](https://github.com/bamiyanapp/hanko-master-kentei/issues/491)) ([1d3242f](https://github.com/bamiyanapp/hanko-master-kentei/commit/1d3242f5735c629844f17d23547a052110f12e4d)), closes [#490](https://github.com/bamiyanapp/hanko-master-kentei/issues/490) [#207](https://github.com/bamiyanapp/hanko-master-kentei/issues/207)

## [1.13.16](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.15...v1.13.16) (2026-12-08)


### Bug Fixes

* **deps:** update dependency next to v16.5.1 ([#471](https://github.com/bamiyanapp/hanko-master-kentei/issues/471)) ([3335b64](https://github.com/bamiyanapp/hanko-master-kentei/commit/3335b64740661652fcff4d39aff4737fcd738b4b))

## [1.13.15](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.14...v1.13.15) (2026-12-02)


### Bug Fixes

* **deps:** update dependency next to v16.5.0 ([#463](https://github.com/bamiyanapp/hanko-master-kentei/issues/463)) ([8ed34be](https://github.com/bamiyanapp/hanko-master-kentei/commit/8ed34be054a140913a53f354ba1809586a1a4617))

## [1.13.14](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.13...v1.13.14) (2026-11-13)


### Bug Fixes

* self_refをuses:と同じv2.123.0に合わせる ([#404](https://github.com/bamiyanapp/hanko-master-kentei/issues/404)) ([3712bda](https://github.com/bamiyanapp/hanko-master-kentei/commit/3712bda894d7c261baeffe5e170dfb4c34d42d6b))

## [1.13.13](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.12...v1.13.13) (2026-11-11)


### Bug Fixes

* **deps:** update dependency bootstrap to v5.3.9 ([#398](https://github.com/bamiyanapp/hanko-master-kentei/issues/398)) ([faa30f4](https://github.com/bamiyanapp/hanko-master-kentei/commit/faa30f4a9282d43cc4e2dc87f822b07ea2ab6757))

## [1.13.12](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.11...v1.13.12) (2026-11-10)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.4.6 ([#395](https://github.com/bamiyanapp/hanko-master-kentei/issues/395)) ([7291878](https://github.com/bamiyanapp/hanko-master-kentei/commit/7291878ca5828d585b9a4f29f5fc81f3dc458bb3))

## [1.13.11](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.10...v1.13.11) (2026-11-08)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.4.5 ([#390](https://github.com/bamiyanapp/hanko-master-kentei/issues/390)) ([8c3f4d8](https://github.com/bamiyanapp/hanko-master-kentei/commit/8c3f4d8354609d2c3b450987742d549c3fd30706))

## [1.13.10](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.9...v1.13.10) (2026-11-08)


### Bug Fixes

* **ci:** ci.yml・codeql.ymlのpermissions不足でCIが起動しない問題を修正する ([#392](https://github.com/bamiyanapp/hanko-master-kentei/issues/392)) ([ea03c05](https://github.com/bamiyanapp/hanko-master-kentei/commit/ea03c050b0db69ce8d7a945cef6a042f5feabfc4)), closes [#391](https://github.com/bamiyanapp/hanko-master-kentei/issues/391) [#391](https://github.com/bamiyanapp/hanko-master-kentei/issues/391)

## [1.13.9](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.8...v1.13.9) (2026-10-27)


### Bug Fixes

* **deps:** update react monorepo to v19.3.1 ([242af5b](https://github.com/bamiyanapp/hanko-master-kentei/commit/242af5b8539fbad639dc2038a8dd357d9c41334a))

## [1.13.8](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.7...v1.13.8) (2026-10-27)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.4.3 ([#381](https://github.com/bamiyanapp/hanko-master-kentei/issues/381)) ([4fa9a53](https://github.com/bamiyanapp/hanko-master-kentei/commit/4fa9a5345f4b4dd5035fe57bf12e8029d8a89c1d))

## [1.13.7](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.6...v1.13.7) (2026-10-07)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.4.0 ([#368](https://github.com/bamiyanapp/hanko-master-kentei/issues/368)) ([7c6b843](https://github.com/bamiyanapp/hanko-master-kentei/commit/7c6b843a84831f40d9de6cc64b7da837172b247c))

## [1.13.6](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.5...v1.13.6) (2026-10-01)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.3.8 ([#346](https://github.com/bamiyanapp/hanko-master-kentei/issues/346)) ([7b55ada](https://github.com/bamiyanapp/hanko-master-kentei/commit/7b55ada3136fd20b741c0f437678ae7d2cdc8c50))

## [1.13.5](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.4...v1.13.5) (2026-09-29)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.3.7 ([#344](https://github.com/bamiyanapp/hanko-master-kentei/issues/344)) ([7e2d2de](https://github.com/bamiyanapp/hanko-master-kentei/commit/7e2d2de0ef27c6a5f42eeeadfd5b8d70c364432a))

## [1.13.4](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.3...v1.13.4) (2026-09-25)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.3.6 ([#326](https://github.com/bamiyanapp/hanko-master-kentei/issues/326)) ([e86bd56](https://github.com/bamiyanapp/hanko-master-kentei/commit/e86bd5677821d5f3a30de04bdf3ae9344b795f92))

## [1.13.3](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.2...v1.13.3) (2026-09-11)


### Bug Fixes

* **pwa:** マスカブルアイコン(maskable-icon-512.png)が下寄りのまま取り残されていたのを修正 ([#307](https://github.com/bamiyanapp/hanko-master-kentei/issues/307)) ([e092576](https://github.com/bamiyanapp/hanko-master-kentei/commit/e09257650626ce4346ecb5c03fea22f0c7b49b3b))

## [1.13.2](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.1...v1.13.2) (2026-09-11)


### Bug Fixes

* **deps:** update nextjs monorepo to v16.3.5 ([#306](https://github.com/bamiyanapp/hanko-master-kentei/issues/306)) ([a5703fa](https://github.com/bamiyanapp/hanko-master-kentei/commit/a5703fa8b654b1c64ac8158e7c090e2c86e99ebf))

## [1.13.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.13.0...v1.13.1) (2026-09-10)


### Bug Fixes

* **deps:** update react monorepo to v19.3.0 ([#303](https://github.com/bamiyanapp/hanko-master-kentei/issues/303)) ([a7c73be](https://github.com/bamiyanapp/hanko-master-kentei/commit/a7c73bee9212af29cf020c16665229d6f053f058))

# [1.13.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.12.0...v1.13.0) (2026-09-09)


### Features

* **content:** 残り4案件（交通費精算・テレワーク・接待交際費・新規サービス導入）を追加する ([#294](https://github.com/bamiyanapp/hanko-master-kentei/issues/294)) ([0b7c0ff](https://github.com/bamiyanapp/hanko-master-kentei/commit/0b7c0ff7905b0f59b825cac8934d36a93ade2aec))

# [1.12.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.11.2...v1.12.0) (2026-09-08)


### Features

* **minigame:** 捺印ミニゲームを2種追加し備品購入申請案件を実装する ([#290](https://github.com/bamiyanapp/hanko-master-kentei/issues/290)) ([ea18205](https://github.com/bamiyanapp/hanko-master-kentei/commit/ea18205dc3dc328b536725c627ee63db6158894c))

## [1.11.2](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.11.1...v1.11.2) (2026-09-08)


### Bug Fixes

* **pwa:** PWAアイコンの💮絵文字が中心より下寄りに表示される不具合を修正 ([#289](https://github.com/bamiyanapp/hanko-master-kentei/issues/289)) ([8e5a78a](https://github.com/bamiyanapp/hanko-master-kentei/commit/8e5a78a8c82877dcfbcc3c7fc764e237e4eaf776))

## [1.11.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.11.0...v1.11.1) (2026-09-08)


### Bug Fixes

* **ui:** 共通CSS（フォント）をshared/ui/bootstrap-theme.css経由で適用する ([#288](https://github.com/bamiyanapp/hanko-master-kentei/issues/288)) ([a3b3b1e](https://github.com/bamiyanapp/hanko-master-kentei/commit/a3b3b1ec17a53ac560d4104cfb7c0f40004d89d6))

# [1.11.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.10.0...v1.11.0) (2026-09-08)


### Features

* **content:** 初期案件コンテンツ（有給休暇申請・出張申請）を整備する ([#287](https://github.com/bamiyanapp/hanko-master-kentei/issues/287)) ([e909093](https://github.com/bamiyanapp/hanko-master-kentei/commit/e909093aa7573091b6bd11140590843631583edd))

# [1.10.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.9.0...v1.10.0) (2026-09-08)


### Features

* **ending:** 最高ランク到達時のエンディング演出を実装する ([#286](https://github.com/bamiyanapp/hanko-master-kentei/issues/286)) ([16493d4](https://github.com/bamiyanapp/hanko-master-kentei/commit/16493d46c88eaad52fc4c087fe27af96c1f78da6))

# [1.9.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.8.0...v1.9.0) (2026-09-08)


### Features

* **result:** 結果画面に昇格判定の演出を追加する ([#285](https://github.com/bamiyanapp/hanko-master-kentei/issues/285)) ([cdfe15b](https://github.com/bamiyanapp/hanko-master-kentei/commit/cdfe15b002f81956263723477fcdc8d6b13546c0))

# [1.8.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.7.0...v1.8.0) (2026-09-08)


### Features

* **rank:** 昇格・ランクシステム（見習い〜ハンコマスター）を実装する ([#284](https://github.com/bamiyanapp/hanko-master-kentei/issues/284)) ([1a8a905](https://github.com/bamiyanapp/hanko-master-kentei/commit/1a8a9055fe70587f861ad5bb0d0d3954e2733c53))

# [1.7.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.6.0...v1.7.0) (2026-09-08)


### Features

* **stage-flow:** 申請画面と3ステージ進行（起票・再鑑・検閲）を実装する ([#283](https://github.com/bamiyanapp/hanko-master-kentei/issues/283)) ([4c2f994](https://github.com/bamiyanapp/hanko-master-kentei/commit/4c2f994dc90905892211043cef6d47105f07851c))

# [1.6.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.5.0...v1.6.0) (2026-09-08)


### Features

* **judgement:** 判定エンジン・スコアリング（格式/礼節/誠意/精密性）を実装する ([#282](https://github.com/bamiyanapp/hanko-master-kentei/issues/282)) ([7c7f7b9](https://github.com/bamiyanapp/hanko-master-kentei/commit/7c7f7b9e82b1d8f7d621e5305b52a5bc77119a6d))

# [1.5.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.4.0...v1.5.0) (2026-09-08)


### Features

* **minigame:** 捺印ミニゲーム「位置合わせ（ドラッグ&ドロップ）」を実装する ([#281](https://github.com/bamiyanapp/hanko-master-kentei/issues/281)) ([7d43766](https://github.com/bamiyanapp/hanko-master-kentei/commit/7d43766852eb2da5540950853bf54af2d20b2397))

# [1.4.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.3.0...v1.4.0) (2026-09-08)


### Features

* **minigame:** 捺印ミニゲーム「長押し捺印（印影濃度）」を実装する ([#280](https://github.com/bamiyanapp/hanko-master-kentei/issues/280)) ([9f152bc](https://github.com/bamiyanapp/hanko-master-kentei/commit/9f152bce359836bbaaa6b7f678b5876a7dade561))

# [1.3.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.2.0...v1.3.0) (2026-09-08)


### Features

* **minigame:** 捺印ミニゲーム「回転印」を正式なコンポーネントへ再構成する ([#279](https://github.com/bamiyanapp/hanko-master-kentei/issues/279)) ([7105650](https://github.com/bamiyanapp/hanko-master-kentei/commit/7105650bf216d9da66b15796c5de17c37840f8d5))

# [1.2.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.1.0...v1.2.0) (2026-09-08)


### Features

* **ui:** トップ画面・案件選択画面を実装する ([#278](https://github.com/bamiyanapp/hanko-master-kentei/issues/278)) ([b6cca9b](https://github.com/bamiyanapp/hanko-master-kentei/commit/b6cca9b4cf8f5bcfed9d8d6ab34842c1a782d9e7))

# [1.1.0](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.0.2...v1.1.0) (2026-09-08)


### Features

* **data:** Scenario/Stage/Ruleの型定義とサンプルシナリオを追加する ([#277](https://github.com/bamiyanapp/hanko-master-kentei/issues/277)) ([9fbc10e](https://github.com/bamiyanapp/hanko-master-kentei/commit/9fbc10e7e4c4f8634fe104ae3638101f2ab61e27))

## [1.0.2](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.0.1...v1.0.2) (2026-09-04)


### Bug Fixes

* **cd:** dev-standards参照をv2.7.5へ更新しreleaseジョブを正常化する ([#265](https://github.com/bamiyanapp/hanko-master-kentei/issues/265)) ([53404a5](https://github.com/bamiyanapp/hanko-master-kentei/commit/53404a53b82907cdf6832edf95dc6b3367e0ca72)), closes [#261](https://github.com/bamiyanapp/hanko-master-kentei/issues/261)

## [1.0.1](https://github.com/bamiyanapp/hanko-master-kentei/compare/v1.0.0...v1.0.1) (2026-09-03)


### Bug Fixes

* **cd:** dev-standards参照をv2.7.4へ更新しreleaseジョブの不具合を解消 ([#263](https://github.com/bamiyanapp/hanko-master-kentei/issues/263)) ([aeb0402](https://github.com/bamiyanapp/hanko-master-kentei/commit/aeb0402af3996f858b7dbe98e33550f6b05a8e41)), closes [#261](https://github.com/bamiyanapp/hanko-master-kentei/issues/261)

# 1.0.0 (2026-09-03)


### Bug Fixes

* **backend:** ESLint v9 形式の設定ファイルを追加 ([86acddc](https://github.com/bamiyanapp/hanko-master-kentei/commit/86acddcf5c45b620bab8358b2f943b9461756f83))
* **backend:** Serverless Frameworkをv3に固定 ([#22](https://github.com/bamiyanapp/hanko-master-kentei/issues/22)) ([a5b9777](https://github.com/bamiyanapp/hanko-master-kentei/commit/a5b977770fb101f8f19c55d8bbb7d29fe28f8461))
* **backend:** serverless.ymlのframeworkVersionをv4へ合わせる ([#96](https://github.com/bamiyanapp/hanko-master-kentei/issues/96)) ([#97](https://github.com/bamiyanapp/hanko-master-kentei/issues/97)) ([63ec8eb](https://github.com/bamiyanapp/hanko-master-kentei/commit/63ec8eb593979aae4db74c5844da8740e65f1237))
* **backend:** データベースシード用のプレースホルダーファイルを追加 ([#24](https://github.com/bamiyanapp/hanko-master-kentei/issues/24)) ([850a3d9](https://github.com/bamiyanapp/hanko-master-kentei/commit/850a3d9ec617eab74988cd0ae94a76d224bc9708))
* **backend:** デプロイをOSLSへ切り替える ([#96](https://github.com/bamiyanapp/hanko-master-kentei/issues/96)) ([#99](https://github.com/bamiyanapp/hanko-master-kentei/issues/99)) ([aee9556](https://github.com/bamiyanapp/hanko-master-kentei/commit/aee9556e117d810180a194b121f8b65417487c6b)), closes [#88](https://github.com/bamiyanapp/hanko-master-kentei/issues/88)
* **cd:** frontendデプロイのcheckoutでsubmoduleを取得する ([#220](https://github.com/bamiyanapp/hanko-master-kentei/issues/220)) ([b622064](https://github.com/bamiyanapp/hanko-master-kentei/commit/b6220641df2a336c54d63d2e5f78abfdaea44dce)), closes [#219](https://github.com/bamiyanapp/hanko-master-kentei/issues/219)
* **ci:** CDのgitプッシュにおける403エラーを修正 ([#17](https://github.com/bamiyanapp/hanko-master-kentei/issues/17)) ([fb11ff5](https://github.com/bamiyanapp/hanko-master-kentei/commit/fb11ff53a9d190a91f48d4e7f8c210717e602b05))
* **ci:** CDのトリガーをmainブランチの更新に変更 ([#14](https://github.com/bamiyanapp/hanko-master-kentei/issues/14)) ([59bc232](https://github.com/bamiyanapp/hanko-master-kentei/commit/59bc2320e50e56eb98703f5025319f2c7026998d))
* **ci:** CDのトリガーをPRクローズ（マージ時）に変更 ([#15](https://github.com/bamiyanapp/hanko-master-kentei/issues/15)) ([717e47b](https://github.com/bamiyanapp/hanko-master-kentei/commit/717e47b4db40518c0b92f8a4cd799ff7b758cffb))
* **ci:** commitlintの依存関係と設定ファイルを追加し、CIジョブを修正 ([e58a579](https://github.com/bamiyanapp/hanko-master-kentei/commit/e58a5791c49ff54f443e562ee63acf3b57a12997))
* **ci:** fix lint command by specifying directory for next lint ([1373250](https://github.com/bamiyanapp/hanko-master-kentei/commit/1373250f48316f6359e7d5a2e9ec8d93563c0b4e))
* **ci:** GitHub Actionsでの依存関係キャッシュ解決エラーの修正 ([#19](https://github.com/bamiyanapp/hanko-master-kentei/issues/19)) ([5be18a1](https://github.com/bamiyanapp/hanko-master-kentei/commit/5be18a1561caf4f8a836bd0fc3d09b7d774c2674))
* **ci:** GitHub ActionsのNode.jsを24へ移行、キャッシュ設定の修正 ([#20](https://github.com/bamiyanapp/hanko-master-kentei/issues/20)) ([daeb8f9](https://github.com/bamiyanapp/hanko-master-kentei/commit/daeb8f9e7922692b8cd0d497ee49393c52ad5652))
* **ci:** remove npm cache to avoid lock file error ([b2561b6](https://github.com/bamiyanapp/hanko-master-kentei/commit/b2561b6b2e174e06382b078d62bb758b367db40c))
* **ci:** reusable-ci.yml呼び出しの入力名をenable_release_syncからenable_releaseへ修正 ([#40](https://github.com/bamiyanapp/hanko-master-kentei/issues/40)) ([61f6b79](https://github.com/bamiyanapp/hanko-master-kentei/commit/61f6b79acfc3f13e187b409aea4f5ae1776e6c78))
* **ci:** リリース同期処理での権限エラーの解決 ([#13](https://github.com/bamiyanapp/hanko-master-kentei/issues/13)) ([09af532](https://github.com/bamiyanapp/hanko-master-kentei/commit/09af532ac7bba2b1d801b98de3074e9e3edadf50))
* **ci:** 自動マージにBOT_TOKENを使用するよう修正 ([#21](https://github.com/bamiyanapp/hanko-master-kentei/issues/21)) ([462e83a](https://github.com/bamiyanapp/hanko-master-kentei/commit/462e83a4dd675e15525bf2a262fd36ba569bd288))
* **deps:** update nextjs monorepo to v16.3.0 ([#109](https://github.com/bamiyanapp/hanko-master-kentei/issues/109)) ([1b13d49](https://github.com/bamiyanapp/hanko-master-kentei/commit/1b13d49dbfa72783238a0187e9ce7162d903aead))
* **deps:** update nextjs monorepo to v16.3.1 ([#130](https://github.com/bamiyanapp/hanko-master-kentei/issues/130)) ([ed776ca](https://github.com/bamiyanapp/hanko-master-kentei/commit/ed776ca4f779f2b2452cfbffc7db52a64fa8613a))
* **deps:** update nextjs monorepo to v16.3.2 ([#159](https://github.com/bamiyanapp/hanko-master-kentei/issues/159)) ([d84c149](https://github.com/bamiyanapp/hanko-master-kentei/commit/d84c149aef0b86aa65fccf1034a48a02a2c38f77))
* **deps:** update nextjs monorepo to v16.3.3 ([#176](https://github.com/bamiyanapp/hanko-master-kentei/issues/176)) ([2fe0d01](https://github.com/bamiyanapp/hanko-master-kentei/commit/2fe0d0115f33cf230c61206917a9f7df2298ea0e))
* **deps:** update nextjs monorepo to v16.3.4 ([#251](https://github.com/bamiyanapp/hanko-master-kentei/issues/251)) ([d8f3592](https://github.com/bamiyanapp/hanko-master-kentei/commit/d8f359270dad75ba494ce09f73c1177b36025828))
* **frontend:** CI上のnext lintエラーの修正 ([f5ad100](https://github.com/bamiyanapp/hanko-master-kentei/commit/f5ad10006b45c2989bd48436a31e3fd30653b4df))
* **frontend:** GitHub PagesでCSSが効かない問題を修正 ([c53045c](https://github.com/bamiyanapp/hanko-master-kentei/commit/c53045c4cd32dd56e765e69c7c77cb10583c476d))
* **frontend:** GitHub Pages向けの静的エクスポートを有効化 ([#23](https://github.com/bamiyanapp/hanko-master-kentei/issues/23)) ([ad50341](https://github.com/bamiyanapp/hanko-master-kentei/commit/ad503416bdc5038fc29a6a48673687674b6aaab2))
* **frontend:** ダークモード時のトップ画面文字色が読めない不具合を修正 ([#257](https://github.com/bamiyanapp/hanko-master-kentei/issues/257)) ([855cff4](https://github.com/bamiyanapp/hanko-master-kentei/commit/855cff4d9fa05c445e7f4bd3e7bbdc065c5142c6)), closes [#239](https://github.com/bamiyanapp/hanko-master-kentei/issues/239)
* **frontend:** フロントエンドのテスト修正とカバレッジ閾値の調整 ([ec09eae](https://github.com/bamiyanapp/hanko-master-kentei/commit/ec09eae84c88e60ceb3267dc36aa0034c9705f6f))
* **frontend:** 検定開始ボタンのイベント追加と判定実装 ([#25](https://github.com/bamiyanapp/hanko-master-kentei/issues/25)) ([2f83a3a](https://github.com/bamiyanapp/hanko-master-kentei/commit/2f83a3a061d43428157dbd017c0d79b99e1f78bd))
* **frontend:** 稟議タイトルや捺印欄等の文字色視認性向上 ([#30](https://github.com/bamiyanapp/hanko-master-kentei/issues/30)) ([b5e374e](https://github.com/bamiyanapp/hanko-master-kentei/commit/b5e374e9517319b287a22c7d7284c0ead96433d8))
* **renovate:** typescriptのメジャー更新を保留する ([#91](https://github.com/bamiyanapp/hanko-master-kentei/issues/91)) ([#94](https://github.com/bamiyanapp/hanko-master-kentei/issues/94)) ([bdb4d36](https://github.com/bamiyanapp/hanko-master-kentei/commit/bdb4d362134022e819e4cf2939fca32a5ab1aa15))
* **ui:** Tailwind v4 のビルド設定を追加しCSSが効かない問題を解決 ([b5c629c](https://github.com/bamiyanapp/hanko-master-kentei/commit/b5c629c3e3b190e66b728b0f0df1bcb78580a15c))


### Features

* **cd:** semantic-releaseを導入しGitHub側にバージョンを反映する ([#262](https://github.com/bamiyanapp/hanko-master-kentei/issues/262)) ([78066c7](https://github.com/bamiyanapp/hanko-master-kentei/commit/78066c7b940684c2df0a15494ea97aad83268468)), closes [#261](https://github.com/bamiyanapp/hanko-master-kentei/issues/261)
* **ci:** CIとCDのワークフローを分離 ([#18](https://github.com/bamiyanapp/hanko-master-kentei/issues/18)) ([7eed47b](https://github.com/bamiyanapp/hanko-master-kentei/commit/7eed47b0037fa008f7f277a392eddec662592247))
* **ci:** CIワークフローとCDワークフローを一本化 ([#16](https://github.com/bamiyanapp/hanko-master-kentei/issues/16)) ([e40f15b](https://github.com/bamiyanapp/hanko-master-kentei/commit/e40f15ba638421c4861c194589bafafb4de14748))
* **ci:** GitHub Actionsワークフローの設定とプロジェクト構成の調整 ([c8d05ba](https://github.com/bamiyanapp/hanko-master-kentei/commit/c8d05ba00e5c78ca5adfb42429b840dff019894e))
* **ci:** フロント・バックのテストジョブを matrix を用いて並列化 ([50c835f](https://github.com/bamiyanapp/hanko-master-kentei/commit/50c835fcd284210884aab52055d09293d1f651f3))
* **ci:** 並列でのコードLintジョブの復元とエラー解決 ([#12](https://github.com/bamiyanapp/hanko-master-kentei/issues/12)) ([6123853](https://github.com/bamiyanapp/hanko-master-kentei/commit/6123853643c6d1dd087e097f2342eb895637f829))
* **ci:** 品質ゲート機能を導入する ([#89](https://github.com/bamiyanapp/hanko-master-kentei/issues/89)) ([#102](https://github.com/bamiyanapp/hanko-master-kentei/issues/102)) ([a9fb06f](https://github.com/bamiyanapp/hanko-master-kentei/commit/a9fb06f0ee2cd2c59035e4f8b9ba9ea85e285cdf))
* **deps:** Bootstrap 5.3を導入する（Tailwindと並存） ([#229](https://github.com/bamiyanapp/hanko-master-kentei/issues/229)) ([8a2f736](https://github.com/bamiyanapp/hanko-master-kentei/commit/8a2f736bbbeeaa5419f9c89ac29adcfec13fa587)), closes [#224](https://github.com/bamiyanapp/hanko-master-kentei/issues/224)
* **frontend:** URLパラメータとの同期によるブックマーカブル化 ([#29](https://github.com/bamiyanapp/hanko-master-kentei/issues/29)) ([ddc3451](https://github.com/bamiyanapp/hanko-master-kentei/commit/ddc34511ae869e8dbfd67601c89de844fc7e7388))
* **frontend:** クイズ画面をBootstrapクラスへ書き換え ([#236](https://github.com/bamiyanapp/hanko-master-kentei/issues/236)) ([6e8ffd2](https://github.com/bamiyanapp/hanko-master-kentei/commit/6e8ffd286aeefa6dc549c4e26b5f332b5a2e3a95)), closes [#226](https://github.com/bamiyanapp/hanko-master-kentei/issues/226)
* **frontend:** トップ画面をBootstrapクラスへ書き換え ([#233](https://github.com/bamiyanapp/hanko-master-kentei/issues/233)) ([b1d5c72](https://github.com/bamiyanapp/hanko-master-kentei/commit/b1d5c722cf5ed858132d77472b4ea59cc945cf59)), closes [#225](https://github.com/bamiyanapp/hanko-master-kentei/issues/225)
* **frontend:** ビルドバージョン情報をトップ画面に表示する ([#260](https://github.com/bamiyanapp/hanko-master-kentei/issues/260)) ([ed26f7a](https://github.com/bamiyanapp/hanko-master-kentei/commit/ed26f7a189d4256ac9c728975cf14ea9d6c22445)), closes [#248](https://github.com/bamiyanapp/hanko-master-kentei/issues/248)
* **pwa:** Service Worker導入でPWA更新問題を解消 ([#214](https://github.com/bamiyanapp/hanko-master-kentei/issues/214)) ([#215](https://github.com/bamiyanapp/hanko-master-kentei/issues/215)) ([e309de7](https://github.com/bamiyanapp/hanko-master-kentei/commit/e309de74e9347d82d49be072617cd20118c4eec6))
* **pwa:** アイコンをトップページの💮デザインへ差し替え ([#218](https://github.com/bamiyanapp/hanko-master-kentei/issues/218)) ([ae269cd](https://github.com/bamiyanapp/hanko-master-kentei/commit/ae269cd96e612af941c1ae832552af4058a23b73)), closes [#fee2e2](https://github.com/bamiyanapp/hanko-master-kentei/issues/fee2e2) [#217](https://github.com/bamiyanapp/hanko-master-kentei/issues/217)
* **pwa:** はんこアイコンでPWAインストールに対応 ([#160](https://github.com/bamiyanapp/hanko-master-kentei/issues/160)) ([#161](https://github.com/bamiyanapp/hanko-master-kentei/issues/161)) ([9ab552b](https://github.com/bamiyanapp/hanko-master-kentei/commit/9ab552beb94b8ef15e473096235468700b0fad48))
* **setup:** frontendとbackendのプロジェクト構成を初期化 ([30fedfe](https://github.com/bamiyanapp/hanko-master-kentei/commit/30fedfe13f513355818eb438d9a5b16dbc025101))
* **sfx:** 捺印操作へdev-standards共通効果音を設定 ([#210](https://github.com/bamiyanapp/hanko-master-kentei/issues/210)) ([#211](https://github.com/bamiyanapp/hanko-master-kentei/issues/211)) ([dbea635](https://github.com/bamiyanapp/hanko-master-kentei/commit/dbea635259d735f0abdebb4f7643ba6942218b4a))
