'use client';

import { BarChart3, TrendingUp, ArrowUpRight, Users, Eye, Heart, MousePointerClick } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, Legend
} from 'recharts';
import { AnalyticsData, Platform } from '@/types';
import { PLATFORM_CONFIGS, formatNumber, cn } from '@/lib/utils';
import { useState } from 'react';

const ANALYTICS: AnalyticsData[] = [
  {
    platform: 'instagram',
    followers: 48200,
    followersGrowth: 5.2,
    posts: 142,
    avgEngagement: 4.8,
    impressions: 312000,
    clicks: 8900,
    weeklyData: [
      { day: 'Mon', likes: 340, comments: 42, shares: 18, reach: 4200 },
      { day: 'Tue', likes: 510, comments: 61, shares: 29, reach: 6100 },
      { day: 'Wed', likes: 390, comments: 38, shares: 22, reach: 4900 },
      { day: 'Thu', likes: 620, comments: 74, shares: 41, reach: 7800 },
      { day: 'Fri', likes: 720, comments: 89, shares: 55, reach: 9200 },
      { day: 'Sat', likes: 480, comments: 52, shares: 30, reach: 5900 },
      { day: 'Sun', likes: 290, comments: 31, shares: 14, reach: 3400 },
    ],
  },
  {
    platform: 'linkedin',
    followers: 12700,
    followersGrowth: 8.3,
    posts: 87,
    avgEngagement: 6.1,
    impressions: 184000,
    clicks: 14200,
    weeklyData: [
      { day: 'Mon', likes: 210, comments: 38, shares: 24, reach: 3100 },
      { day: 'Tue', likes: 340, comments: 61, shares: 42, reach: 5200 },
      { day: 'Wed', likes: 280, comments: 49, shares: 31, reach: 4100 },
      { day: 'Thu', likes: 410, comments: 72, shares: 56, reach: 6300 },
      { day: 'Fri', likes: 320, comments: 54, shares: 38, reach: 4800 },
      { day: 'Sat', likes: 120, comments: 18, shares: 12, reach: 1700 },
      { day: 'Sun', likes: 90,  comments: 11, shares: 8,  reach: 1200 },
    ],
  },
  {
    platform: 'twitter',
    followers: 23400,
    followersGrowth: 3.1,
    posts: 312,
    avgEngagement: 2.9,
    impressions: 521000,
    clicks: 6700,
    weeklyData: [
      { day: 'Mon', likes: 180, comments: 22, shares: 45, reach: 5400 },
      { day: 'Tue', likes: 240, comments: 31, shares: 62, reach: 7200 },
      { day: 'Wed', likes: 165, comments: 19, shares: 38, reach: 4900 },
      { day: 'Thu', likes: 310, comments: 42, shares: 78, reach: 9100 },
      { day: 'Fri', likes: 280, comments: 38, shares: 71, reach: 8300 },
      { day: 'Sat', likes: 140, comments: 17, shares: 34, reach: 4100 },
      { day: 'Sun', likes: 95,  comments: 11, shares: 22, reach: 2700 },
    ],
  },
  {
    platform: 'tiktok',
    followers: 94600,
    followersGrowth: 14.7,
    posts: 58,
    avgEngagement: 11.2,
    impressions: 1420000,
    clicks: 28400,
    weeklyData: [
      { day: 'Mon', likes: 1200,  comments: 180, shares: 340,  reach: 42000 },
      { day: 'Tue', likes: 2400,  comments: 320, shares: 620,  reach: 84000 },
      { day: 'Wed', likes: 1800,  comments: 240, shares: 450,  reach: 61000 },
      { day: 'Thu', likes: 3100,  comments: 410, shares: 820,  reach: 110000 },
      { day: 'Fri', likes: 4200,  comments: 560, shares: 1100, reach: 148000 },
      { day: 'Sat', likes: 2800,  comments: 370, shares: 740,  reach: 97000 },
      { day: 'Sun', likes: 1600,  comments: 210, shares: 410,  reach: 54000 },
    ],
  },
];

const PLATFORM_COLORS: Record<Platform, string> = {
  instagram: '#E1306C',
  linkedin:  '#0A66C2',
  twitter:   '#1DA1F2',
  tiktok:    '#EE1D52',
};

const PLATFORM_BADGE: Record<Platform, string> = {
  instagram: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  linkedin:  'bg-blue-500/20 text-blue-300 border-blue-500/30',
  twitter:   'bg-sky-500/20 text-sky-300 border-sky-500/30',
  tiktok:    'bg-rose-500/20 text-rose-300 border-rose-500/30',
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl p-3 text-xs space-y-1">
      <div className="text-slate-300 font-semibold mb-1.5">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-medium">{formatNumber(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('tiktok');
  const data = ANALYTICS.find((a) => a.platform === selectedPlatform)!;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-brand-400" /> Analytics
        </h1>
        <p className="section-subtitle">Track performance across all your connected platforms.</p>
      </div>

      {/* Overall stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users,             label: 'Total Followers',  value: formatNumber(ANALYTICS.reduce((s, a) => s + a.followers, 0)),   color: 'text-violet-400', bg: 'bg-violet-500/10' },
          { icon: Eye,               label: 'Total Impressions',value: formatNumber(ANALYTICS.reduce((s, a) => s + a.impressions, 0)), color: 'text-brand-400',  bg: 'bg-brand-500/10' },
          { icon: Heart,             label: 'Avg. Engagement',  value: `${(ANALYTICS.reduce((s, a) => s + a.avgEngagement, 0) / ANALYTICS.length).toFixed(1)}%`, color: 'text-pink-400', bg: 'bg-pink-500/10' },
          { icon: MousePointerClick, label: 'Total Clicks',     value: formatNumber(ANALYTICS.reduce((s, a) => s + a.clicks, 0)),      color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="card">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', bg)}>
              <Icon className={cn('w-5 h-5', color)} />
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{value}</div>
            <div className="text-xs text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      {/* Platform comparison bar chart */}
      <div className="card">
        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-400" /> Platform Comparison — Followers
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={ANALYTICS.map((a) => ({ name: PLATFORM_CONFIGS[a.platform].name, followers: a.followers, engagement: a.avgEngagement }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v)} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="followers" name="Followers" fill="#3b63f8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Per-platform deep dive */}
      <div>
        <div className="flex flex-wrap gap-2 mb-4">
          {ANALYTICS.map((a) => {
            const cfg = PLATFORM_CONFIGS[a.platform];
            return (
              <button
                key={a.platform}
                onClick={() => setSelectedPlatform(a.platform)}
                className={cn(
                  'badge border cursor-pointer transition-all',
                  selectedPlatform === a.platform
                    ? PLATFORM_BADGE[a.platform]
                    : 'border-slate-700 bg-transparent text-slate-500 hover:text-slate-300'
                )}
              >
                {cfg.icon} {cfg.name}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Followers',   value: formatNumber(data.followers),   change: `+${data.followersGrowth}%` },
            { label: 'Impressions', value: formatNumber(data.impressions),  change: '+12.3%' },
            { label: 'Engagement',  value: `${data.avgEngagement}%`,       change: '+0.8%' },
            { label: 'Link Clicks', value: formatNumber(data.clicks),      change: '+5.4%' },
          ].map(({ label, value, change }) => (
            <div key={label} className="glass rounded-xl p-4">
              <div className="text-xl font-bold text-white mb-0.5">{value}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />{change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div className="card">
          <h3 className="font-semibold text-white mb-6">
            Weekly Engagement — {PLATFORM_CONFIGS[selectedPlatform].name}
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v)} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
              <Line type="monotone" dataKey="likes"    name="Likes"    stroke={PLATFORM_COLORS[selectedPlatform]} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="comments" name="Comments" stroke="#a78bfa" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="shares"   name="Shares"   stroke="#34d399" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="reach"    name="Reach"    stroke="#fbbf24" strokeWidth={2} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
