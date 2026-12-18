'use strict';

// バックエンドAPIは未実装である（issue #206・#191）。
// 進捗・プレイ履歴はフロントエンドがlocalStorageへ保存しており、
// このAPIを呼ぶ画面は無い。未実装のまま200と入力のエコーを返すと、
// 成功したように見えるうえ、リクエストヘッダー等をそのまま反射してしまう。
// 実装するまでは501で未実装であることを明示し、入力は返さない。
function notImplemented(endpoint) {
  return {
    statusCode: 501,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      error: 'not_implemented',
      message: `${endpoint} is not implemented yet`,
    }),
  };
}

module.exports.judgeHanko = async () => notImplemented('judgeHanko');

module.exports.getStage = async () => notImplemented('getStage');

module.exports.updateProgress = async () => notImplemented('updateProgress');
