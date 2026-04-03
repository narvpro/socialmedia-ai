import { NextRequest, NextResponse } from 'next/server';
import { generatePosts } from '@/lib/ai/openai';
import { GenerateRequest } from '@/types';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();

    // Input validation
    if (!body.topic || typeof body.topic !== 'string') {
      return NextResponse.json({ error: 'topic is required' }, { status: 400 });
    }
    const topic = body.topic.trim().slice(0, 2000); // sanitize length

    if (!Array.isArray(body.platforms) || body.platforms.length === 0) {
      return NextResponse.json({ error: 'At least one platform is required' }, { status: 400 });
    }

    const VALID_PLATFORMS = ['instagram', 'linkedin', 'twitter', 'tiktok'];
    for (const p of body.platforms) {
      if (!VALID_PLATFORMS.includes(p)) {
        return NextResponse.json({ error: `Invalid platform: ${p}` }, { status: 400 });
      }
    }

    const VALID_TONES = ['professional', 'casual', 'humorous', 'inspirational', 'educational', 'promotional'];
    if (!VALID_TONES.includes(body.tone)) {
      return NextResponse.json({ error: 'Invalid tone' }, { status: 400 });
    }

    // Enforce platform limit to prevent abuse
    const platforms = body.platforms.slice(0, 4);

    const result = await generatePosts({ ...body, topic, platforms });
    return NextResponse.json(result);
  } catch (err: unknown) {
    console.error('[/api/generate]', err);
    const message = err instanceof Error ? err.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
