import { NextResponse } from 'next/server';

// Stub analytics endpoint — swap for real platform API calls (Meta, LinkedIn, Twitter) in production
export async function GET() {
  return NextResponse.json({
    message: 'Analytics endpoint — connect platform OAuth tokens to fetch live data',
    platforms: ['instagram', 'linkedin', 'twitter', 'tiktok'],
    docsUrl: '/docs/analytics',
  });
}
