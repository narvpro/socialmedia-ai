import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Platform, PlatformConfig } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PLATFORM_CONFIGS: Record<Platform, PlatformConfig> = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    maxChars: 2200,
    hashtagLimit: 30,
    color: '#E1306C',
    gradient: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
    icon: '📸',
    bestTimes: ['6:00 AM', '12:00 PM', '7:00 PM'],
    contentFormats: ['Photo Post', 'Carousel', 'Reel', 'Story'],
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    maxChars: 3000,
    hashtagLimit: 5,
    color: '#0A66C2',
    gradient: 'linear-gradient(135deg, #0A66C2 0%, #0077B5 100%)',
    icon: '💼',
    bestTimes: ['8:00 AM', '12:00 PM', '5:00 PM'],
    contentFormats: ['Post', 'Article', 'Carousel', 'Poll'],
  },
  twitter: {
    id: 'twitter',
    name: 'Twitter / X',
    maxChars: 280,
    hashtagLimit: 3,
    color: '#1DA1F2',
    gradient: 'linear-gradient(135deg, #1DA1F2 0%, #0d8bd9 100%)',
    icon: '🐦',
    bestTimes: ['8:00 AM', '1:00 PM', '9:00 PM'],
    contentFormats: ['Tweet', 'Thread', 'Poll', 'Space'],
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    maxChars: 2200,
    hashtagLimit: 20,
    color: '#EE1D52',
    gradient: 'linear-gradient(135deg, #010101 0%, #69C9D0 50%, #EE1D52 100%)',
    icon: '🎵',
    bestTimes: ['7:00 AM', '3:00 PM', '8:00 PM'],
    contentFormats: ['Short Video', 'Duet Script', 'Live Script', 'Story'],
  },
};

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function getCharacterColor(count: number, max: number): string {
  const pct = count / max;
  if (pct < 0.7) return 'text-green-500';
  if (pct < 0.9) return 'text-yellow-500';
  return 'text-red-500';
}
