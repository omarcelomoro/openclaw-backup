import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { decideFileAccess } from '@/lib/file-access-policy';

const OPENCLAW_DIR = process.env.OPENCLAW_DIR || '/root/.openclaw';

const WORKSPACE_MAP: Record<string, string> = {
  workspace: path.join(OPENCLAW_DIR, 'workspace'),
  'mission-control': path.join(OPENCLAW_DIR, 'workspace', 'mission-control'),
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { workspace, path: dirPath, name } = body;

    if (!dirPath && !name) {
      return NextResponse.json({ error: 'Missing path or name' }, { status: 400 });
    }

    const base = WORKSPACE_MAP[workspace || 'workspace'];
    if (!base) {
      return NextResponse.json({ error: 'Unknown workspace' }, { status: 400 });
    }

    const relativePath = name ? path.join(dirPath || '', name) : dirPath;
    const decision = decideFileAccess(base, relativePath);
    if (!decision.allowed) {
      return NextResponse.json({ error: decision.reason }, { status: decision.status });
    }

    const targetPath = decision.fullPath;
    await fs.mkdir(targetPath, { recursive: true });

    return NextResponse.json({ success: true, path: path.relative(base, targetPath) });
  } catch (error) {
    console.error('[mkdir] Error:', error);
    return NextResponse.json({ error: 'Failed to create directory' }, { status: 500 });
  }
}
