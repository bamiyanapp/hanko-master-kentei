import type { JudgementResult } from './judgement';

// issue #206 のうち、バックエンド・ログインを伴わないプレイ履歴の記録。
// オンラインランキング（他者との比較）は認証・DB設計の判断が前提のため
// 本モジュールでは扱わず、端末内（localStorage）の履歴のみを保持する。

const STORAGE_KEY = 'hanko-master-kentei:play-history';
export const MAX_HISTORY_ENTRIES = 50;

export type PlayHistoryEntry = {
  scenarioId: string;
  scenarioTitle: string;
  overallScore: number;
  passed: boolean;
  playedAt: string; // ISO 8601
};

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

function isEntry(value: unknown): value is PlayHistoryEntry {
  if (!value || typeof value !== 'object') return false;
  const e = value as Record<string, unknown>;
  return (
    isNonEmptyString(e.scenarioId) &&
    isNonEmptyString(e.scenarioTitle) &&
    typeof e.overallScore === 'number' &&
    // 総合スコアは0〜100（judgement.ts）。範囲外の保存値は集計を歪めるため読み飛ばす
    e.overallScore >= 0 &&
    e.overallScore <= 100 &&
    typeof e.passed === 'boolean' &&
    isNonEmptyString(e.playedAt) &&
    !Number.isNaN(Date.parse(e.playedAt))
  );
}

export function getPlayHistory(): PlayHistoryEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isEntry).slice(0, MAX_HISTORY_ENTRIES) : [];
  } catch {
    return [];
  }
}

export function recordPlay(
  scenario: { id: string; title: string },
  result: JudgementResult,
  now: Date = new Date()
): PlayHistoryEntry[] {
  const entry: PlayHistoryEntry = {
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    overallScore: result.overallScore,
    passed: result.passed,
    playedAt: now.toISOString(),
  };
  const history = [entry, ...getPlayHistory()].slice(0, MAX_HISTORY_ENTRIES);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // 保存できなくてもゲームは継続できるため黙って諦める（rank.tsと同じ方針）
    }
  }
  return history;
}

// 案件ごとの自己ベスト（issue #206のランキングのうち、端末内で完結する分）。
// オンラインランキング（他者との比較）は認証・DB設計の判断が前提のため扱わない。
export type ScenarioBestScore = {
  scenarioId: string;
  scenarioTitle: string;
  bestScore: number;
  playCount: number;
  passCount: number;
};

export function bestScoresByScenario(history: PlayHistoryEntry[]): ScenarioBestScore[] {
  const byScenario = new Map<string, ScenarioBestScore>();
  for (const entry of history) {
    const current = byScenario.get(entry.scenarioId);
    if (!current) {
      byScenario.set(entry.scenarioId, {
        scenarioId: entry.scenarioId,
        scenarioTitle: entry.scenarioTitle,
        bestScore: entry.overallScore,
        playCount: 1,
        passCount: entry.passed ? 1 : 0,
      });
    } else {
      current.bestScore = Math.max(current.bestScore, entry.overallScore);
      current.playCount += 1;
      if (entry.passed) current.passCount += 1;
    }
  }
  return [...byScenario.values()].sort(
    (a, b) => b.bestScore - a.bestScore || a.scenarioTitle.localeCompare(b.scenarioTitle, 'ja')
  );
}

// 全案件を通したハイスコア上位（issue #206のランキングのうち、端末内で
// 完結する分）。同点の場合は新しい記録を上位にする。元の履歴の並びは
// 変えない。
export const TOP_PLAYS_LIMIT = 10;

export function topPlays(
  history: PlayHistoryEntry[],
  limit: number = TOP_PLAYS_LIMIT
): PlayHistoryEntry[] {
  return [...history]
    .sort(
      (a, b) =>
        b.overallScore - a.overallScore ||
        Date.parse(b.playedAt) - Date.parse(a.playedAt)
    )
    .slice(0, Math.max(0, limit));
}

// 全履歴の集計（issue #206のプレイ履歴のうち、端末内で完結する分）。
// 合格率は百分率の整数、平均点は小数第1位まで。履歴が無い場合は全て0。
export type PlayHistorySummary = {
  totalPlays: number;
  passCount: number;
  passRate: number;
  averageScore: number;
  bestScore: number;
  scenarioCount: number;
};

export function playHistorySummary(history: PlayHistoryEntry[]): PlayHistorySummary {
  if (history.length === 0) {
    return { totalPlays: 0, passCount: 0, passRate: 0, averageScore: 0, bestScore: 0, scenarioCount: 0 };
  }
  const passCount = history.filter((entry) => entry.passed).length;
  const totalScore = history.reduce((sum, entry) => sum + entry.overallScore, 0);
  return {
    totalPlays: history.length,
    passCount,
    passRate: Math.round((passCount / history.length) * 100),
    averageScore: Math.round((totalScore / history.length) * 10) / 10,
    bestScore: Math.max(...history.map((entry) => entry.overallScore)),
    scenarioCount: new Set(history.map((entry) => entry.scenarioId)).size,
  };
}

// 端末内のプレイ履歴をすべて消す（issue #206）。保存できなくても
// ゲームは継続できるため、失敗は黙って諦める（recordPlayと同じ方針）。
export function clearPlayHistory(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 消せなくてもゲームは継続できる
  }
}
