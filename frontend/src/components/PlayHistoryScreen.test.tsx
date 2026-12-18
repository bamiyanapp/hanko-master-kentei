import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PlayHistoryScreen from './PlayHistoryScreen';
import type { PlayHistoryEntry } from '@/lib/playHistory';

const entry = (
  scenarioId: string,
  scenarioTitle: string,
  overallScore: number,
  passed: boolean,
  playedAt: string
): PlayHistoryEntry => ({ scenarioId, scenarioTitle, overallScore, passed, playedAt });

describe('PlayHistoryScreen (issue #206)', () => {
  it('自己ベストを点数の高い順に、履歴を新しい順に表示する', () => {
    render(
      <PlayHistoryScreen
        history={[
          entry('a', '案件A', 88, true, '2026-12-18T10:00:00Z'),
          entry('b', '案件B', 95, true, '2026-12-18T09:00:00Z'),
          entry('a', '案件A', 70, true, '2026-12-18T08:00:00Z'),
        ]}
        onBack={vi.fn()}
      />
    );
    expect(screen.getByRole('heading', { name: '自己ベスト' })).toBeInTheDocument();
    expect(screen.getByText('2回挑戦・合格2回')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ハイスコア（全案件）' })).toBeInTheDocument();
    expect(screen.getAllByText('95点')).toHaveLength(3); // 自己ベスト・ハイスコア・履歴
    expect(screen.getAllByText('88点')).toHaveLength(3); // 自己ベスト・ハイスコア・履歴
  });

  it('履歴が無い場合は案内を表示する', () => {
    render(<PlayHistoryScreen history={[]} onBack={vi.fn()} />);
    expect(screen.getByText(/まだ履歴がありません/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: '自己ベスト' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'ハイスコア（全案件）' })).not.toBeInTheDocument();
  });
});
