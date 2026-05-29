const ALLOWED_SERVICE_PREFIXES: string[] = [
  'https://api.anthropic.com',
  'https://api.openai.com',
  'https://api.openrouter.ai',
  'https://generativelanguage.googleapis.com',
  'https://api.groq.com',
  'https://api.mistral.ai',
  'http://127.0.0.1:',
  'http://localhost:',
];

export type ServiceCheckResult =
  | { allowed: true; url: string }
  | { allowed: false; reason: string };

export function checkServiceAllowed(url: string): ServiceCheckResult {
  try {
    const parsed = new URL(url);
    const full = parsed.toString();
    const allowed = ALLOWED_SERVICE_PREFIXES.some((prefix) => full.startsWith(prefix));
    if (!allowed) {
      return { allowed: false, reason: `URL not in services allowlist: ${parsed.hostname}` };
    }
    return { allowed: true, url: full };
  } catch {
    return { allowed: false, reason: 'Invalid URL' };
  }
}
