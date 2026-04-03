'use client';

import { useState } from 'react';
import { Sparkles, Loader2, ChevronDown } from 'lucide-react';
import {
  Platform, ContentTone, ContentType, GenerateRequest, GenerateResponse
} from '@/types';
import { PLATFORM_CONFIGS, cn } from '@/lib/utils';
import PostCard from './PostCard';

const TONES: { value: ContentTone; label: string; emoji: string }[] = [
  { value: 'professional',   label: 'Professional',   emoji: '👔' },
  { value: 'casual',         label: 'Casual',         emoji: '😊' },
  { value: 'humorous',       label: 'Humorous',       emoji: '😄' },
  { value: 'inspirational',  label: 'Inspirational',  emoji: '✨' },
  { value: 'educational',    label: 'Educational',    emoji: '🎓' },
  { value: 'promotional',    label: 'Promotional',    emoji: '🚀' },
];

const CONTENT_TYPES: { value: ContentType; label: string }[] = [
  { value: 'post',         label: 'Regular Post' },
  { value: 'story',        label: 'Story' },
  { value: 'reel_script',  label: 'Reel / Video Script' },
  { value: 'thread',       label: 'Thread' },
  { value: 'article',      label: 'Article / Long-form' },
  { value: 'carousel',     label: 'Carousel' },
];

const ALL_PLATFORMS: Platform[] = ['instagram', 'linkedin', 'twitter', 'tiktok'];

export default function ContentGenerator() {
  const [topic,          setTopic]         = useState('');
  const [platforms,      setPlatforms]     = useState<Platform[]>(['instagram', 'linkedin']);
  const [tone,           setTone]          = useState<ContentTone>('professional');
  const [contentType,    setContentType]   = useState<ContentType>('post');
  const [includeHashtags, setHashtags]     = useState(true);
  const [includeEmoji,   setEmoji]         = useState(true);
  const [audience,       setAudience]      = useState('');
  const [cta,            setCta]           = useState('');
  const [showAdvanced,   setAdvanced]      = useState(false);

  const [loading,        setLoading]       = useState(false);
  const [response,       setResponse]      = useState<GenerateResponse | null>(null);
  const [error,          setError]         = useState('');
  const [regenLoading,   setRegenLoading]  = useState<Platform | null>(null);

  function togglePlatform(p: Platform) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  async function handleGenerate() {
    if (!topic.trim()) { setError('Please enter a topic.'); return; }
    if (platforms.length === 0) { setError('Select at least one platform.'); return; }
    setError('');
    setLoading(true);
    setResponse(null);

    try {
      const body: GenerateRequest = {
        topic, platforms, tone, contentType,
        includeHashtags, includeEmoji,
        targetAudience: audience || undefined,
        callToAction: cta || undefined,
      };
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Generation failed');
      }
      const data: GenerateResponse = await res.json();
      setResponse(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegenerate(platform: Platform) {
    setRegenLoading(platform);
    try {
      const body: GenerateRequest = {
        topic, platforms: [platform], tone, contentType,
        includeHashtags, includeEmoji,
        targetAudience: audience || undefined,
        callToAction: cta || undefined,
      };
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Regeneration failed');
      const data: GenerateResponse = await res.json();
      setResponse((prev) => {
        if (!prev) return data;
        return {
          ...prev,
          posts: prev.posts.map((p) =>
            p.platform === platform ? (data.posts[0] ?? p) : p
          ),
        };
      });
    } catch {
      // silently fail on regen
    } finally {
      setRegenLoading(null);
    }
  }

  const platformColors: Record<Platform, { border: string; bg: string; text: string; active: string }> = {
    instagram: { border: 'border-pink-500/40',  bg: 'bg-pink-500/10',  text: 'text-pink-300',  active: 'border-pink-500 bg-pink-500/20' },
    linkedin:  { border: 'border-blue-500/40',  bg: 'bg-blue-500/10',  text: 'text-blue-300',  active: 'border-blue-500 bg-blue-500/20' },
    twitter:   { border: 'border-sky-500/40',   bg: 'bg-sky-500/10',   text: 'text-sky-300',   active: 'border-sky-500 bg-sky-500/20' },
    tiktok:    { border: 'border-rose-500/40',  bg: 'bg-rose-500/10',  text: 'text-rose-300',  active: 'border-rose-500 bg-rose-500/20' },
  };

  return (
    <div className="space-y-8">
      {/* Form */}
      <div className="card space-y-6">
        <div>
          <h2 className="section-title flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-400" />
            AI Content Generator
          </h2>
          <p className="section-subtitle">Describe your topic and we&apos;ll craft platform-optimized posts for every network.</p>
        </div>

        {/* Topic */}
        <div>
          <label className="label">Topic / Idea *</label>
          <textarea
            className="input min-h-[100px] resize-none"
            placeholder="e.g. Launching our new AI-powered project management tool that saves teams 10+ hours per week..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        {/* Platforms */}
        <div>
          <label className="label">Platforms *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ALL_PLATFORMS.map((p) => {
              const cfg    = PLATFORM_CONFIGS[p];
              const colors = platformColors[p];
              const active = platforms.includes(p);
              return (
                <button
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150',
                    active ? colors.active : `${colors.border} hover:${colors.bg}`
                  )}
                >
                  <span>{cfg.icon}</span>
                  <span className={active ? colors.text : 'text-slate-400'}>{cfg.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone + Type row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Tone</label>
            <div className="grid grid-cols-3 gap-2">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTone(t.value)}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2.5 rounded-xl border text-xs font-medium transition-all duration-150',
                    tone === t.value
                      ? 'border-brand-500 bg-brand-500/20 text-brand-300'
                      : 'border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-300'
                  )}
                >
                  <span className="text-lg">{t.emoji}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Content Type</label>
            <select
              className="input"
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentType)}
            >
              {CONTENT_TYPES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>

            {/* Toggles */}
            <div className="mt-4 space-y-3">
              {[
                { label: 'Include Hashtags', state: includeHashtags, set: setHashtags },
                { label: 'Include Emojis',   state: includeEmoji,   set: setEmoji },
              ].map(({ label, state, set }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{label}</span>
                  <button
                    onClick={() => set(!state)}
                    className={cn(
                      'w-10 h-5 rounded-full transition-colors duration-200 relative',
                      state ? 'bg-brand-500' : 'bg-slate-700'
                    )}
                  >
                    <span
                      className={cn(
                        'absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
                        state ? 'translate-x-5' : 'translate-x-0.5'
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced */}
        <div>
          <button
            onClick={() => setAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ChevronDown className={cn('w-4 h-4 transition-transform', showAdvanced && 'rotate-180')} />
            Advanced options
          </button>
          {showAdvanced && (
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Target Audience</label>
                <input
                  className="input"
                  placeholder="e.g. SaaS founders, age 25-45"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                />
              </div>
              <div>
                <label className="label">Call to Action</label>
                <input
                  className="input"
                  placeholder="e.g. Sign up at app.socialai.co"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim() || platforms.length === 0}
          className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating {platforms.length} post{platforms.length > 1 ? 's' : ''}...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Content
            </>
          )}
        </button>
      </div>

      {/* Results */}
      {response && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">
              Generated Posts
              <span className="text-slate-500 text-sm font-normal ml-2">
                for &ldquo;{response.topic}&rdquo;
              </span>
            </h3>
            <span className="text-xs text-slate-500">
              {new Date(response.generatedAt).toLocaleTimeString()}
            </span>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {response.posts.map((post) => (
              <PostCard
                key={post.platform}
                post={post}
                onRegenerate={handleRegenerate}
                isRegenerating={regenLoading === post.platform}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
