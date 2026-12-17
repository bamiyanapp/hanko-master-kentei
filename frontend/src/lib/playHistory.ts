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

function isEntry(value: unknown): value is PlayHistoryEntry {
  if (!value || typeof value !== 'object') return false;
  const e = value as Record<string, unknown>;
  return (
    typeof e.scenarioId === 'string' &&
    typeof e.scenarioTitle === 'string' &&
    typeof e.overallScore === 'number' &&
    typeof e.passed === 'boolean' &&
    typeof e.playedAt === 'string'
  );
}

export function getPlayHistory(): PlayHistoryEntry[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isEntry) : [];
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
