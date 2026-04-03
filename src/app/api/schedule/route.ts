import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// In production, replace with a real database (Postgres, Supabase, etc.)
const MOCK_POSTS: { id: string; platform: string; content: string; scheduledAt: string; status: string }[] = [];

export async function GET() {
  return NextResponse.json({ posts: MOCK_POSTS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.platform || !body.content || !body.scheduledAt) {
      return NextResponse.json({ error: 'platform, content, and scheduledAt are required' }, { status: 400 });
    }

    const post = {
      id: crypto.randomUUID(),
      platform: body.platform,
      content: String(body.content).slice(0, 5000),
      hashtags: Array.isArray(body.hashtags) ? body.hashtags.slice(0, 30) : [],
      scheduledAt: body.scheduledAt,
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    };

    MOCK_POSTS.push(post);
    return NextResponse.json(post, { status: 201 });
  } catch (err: unknown) {
    console.error('[/api/schedule POST]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id is required' }, { status: 400 });

  const idx = MOCK_POSTS.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  MOCK_POSTS.splice(idx, 1);
  return NextResponse.json({ success: true });
}
