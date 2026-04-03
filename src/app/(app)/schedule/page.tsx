'use client';

import { useState } from 'react';
import { CalendarClock, Plus, Clock, Trash2, Eye, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { ScheduledPost, Platform } from '@/types';
import { PLATFORM_CONFIGS, cn } from '@/lib/utils';

const DEMO_POSTS: ScheduledPost[] = [
  {
    id: '1',
    platform: 'instagram',
    content: 'Excited to share something we\'ve been building for months... 🚀 Our new AI feature drops this week. Save this post — you\'ll want to see it first.',
    hashtags: ['#startup', '#AI', '#productlaunch', '#buildinpublic'],
    scheduledAt: new Date(Date.now() + 3600 * 1000 * 6).toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    platform: 'linkedin',
    content: '3 things I wish someone told me before raising a seed round:\n\n1. Your deck is not your story\n2. Investors bet on the jockey first\n3. Momentum is everything — create it artificially if needed\n\nWhich resonates? Drop a comment 👇',
    hashtags: ['#startup', '#fundraising', '#entrepreneurship'],
    scheduledAt: new Date(Date.now() + 3600 * 1000 * 20).toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    platform: 'twitter',
    content: 'The best growth hack is building something people actually want.\n\nEverything else is a multiplier on zero. 🧵',
    hashtags: ['#startups', '#growthhacking'],
    scheduledAt: new Date(Date.now() + 3600 * 1000 * 48).toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    platform: 'tiktok',
    content: 'POV: You used AI to write all your social posts this week [Hook: Show shocked face at engagement] → [Show before/after stats] → My secret tool? SocialAI 🤫',
    hashtags: ['#socialmedia', '#AItools', '#contentcreator', '#growthhacks'],
    scheduledAt: new Date(Date.now() + 3600 * 1000 * 72).toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    platform: 'instagram',
    content: 'Behind the scenes of our launch week 📸',
    hashtags: ['#bts', '#startup'],
    scheduledAt: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
    status: 'published',
    createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
  },
  {
    id: '6',
    platform: 'linkedin',
    content: 'Draft: How we built a $1M ARR SaaS in 12 months (thread)',
    hashtags: [],
    scheduledAt: new Date(Date.now() + 3600 * 1000 * 96).toISOString(),
    status: 'draft',
    createdAt: new Date().toISOString(),
  },
];

const STATUS_CONFIG = {
  scheduled:  { label: 'Scheduled', color: 'bg-brand-500/20 text-brand-300',   icon: Clock },
  published:  { label: 'Published', color: 'bg-emerald-500/20 text-emerald-300', icon: CheckCircle },
  failed:     { label: 'Failed',    color: 'bg-red-500/20 text-red-300',        icon: AlertCircle },
  draft:      { label: 'Draft',     color: 'bg-slate-500/20 text-slate-400',    icon: FileText },
};

const PLATFORM_BADGE: Record<Platform, string> = {
  instagram: 'bg-pink-500/20 text-pink-300',
  linkedin:  'bg-blue-500/20 text-blue-300',
  twitter:   'bg-sky-500/20 text-sky-300',
  tiktok:    'bg-rose-500/20 text-rose-300',
};

function formatScheduledTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  if (diff < 0) return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  if (diff < 3600 * 1000) return `In ${Math.round(diff / 60000)} min`;
  if (diff < 86400 * 1000) return `Today ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  if (diff < 172800 * 1000) return `Tomorrow ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  return `${d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })} · ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

export default function SchedulePage() {
  const [posts, setPosts] = useState<ScheduledPost[]>(DEMO_POSTS);
  const [filter, setFilter] = useState<'all' | ScheduledPost['status']>('all');

  const filtered = filter === 'all' ? posts : posts.filter((p) => p.status === filter);

  function deletePost(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-brand-400" /> Content Schedule
          </h1>
          <p className="section-subtitle">Manage your upcoming posts across all platforms.</p>
        </div>
        <a href="/create" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Post
        </a>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(['all', 'scheduled', 'published', 'draft'] as const).map((s) => {
          const count = s === 'all' ? posts.length : posts.filter((p) => p.status === s).length;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                'card text-left transition-all duration-150',
                filter === s ? 'border-brand-500/50 bg-brand-500/10' : 'hover:bg-white/5'
              )}
            >
              <div className="text-2xl font-bold text-white mb-0.5">{count}</div>
              <div className="text-xs text-slate-500 capitalize">{s === 'all' ? 'Total Posts' : s}</div>
            </button>
          );
        })}
      </div>

      {/* Posts list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="card text-center py-12 text-slate-500">
            No posts in this category.
          </div>
        )}
        {filtered.map((post) => {
          const cfg    = PLATFORM_CONFIGS[post.platform];
          const status = STATUS_CONFIG[post.status];
          const StatusIcon = status.icon;
          return (
            <div key={post.id} className="card flex items-start gap-4">
              <span className="text-2xl flex-shrink-0 mt-0.5">{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={cn('badge text-xs', PLATFORM_BADGE[post.platform])}>
                    {cfg.name}
                  </span>
                  <span className={cn('badge text-xs flex items-center gap-1', status.color)}>
                    <StatusIcon className="w-3 h-3" /> {status.label}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {formatScheduledTime(post.scheduledAt)}
                  </span>
                </div>
                <p className="text-sm text-slate-300 line-clamp-2 mb-2">{post.content}</p>
                {post.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {post.hashtags.slice(0, 4).map((h) => (
                      <span key={h} className="text-xs text-slate-600">{h}</span>
                    ))}
                    {post.hashtags.length > 4 && (
                      <span className="text-xs text-slate-700">+{post.hashtags.length - 4} more</span>
                    )}
                  </div>
                )}
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="btn-secondary p-2 !px-2 text-slate-400">
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deletePost(post.id)}
                  className="p-2 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
