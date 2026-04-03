'use client';

import { useState } from 'react';
import {
  Sparkles, Copy, Check, RefreshCw, Clock, Lightbulb,
  ChevronDown, ChevronUp, Wand2
} from 'lucide-react';
import { GeneratedPost, Platform } from '@/types';
import { PLATFORM_CONFIGS, cn, getCharacterColor } from '@/lib/utils';
import InstagramPreview from './platforms/InstagramPreview';
import LinkedInPreview  from './platforms/LinkedInPreview';
import TwitterPreview   from './platforms/TwitterPreview';
import TikTokPreview    from './platforms/TikTokPreview';

interface Props {
  post: GeneratedPost;
  onRegenerate?: (platform: Platform) => void;
  isRegenerating?: boolean;
}

const PREVIEW_COMPONENTS: Record<Platform, React.ComponentType<{ content: string; hashtags?: string[] }>> = {
  instagram: InstagramPreview,
  linkedin:  LinkedInPreview,
  twitter:   TwitterPreview,
  tiktok:    TikTokPreview,
};

export default function PostCard({ post, onRegenerate, isRegenerating }: Props) {
  const [copied, setCopied]     = useState(false);
  const [editing, setEditing]   = useState(false);
  const [content, setContent]   = useState(post.content);
  const [showPreview, setShowPreview] = useState(false);
  const [showTips, setShowTips] = useState(false);

  const config   = PLATFORM_CONFIGS[post.platform];
  const charColor = getCharacterColor(content.length, config.maxChars);
  const PreviewComponent = PREVIEW_COMPONENTS[post.platform];

  async function copyToClipboard() {
    const fullText = post.hashtags.length > 0
      ? `${content}\n\n${post.hashtags.join(' ')}`
      : content;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const platformColors: Record<Platform, string> = {
    instagram: 'border-pink-500/40 bg-pink-500/5',
    linkedin:  'border-blue-500/40 bg-blue-500/5',
    twitter:   'border-sky-500/40 bg-sky-500/5',
    tiktok:    'border-rose-500/40 bg-rose-500/5',
  };

  const badgeColors: Record<Platform, string> = {
    instagram: 'bg-pink-500/20 text-pink-300',
    linkedin:  'bg-blue-500/20 text-blue-300',
    twitter:   'bg-sky-500/20 text-sky-300',
    tiktok:    'bg-rose-500/20 text-rose-300',
  };

  return (
    <div className={cn('rounded-2xl border p-5 space-y-4 transition-all duration-200', platformColors[post.platform])}>
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{config.icon}</span>
          <div>
            <span className={cn('badge text-xs', badgeColors[post.platform])}>
              {config.name}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">Best: {post.bestPostTime}</span>
          </div>
          <button
            onClick={() => onRegenerate?.(post.platform)}
            disabled={isRegenerating}
            className="btn-secondary p-2 !px-2"
            title="Regenerate"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', isRegenerating && 'animate-spin')} />
          </button>
          <button onClick={copyToClipboard} className="btn-secondary p-2 !px-2" title="Copy">
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Content editor */}
      <div className="relative">
        {editing ? (
          <textarea
            className="input min-h-[140px] resize-none text-sm leading-relaxed"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={() => setEditing(false)}
            autoFocus
          />
        ) : (
          <div
            className="bg-slate-900/60 rounded-xl p-4 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap cursor-text min-h-[80px] hover:bg-slate-800/60 transition-colors"
            onClick={() => setEditing(true)}
          >
            {content}
          </div>
        )}
        <div className={cn('text-right text-xs mt-1', charColor)}>
          {content.length} / {config.maxChars}
        </div>
      </div>

      {/* Hashtags */}
      {post.hashtags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {post.hashtags.map((tag) => (
            <span
              key={tag}
              className={cn('badge text-xs cursor-pointer hover:opacity-80', badgeColors[post.platform])}
              onClick={() => navigator.clipboard.writeText(tag)}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Tips toggle */}
      <div>
        <button
          onClick={() => setShowTips(!showTips)}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <Lightbulb className="w-3.5 h-3.5 text-yellow-400" />
          Pro tips
          {showTips ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
        {showTips && (
          <ul className="mt-2 space-y-1.5">
            {post.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                <Wand2 className="w-3 h-3 text-brand-400 mt-0.5 flex-shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Preview toggle */}
      <button
        onClick={() => setShowPreview(!showPreview)}
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
      >
        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
        {showPreview ? 'Hide preview' : 'Show live preview'}
        {showPreview ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>

      {showPreview && (
        <div className="flex justify-center pt-2">
          <PreviewComponent content={content} hashtags={post.hashtags} />
        </div>
      )}
    </div>
  );
}
