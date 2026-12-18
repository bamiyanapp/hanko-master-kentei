import { describe, it, expect } from 'vitest';
import { judgeHanko, getStage, updateProgress } from './handler.js';

// issue #206: バックエンドAPIは未実装のため、200で成功したように
// 見せたり、入力（ヘッダー等）を反射したりしないこと。
describe('Backend Handler Tests', () => {
  it.each([
    ['judgeHanko', judgeHanko],
    ['getStage', getStage],
    ['updateProgress', updateProgress],
  ])('%s returns 501 without echoing the input', async (name, handler) => {
    const event = { headers: { authorization: 'secret-value' }, body: '{"score":100}' };
    const response = await handler(event);
    expect(response.statusCode).toBe(501);
    expect(response.headers['Content-Type']).toBe('application/json');
    const body = JSON.parse(response.body);
    expect(body.error).toBe('not_implemented');
    expect(body.message).toContain(name);
    expect(response.body).not.toContain('secret-value');
    expect(body.input).toBeUndefined();
  });
});
