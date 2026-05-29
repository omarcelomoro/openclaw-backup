import { describe, test, expect } from 'vitest';
import { checkServiceAllowed } from './services-allowlist';

describe('checkServiceAllowed', () => {
  test('allows Anthropic API', () => {
    expect(checkServiceAllowed('https://api.anthropic.com/v1/messages').allowed).toBe(true);
  });
  test('allows localhost', () => {
    expect(checkServiceAllowed('http://127.0.0.1:3001/api/health').allowed).toBe(true);
  });
  test('blocks unknown external service', () => {
    const r = checkServiceAllowed('https://evil.example.com/steal');
    expect(r.allowed).toBe(false);
  });
  test('blocks invalid URL', () => {
    expect(checkServiceAllowed('not-a-url').allowed).toBe(false);
  });
});
