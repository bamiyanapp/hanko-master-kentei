import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  isSpeechSupported,
  isSpeechEnabled,
  setSpeechEnabled,
  speak,
  stopSpeaking,
} from './speech';

const speakMock = vi.fn();
const cancelMock = vi.fn();

class FakeUtterance {
  lang = '';
  constructor(public text: string) {}
}

beforeEach(() => {
  speakMock.mockClear();
  cancelMock.mockClear();
  window.localStorage.clear();
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { speak: speakMock, cancel: cancelMock },
  });
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
});

afterEach(() => {
  vi.unstubAllGlobals();
  // @ts-expect-error テスト用に差し込んだモックを取り除く
  delete window.speechSynthesis;
});

describe('speech (issue #207)', () => {
  it('speaks Japanese text, cancelling any current utterance first', () => {
    expect(isSpeechSupported()).toBe(true);
    expect(speak('承認されました。')).toBe(true);
    expect(cancelMock).toHaveBeenCalledTimes(1);
    const utterance = speakMock.mock.calls[0][0] as FakeUtterance;
    expect(utterance.text).toBe('承認されました。');
    expect(utterance.lang).toBe('ja-JP');
  });

  it('does nothing for empty text or when unsupported', () => {
    expect(speak('')).toBe(false);
    // @ts-expect-error テスト用にモックを取り除く
    delete window.speechSynthesis;
    expect(isSpeechSupported()).toBe(false);
    expect(speak('承認されました。')).toBe(false);
    expect(() => stopSpeaking()).not.toThrow();
  });

  it('persists the enabled preference and stops speaking when disabled', () => {
    expect(isSpeechEnabled()).toBe(false);
    setSpeechEnabled(true);
    expect(isSpeechEnabled()).toBe(true);
    setSpeechEnabled(false);
    expect(isSpeechEnabled()).toBe(false);
    expect(cancelMock).toHaveBeenCalled();
  });

  it('localStorageが使えない環境では無効扱いにし、保存失敗でも例外を投げない', () => {
    // プライベートモード等でlocalStorageアクセス自体が例外になる環境を想定する。
    const getItem = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('storage unavailable');
      });
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('storage unavailable');
      });
    try {
      expect(isSpeechEnabled()).toBe(false);
      expect(() => setSpeechEnabled(true)).not.toThrow();
      // 無効化時は保存に失敗しても再生中の読み上げは止める。
      cancelMock.mockClear();
      expect(() => setSpeechEnabled(false)).not.toThrow();
      expect(cancelMock).toHaveBeenCalledTimes(1);
    } finally {
      getItem.mockRestore();
      setItem.mockRestore();
    }
  });
});
