import OpenAI from 'openai';
import {
  GenerateRequest,
  GenerateResponse,
  GeneratedPost,
  Platform,
} from '@/types';
import { PLATFORM_CONFIGS } from '@/lib/utils';
import {
  buildSystemPrompt,
  buildGenerationPrompt,
  buildHashtagPrompt,
} from './prompts';

function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set.');
  return new OpenAI({ apiKey });
}

async function generateForPlatform(
  client: OpenAI,
  platform: Platform,
  req: GenerateRequest
): Promise<GeneratedPost> {
  const config = PLATFORM_CONFIGS[platform];

  const contentPrompt = buildGenerationPrompt(
    req.topic,
    platform,
    req.tone,
    req.contentType,
    req.includeHashtags,
    req.includeEmoji,
    req.targetAudience,
    req.callToAction
  );

  const [contentRes, hashtagRes] = await Promise.all([
    client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: buildSystemPrompt() },
        { role: 'user', content: contentPrompt },
      ],
      temperature: 0.8,
      max_tokens: 800,
    }),
    req.includeHashtags
      ? client.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'user', content: buildHashtagPrompt(req.topic, platform) },
          ],
          temperature: 0.5,
          max_tokens: 100,
        })
      : Promise.resolve(null),
  ]);

  const content = contentRes.choices[0]?.message?.content?.trim() ?? '';
  const hashtagRaw = hashtagRes?.choices[0]?.message?.content?.trim() ?? '';
  const hashtags = hashtagRaw
    .split(/\s+/)
    .filter((h) => h.startsWith('#'))
    .slice(0, config.hashtagLimit);

  const bestPostTime = config.bestTimes[Math.floor(Math.random() * config.bestTimes.length)];
  const suggestions = getPlatformSuggestions(platform, content);

  return {
    platform,
    content,
    hashtags,
    characterCount: content.length,
    suggestions,
    bestPostTime,
  };
}

function getPlatformSuggestions(platform: Platform, content: string): string[] {
  const base: Record<Platform, string[]> = {
    instagram: [
      'Pair with a high-quality photo or carousel for 3× more engagement',
      'Post to Stories 1 hour before to warm the audience',
      'Reply to every comment in the first 30 minutes',
    ],
    linkedin: [
      'Tag 1–2 relevant people to extend organic reach',
      'Add a document or carousel for higher dwell time',
      'Post on Tuesday–Thursday for best B2B visibility',
    ],
    twitter: [
      'Thread follow-ups boost reach significantly — consider adding 3–5 replies',
      'Pin to profile if this is a cornerstone message',
      'Engage with 5 related tweets before posting to prime the algorithm',
    ],
    tiktok: [
      'Hook must land in the first 2 seconds — use text overlay',
      'post between 7 PM–9 PM for peak FYP distribution',
      'Duet or stitch a trending video in your niche for extra reach',
    ],
  };
  return base[platform];
}

export async function generatePosts(req: GenerateRequest): Promise<GenerateResponse> {
  const client = getClient();

  const posts = await Promise.all(
    req.platforms.map((platform) => generateForPlatform(client, platform, req))
  );

  return {
    posts,
    topic: req.topic,
    generatedAt: new Date().toISOString(),
  };
}

export async function improvePost(
  content: string,
  platform: Platform
): Promise<string> {
  const client = getClient();
  const { buildImprovementPrompt } = await import('./prompts');

  const res = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: buildSystemPrompt() },
      { role: 'user', content: buildImprovementPrompt(content, platform) },
    ],
    temperature: 0.7,
    max_tokens: 800,
  });

  return res.choices[0]?.message?.content?.trim() ?? content;
}
