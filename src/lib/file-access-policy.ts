import path from "path";

export type FileAccessDecision =
  | { allowed: true; fullPath: string; relativePath: string }
  | { allowed: false; status: 400 | 403; reason: string };

const BLOCKED_DIRS = new Set([".git", "node_modules", ".ssh", ".gnupg", "credentials"]);
const BLOCKED_EXTENSIONS = new Set([".pem", ".key", ".p12", ".sqlite", ".db"]);
const BLOCKED_NAME_PATTERNS = [/^\.env(\..*)?$/i, /secret/i, /token/i, /credential/i, /password/i];

function isInsideBase(basePath: string, fullPath: string): boolean {
  const relative = path.relative(basePath, fullPath);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

export function decideFileAccess(basePath: string, requestedPath: string): FileAccessDecision {
  const normalized = path.normalize(requestedPath || ".");

  if (path.isAbsolute(normalized) || normalized.startsWith("..")) {
    return { allowed: false, status: 400, reason: "Path outside workspace is not allowed" };
  }

  const parts = normalized.split(path.sep).filter(Boolean);
  const blockedDir = parts.find((part) => BLOCKED_DIRS.has(part));
  if (blockedDir) {
    return { allowed: false, status: 403, reason: `Blocked sensitive directory: ${blockedDir}` };
  }

  const fileName = parts[parts.length - 1] || "";
  const extension = path.extname(fileName).toLowerCase();
  const blockedFile =
    BLOCKED_EXTENSIONS.has(extension) ||
    BLOCKED_NAME_PATTERNS.some((pattern) => pattern.test(fileName));

  if (blockedFile) {
    return { allowed: false, status: 403, reason: "Blocked sensitive file" };
  }

  const fullPath = path.join(basePath, normalized);
  if (!isInsideBase(basePath, fullPath)) {
    return { allowed: false, status: 400, reason: "Resolved path outside workspace is not allowed" };
  }

  return { allowed: true, fullPath, relativePath: normalized };
}
