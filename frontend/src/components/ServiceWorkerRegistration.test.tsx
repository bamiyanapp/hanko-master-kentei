import { render } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ServiceWorkerRegistration from './ServiceWorkerRegistration';

// Service Worker登録と更新チェック（issue #490）。iOS PWAで
// フォアグラウンド復帰時に更新を検知する挙動を固定する。
describe('ServiceWorkerRegistration (issue #490)', () => {
  const update = vi.fn().mockResolvedValue(undefined);
  const register = vi.fn().mockResolvedValue({ update });

  beforeEach(() => {
    vi.useFakeTimers();
    update.mockClear();
    register.mockClear();
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { register },
      configurable: true,
    });
    Object.defineProperty(document, 'visibilityState', {
      value: 'visible',
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    // @ts-expect-error テスト用に差し込んだプロパティを戻す
    delete navigator.serviceWorker;
  });

  it('basePath配下のsw.jsを登録する', async () => {
    render(<ServiceWorkerRegistration />);
    expect(register).toHaveBeenCalledWith(expect.stringMatching(/\/sw\.js$/));
    await vi.waitFor(() => expect(register).toHaveBeenCalledTimes(1));
  });

  it('表示中にvisibilitychangeと5分間隔で更新チェックする', async () => {
    render(<ServiceWorkerRegistration />);
    await Promise.resolve();
    await Promise.resolve();

    document.dispatchEvent(new Event('visibilitychange'));
    expect(update).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(5 * 60 * 1000);
    expect(update).toHaveBeenCalledTimes(2);
  });

  it('非表示中は更新チェックせず、アンマウントで監視を止める', async () => {
    const { unmount } = render(<ServiceWorkerRegistration />);
    await Promise.resolve();
    await Promise.resolve();

    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    await vi.advanceTimersByTimeAsync(5 * 60 * 1000);
    expect(update).not.toHaveBeenCalled();

    unmount();
    Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    await vi.advanceTimersByTimeAsync(5 * 60 * 1000);
    expect(update).not.toHaveBeenCalled();
  });

  it('登録失敗でも例外を投げない', async () => {
    register.mockRejectedValueOnce(new Error('denied'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<ServiceWorkerRegistration />);
    await Promise.resolve();
    await Promise.resolve();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
