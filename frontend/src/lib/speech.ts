// 音声実況（issue #207）。外部サービスやAPIキーを使わず、ブラウザ標準の
// SpeechSynthesis（TTS）で判定コメントを読み上げる。対応していない環境
// （SSR・テスト・古いブラウザ）では何もしない。

const SPEECH_ENABLED_KEY = 'hanko_speech_enabled';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isSpeechEnabled(): boolean {
  try {
    return window.localStorage.getItem(SPEECH_ENABLED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSpeechEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SPEECH_ENABLED_KEY, String(enabled));
  } catch {
    // 保存できなくても、その場の読み上げには影響させない
  }
  if (!enabled) {
    stopSpeaking();
  }
}

// テキストを日本語で読み上げる。再生中の読み上げは止めてから開始する。
// 読み上げを開始できたらtrueを返す。
export function speak(text: string): boolean {
  if (!isSpeechSupported() || !text) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
