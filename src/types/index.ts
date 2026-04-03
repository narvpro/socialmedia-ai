// Central type definitions

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'tiktok';

export interface PlatformConfig {
  id: Platform;
  name: string;
  maxChars: number;
  hashtagLimit: number;
  color: string;
  gradient: string;
  icon: string;
  bestTimes: string[];
  contentFormats: string[];
}

export interface GenerateRequest {
  topic: string;
  platforms: Platform[];
  tone: ContentTone;
  includeHashtags: boolean;
  includeEmoji: boolean;
  contentType: ContentType;
  targetAudience?: string;
  callToAction?: string;
}

export interface GeneratedPost {
  platform: Platform;
  content: string;
  hashtags: string[];
  characterCount: number;
  suggestions: string[];
  bestPostTime: string;
}

export interface GenerateResponse {
  posts: GeneratedPost[];
  topic: string;
  generatedAt: string;
}

export type ContentTone =
  | 'professional'
  | 'casual'
  | 'humorous'
  | 'inspirational'
  | 'educational'
  | 'promotional';

export type ContentType =
  | 'post'
  | 'story'
  | 'reel_script'
  | 'thread'
  | 'article'
  | 'carousel';

export interface ScheduledPost {
  id: string;
  platform: Platform;
  content: string;
  hashtags: string[];
  scheduledAt: string;
  status: 'scheduled' | 'published' | 'failed' | 'draft';
  imageUrl?: string;
  createdAt: string;
}

export interface AnalyticsData {
  platform: Platform;
  followers: number;
  followersGrowth: number;
  posts: number;
  avgEngagement: number;
  impressions: number;
  clicks: number;
  topPost?: string;
  weeklyData: WeeklyMetric[];
}

export interface WeeklyMetric {
  day: string;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
