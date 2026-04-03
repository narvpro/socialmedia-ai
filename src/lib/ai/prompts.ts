import { Platform, ContentTone, ContentType } from '@/types';

const TONE_DESCRIPTIONS: Record<ContentTone, string> = {
  professional: 'formal, authoritative, and expert-level',
  casual: 'friendly, conversational, and approachable',
  humorous: 'witty, playful, and entertaining',
  inspirational: 'motivating, uplifting, and empowering',
  educational: 'informative, clear, and value-driven',
  promotional: 'persuasive, benefit-focused, and action-oriented',
};

const PLATFORM_INSTRUCTIONS: Record<Platform, string> = {
  instagram: `
- Write visually evocative copy that complements imagery
- Use line breaks for readability (blank lines between paragraphs)
- Front-load the hook in the first line (visible before "more")
- Included hashtags should go at the END of the post, separated by a line break
- Limit to 2200 characters
- Ideal caption length: 150–300 words for engagement posts`,

  linkedin: `
- Start with a bold, thought-provoking first line (no "I" as the first word)
- Use short paragraphs (1–2 sentences) with line breaks
- Share professional insights, lessons, or data
- End with a question or call to action to drive comments
- Keep hashtags minimal (3–5), lowercase, placed at the end
- Ideal length: 150–300 words (sweet spot for LinkedIn algorithm)`,

  twitter: `
- STRICTLY under 280 characters (including spaces and hashtags)
- Lead with the most compelling idea — no warm-up
- Use plain language, punchy phrasing
- 1–2 hashtags MAX, placed naturally or at the end
- If writing a thread: label each tweet "[1/N]" format
- Every character counts — be ruthlessly concise`,

  tiktok: `
- Write a VIDEO SCRIPT or CAPTION for a short-form video
- Open with a pattern-interrupt hook in the first 2 seconds
- Use conversational, Gen-Z friendly language
- Include on-screen text suggestions in [brackets]
- Caption: short and punchy (under 150 chars ideal)
- Hashtags: mix trending + niche tags`,
};

export function buildSystemPrompt(): string {
  return `You are SocialAI — an expert social media strategist and copywriter with 10+ years of experience growing brands across Instagram, LinkedIn, Twitter/X, and TikTok. You understand platform algorithms, audience psychology, and what drives virality and engagement. You write copy that converts browsers into followers and followers into customers.`;
}

export function buildGenerationPrompt(
  topic: string,
  platform: Platform,
  tone: ContentTone,
  contentType: ContentType,
  includeHashtags: boolean,
  includeEmoji: boolean,
  targetAudience?: string,
  callToAction?: string
): string {
  const toneDesc = TONE_DESCRIPTIONS[tone];
  const platformInstructions = PLATFORM_INSTRUCTIONS[platform];
  const audienceClause = targetAudience ? `\nTarget Audience: ${targetAudience}` : '';
  const ctaClause = callToAction ? `\nCall to Action: ${callToAction}` : '';
  const emojiInstruction = includeEmoji
    ? 'Use relevant emojis strategically to enhance readability and visual appeal.'
    : 'Do NOT include any emojis.';
  const hashtagInstruction = includeHashtags
    ? 'Include optimized, platform-relevant hashtags at the end of the post.'
    : 'Do NOT include any hashtags.';

  return `Create a high-performing ${contentType} for ${platform.toUpperCase()} about the following topic:

TOPIC: ${topic}${audienceClause}${ctaClause}

TONE: ${toneDesc}

PLATFORM RULES:
${platformInstructions}

ADDITIONAL RULES:
- ${emojiInstruction}
- ${hashtagInstruction}
- Make this feel authentic and human, not AI-generated
- Optimize for maximum engagement and reach on ${platform}

Return ONLY the final post content, ready to publish. Do not include any meta-commentary, labels, or explanations.`;
}

export function buildHashtagPrompt(topic: string, platform: Platform): string {
  const limits: Record<Platform, number> = {
    instagram: 15,
    linkedin: 5,
    twitter: 2,
    tiktok: 10,
  };
  return `Generate the best ${limits[platform]} hashtags for a ${platform} post about: "${topic}".
Return ONLY the hashtags, space-separated, lowercase, including the # symbol. No explanations.`;
}

export function buildImprovementPrompt(content: string, platform: Platform): string {
  return `Improve the following ${platform} post for better engagement, reach, and authenticity.
Keep the core message but make it more compelling, on-brand for ${platform}, and optimized for the algorithm.

ORIGINAL POST:
${content}

Return ONLY the improved post content. No explanations or labels.`;
}
