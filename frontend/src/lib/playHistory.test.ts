import { describe, it, expect, beforeEach } from 'vitest';
import { getPlayHistory, recordPlay, bestScoresByScenario, topPlays, playHistorySummary, clearPlayHistory, MAX_HISTORY_ENTRIES, type PlayHistoryEntry } from './playHistory';
import type { JudgementResult } from './judgement';

const result = (passed: boolean, overallScore: number): JudgementResult => ({
  overallScore,
  metricScores: { 格式: 0, 礼節: 0, 誠意: 0, 精密性: 0 },
  passed,
  comment: '',
});

describe('playHistory (issue #206)', () => {
  beforeEach(() => window.localStorage.clear());

  it('合格・不合格とも新しい順に記録する', () => {
    recordPlay({ id: 'a', title: '案件A' }, result(true, 90), new Date('2026-12-17T10:00:00Z'));
    recordPlay({ id: 'b', title: '案件B' }, result(false, 40), new Date('2026-12-17T11:00:00Z'));
    const history = getPlayHistory();
    expect(history.map((e) => e.scenarioId)).toEqual(['b', 'a']);
    expect(history[0]).toMatchObject({ passed: false, overallScore: 40 });
  });

  it(`上限${MAX_HISTORY_ENTRIES}件を超えた古い履歴は落とす`, () => {
    for (let i = 0; i < MAX_HISTORY_ENTRIES + 5; i++) {
      recordPlay({ id: `s${i}`, title: `案件${i}` }, result(true, 50));
    }
    const history = getPlayHistory();
    expect(history).toHaveLength(MAX_HISTORY_ENTRIES);
    expect(history[0].scenarioId).toBe(`s${MAX_HISTORY_ENTRIES + 4}`);
  });

  it('破損した保存データは空として扱う', () => {
    window.localStorage.setItem('hanko-master-kentei:play-history', '{broken');
    expect(getPlayHistory()).toEqual([]);
    window.localStorage.setItem('hanko-master-kentei:play-history', JSON.stringify([{ nope: 1 }]));
    expect(getPlayHistory()).toEqual([]);
  });

  it('型は合っていても値が不正な履歴は読み飛ばす', () => {
    const valid = {
      scenarioId: 'a', scenarioTitle: '案件A', overallScore: 80,
      passed: true, playedAt: '2026-12-18T00:00:00Z',
    };
    window.localStorage.setItem('hanko-master-kentei:play-history', JSON.stringify([
      valid,
      { ...valid, scenarioId: '' },
      { ...valid, overallScore: null },
      { ...valid, playedAt: 'not-a-date' },
    ]));
    expect(getPlayHistory()).toEqual([valid]);
  });

  it('bestScoresByScenarioは案件ごとの最高点・挑戦回数・合格回数を返す', () => {
    const entry = (
      scenarioId: string,
      scenarioTitle: string,
      overallScore: number,
      passed: boolean
    ): PlayHistoryEntry => ({
      scenarioId,
      scenarioTitle,
      overallScore,
      passed,
      playedAt: '2026-12-18T00:00:00Z',
    });
    const best = bestScoresByScenario([
      entry('a', '案件A', 70, true),
      entry('b', '案件B', 95, true),
      entry('a', '案件A', 88, true),
      entry('a', '案件A', 40, false),
    ]);
    expect(best).toEqual([
      { scenarioId: 'b', scenarioTitle: '案件B', bestScore: 95, playCount: 1, passCount: 1 },
      { scenarioId: 'a', scenarioTitle: '案件A', bestScore: 88, playCount: 3, passCount: 2 },
    ]);
    expect(bestScoresByScenario([])).toEqual([]);
  });
  it('topPlaysは全案件の上位を点数順・同点は新しい順に返し、元の並びを変えない', () => {
    const entry = (scenarioId: string, overallScore: number, playedAt: string): PlayHistoryEntry => ({
      scenarioId,
      scenarioTitle: `案件${scenarioId}`,
      overallScore,
      passed: overallScore >= 60,
      playedAt,
    });
    const history = [
      entry('a', 88, '2026-12-18T08:00:00Z'),
      entry('b', 95, '2026-12-18T09:00:00Z'),
      entry('a', 88, '2026-12-18T10:00:00Z'),
      entry('c', 40, '2026-12-18T11:00:00Z'),
    ];
    expect(topPlays(history, 3).map((e) => e.playedAt)).toEqual([
      '2026-12-18T09:00:00Z',
      '2026-12-18T10:00:00Z',
      '2026-12-18T08:00:00Z',
    ]);
    expect(history[0].playedAt).toBe('2026-12-18T08:00:00Z');
    expect(topPlays([], 10)).toEqual([]);
    expect(topPlays(history, 0)).toEqual([]);
  });
  it('playHistorySummaryは総挑戦・合格率・平均点・最高点・案件数を返す', () => {
    const entry = (scenarioId: string, overallScore: number, passed: boolean): PlayHistoryEntry => ({
      scenarioId,
      scenarioTitle: `案件${scenarioId}`,
      overallScore,
      passed,
      playedAt: '2026-12-18T10:00:00Z',
    });
    expect(playHistorySummary([entry('a', 90, true), entry('b', 40, false), entry('a', 80, true)])).toEqual({
      totalPlays: 3,
      passCount: 2,
      passRate: 67,
      averageScore: 70,
      bestScore: 90,
      scenarioCount: 2,
    });
    expect(playHistorySummary([])).toEqual({
      totalPlays: 0,
      passCount: 0,
      passRate: 0,
      averageScore: 0,
      bestScore: 0,
      scenarioCount: 0,
    });
  });

  it('範囲外スコア・空白だけの名前の履歴は読み飛ばし、上限を超えた分は落とす', () => {
    const valid = {
      scenarioId: 'a', scenarioTitle: '案件A', overallScore: 80,
      passed: true, playedAt: '2026-12-18T00:00:00Z',
    };
    const many = Array.from({ length: MAX_HISTORY_ENTRIES + 3 }, (_, i) => ({
      ...valid, scenarioId: `s${i}`,
    }));
    window.localStorage.setItem('hanko-master-kentei:play-history', JSON.stringify([
      { ...valid, overallScore: 101 },
      { ...valid, overallScore: -1 },
      { ...valid, scenarioTitle: '   ' },
      ...many,
    ]));
    const history = getPlayHistory();
    expect(history).toHaveLength(MAX_HISTORY_ENTRIES);
    expect(history[0].scenarioId).toBe('s0');
  });

  it('clearPlayHistoryで保存済みの履歴が消える', () => {
    recordPlay({ id: 'a', title: '案件A' }, result(true, 90), new Date('2026-12-18T10:00:00Z'));
    expect(getPlayHistory()).toHaveLength(1);
    clearPlayHistory();
    expect(getPlayHistory()).toEqual([]);
  });
});
