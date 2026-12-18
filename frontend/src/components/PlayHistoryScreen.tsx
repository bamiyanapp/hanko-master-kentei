'use client';

import { bestScoresByScenario, topPlays, type PlayHistoryEntry } from '@/lib/playHistory';

// issue #206: 端末内に保存したプレイ履歴の一覧と、案件ごとの自己ベスト、
// 全案件を通したハイスコア上位。
// オンラインランキングは認証・DB設計の判断待ちのため、ここでは自分の
// 記録のみを表示する。
export default function PlayHistoryScreen({
  history,
  onBack,
}: {
  history: PlayHistoryEntry[];
  onBack: () => void;
}) {
  const bestScores = bestScoresByScenario(history);
  const top = topPlays(history);
  return (
    <main className="d-flex min-vh-100 flex-column align-items-center justify-content-center p-4 p-md-5 bg-light">
      <div className="card w-100 shadow-sm" style={{ maxWidth: '42rem' }}>
        <div className="card-body p-4">
          <h2 className="fs-4 fw-bold mb-3">プレイ履歴</h2>
          {history.length === 0 ? (
            <p className="text-secondary">まだ履歴がありません。検定を受けると、ここに記録されます。</p>
          ) : (
            <>
            <h3 className="fs-6 fw-bold">自己ベスト</h3>
            <ol className="list-group list-group-numbered mb-4">
              {bestScores.map((best) => (
                <li
                  key={best.scenarioId}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    {best.scenarioTitle}
                    <span className="text-secondary small ms-2">
                      {best.playCount}回挑戦・合格{best.passCount}回
                    </span>
                  </span>
                  <strong>{best.bestScore}点</strong>
                </li>
              ))}
            </ol>
            <h3 className="fs-6 fw-bold">ハイスコア（全案件）</h3>
            <ol className="list-group list-group-numbered mb-4">
              {top.map((entry, index) => (
                <li
                  key={`${entry.playedAt}-${index}`}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    {entry.scenarioTitle}
                    <span className="text-secondary small ms-2">
                      {new Date(entry.playedAt).toLocaleDateString('ja-JP')}
                    </span>
                  </span>
                  <span>
                    <strong>{entry.overallScore}点</strong>
                    <span className={`badge ms-2 ${entry.passed ? 'text-bg-success' : 'text-bg-secondary'}`}>
                      {entry.passed ? '合格' : '不合格'}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <h3 className="fs-6 fw-bold">最近の履歴</h3>
            <ul className="list-group mb-3">
              {history.map((entry, index) => (
                <li
                  key={`${entry.playedAt}-${index}`}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    {entry.scenarioTitle}
                    <span className="text-secondary small ms-2">
                      {new Date(entry.playedAt).toLocaleString('ja-JP')}
                    </span>
                  </span>
                  <span>
                    <strong>{entry.overallScore}点</strong>
                    <span className={`badge ms-2 ${entry.passed ? 'text-bg-success' : 'text-bg-secondary'}`}>
                      {entry.passed ? '合格' : '不合格'}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            </>
          )}
          <button className="btn btn-outline-secondary" onClick={onBack}>
            トップへ戻る
          </button>
        </div>
      </div>
    </main>
  );
}
