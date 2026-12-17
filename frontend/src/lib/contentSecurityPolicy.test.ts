import { describe, it, expect } from 'vitest';
import { CONTENT_SECURITY_POLICY } from './contentSecurityPolicy';

describe('CONTENT_SECURITY_POLICY (#490)', () => {
  it('既定はselfのみで、外部送信先を開けていない', () => {
    expect(CONTENT_SECURITY_POLICY).toContain("default-src 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("connect-src 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("object-src 'none'");
    expect(CONTENT_SECURITY_POLICY).toContain("base-uri 'self'");
    expect(CONTENT_SECURITY_POLICY).toContain("form-action 'self'");
  });

  it('フォント同梱済みのためGoogle Fonts CDNを許可しない', () => {
    expect(CONTENT_SECURITY_POLICY).not.toContain('fonts.googleapis.com');
    expect(CONTENT_SECURITY_POLICY).not.toContain('fonts.gstatic.com');
  });

  it('meta方式で無効なframe-ancestors・report-uriを含めない', () => {
    expect(CONTENT_SECURITY_POLICY).not.toContain('frame-ancestors');
    expect(CONTENT_SECURITY_POLICY).not.toContain('report-uri');
  });
});
