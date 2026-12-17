import { describe, it, expect, beforeEach } from 'vitest';
import { getPlayHistory, recordPlay, MAX_HISTORY_ENTRIES } from './playHistory';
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
});
