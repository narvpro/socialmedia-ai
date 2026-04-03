import {
  TrendingUp, Users, Eye, Heart, PenSquare,
  CalendarClock, Zap, ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import { AnalyticsData, Platform } from '@/types';
import { PLATFORM_CONFIGS, formatNumber, cn } from '@/lib/utils';

// Demo analytics seed data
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
      { day: 'Mon', likes: 1200, comments: 180, shares: 340, reach: 42000 },
      { day: 'Tue', likes: 2400, comments: 320, shares: 620, reach: 84000 },
      { day: 'Wed', likes: 1800, comments: 240, shares: 450, reach: 61000 },
      { day: 'Thu', likes: 3100, comments: 410, shares: 820, reach: 110000 },
      { day: 'Fri', likes: 4200, comments: 560, shares: 1100, reach: 148000 },
      { day: 'Sat', likes: 2800, comments: 370, shares: 740, reach: 97000 },
      { day: 'Sun', likes: 1600, comments: 210, shares: 410, reach: 54000 },
    ],
  },
];

const SCHEDULED_UPCOMING = [
  { platform: 'instagram' as Platform, title: 'Product launch teaser', time: 'Today, 6:00 PM' },
  { platform: 'linkedin'  as Platform, title: 'Founder story thread',  time: 'Tomorrow, 8:00 AM' },
  { platform: 'twitter'   as Platform, title: 'Weekly tips thread',    time: 'Thu, 1:00 PM' },
  { platform: 'tiktok'    as Platform, title: 'Behind-the-scenes vlog', time: 'Fri, 7:00 PM' },
];

const PLATFORM_BADGE: Record<Platform, string> = {
  instagram: 'bg-pink-500/20 text-pink-300',
  linkedin:  'bg-blue-500/20 text-blue-300',
  twitter:   'bg-sky-500/20 text-sky-300',
  tiktok:    'bg-rose-500/20 text-rose-300',
};

export default function DashboardPage() {
  const totalFollowers   = ANALYTICS.reduce((s, a) => s + a.followers, 0);
  const totalImpressions = ANALYTICS.reduce((s, a) => s + a.impressions, 0);
  const totalPosts       = ANALYTICS.reduce((s, a) => s + a.posts, 0);
  const avgEngagement    = (ANALYTICS.reduce((s, a) => s + a.avgEngagement, 0) / ANALYTICS.length).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Good morning, Jane 👋</h1>
          <p className="text-slate-400 text-sm mt-0.5">Here&apos;s your social media performance at a glance.</p>
        </div>
        <Link href="/create" className="btn-primary flex items-center gap-2">
          <PenSquare className="w-4 h-4" />
          Create Post
        </Link>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users,     label: 'Total Followers',  value: formatNumber(totalFollowers),   change: '+6.8%',  color: 'text-violet-400', bg: 'bg-violet-500/10' },
          { icon: Eye,       label: 'Impressions',      value: formatNumber(totalImpressions), change: '+12.3%', color: 'text-brand-400',  bg: 'bg-brand-500/10' },
          { icon: Heart,     label: 'Avg. Engagement',  value: `${avgEngagement}%`,            change: '+1.4%',  color: 'text-pink-400',   bg: 'bg-pink-500/10' },
          { icon: TrendingUp, label: 'Posts Published', value: totalPosts.toString(),          change: '+18',    color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map(({ icon: Icon, label, value, change, color, bg }) => (
          <div key={label} className="card">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', bg)}>
              <Icon className={cn('w-5 h-5', color)} />
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{value}</div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{label}</span>
              <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" />{change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Platform cards */}
      <div>
        <h2 className="section-title">Platform Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ANALYTICS.map((a) => {
            const cfg = PLATFORM_CONFIGS[a.platform];
            return (
              <div key={a.platform} className={cn('card border-l-4', `platform-${a.platform}`)}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{cfg.icon}</span>
                  <div>
                    <div className="font-semibold text-white text-sm">{cfg.name}</div>
                    <div className="text-xs text-slate-500">{formatNumber(a.followers)} followers</div>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Impressions</span>
                    <span className="text-slate-300 font-medium">{formatNumber(a.impressions)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Engagement</span>
                    <span className="text-emerald-400 font-medium">{a.avgEngagement}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Posts</span>
                    <span className="text-slate-300 font-medium">{a.posts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Growth</span>
                    <span className="text-emerald-400 font-medium flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" />+{a.followersGrowth}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick actions + Upcoming schedule */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <div className="card">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" /> Quick Actions
          </h3>
          <div className="space-y-2">
            {[
              { href: '/create',    icon: PenSquare,    label: 'Generate new content',    sub: 'AI-powered posts for all platforms' },
              { href: '/schedule',  icon: CalendarClock, label: 'Schedule upcoming posts', sub: 'Plan your content calendar' },
              { href: '/analytics', icon: TrendingUp,   label: 'View full analytics',     sub: 'Detailed engagement metrics' },
            ].map(({ href, icon: Icon, label, sub }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
              >
                <div className="w-9 h-9 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{label}</div>
                  <div className="text-xs text-slate-500">{sub}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-600 ml-auto group-hover:text-slate-400 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <div className="card">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-brand-400" /> Upcoming Posts
          </h3>
          <div className="space-y-3">
            {SCHEDULED_UPCOMING.map((item, i) => {
              const cfg = PLATFORM_CONFIGS[item.platform];
              return (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xl flex-shrink-0">{cfg.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.time}</div>
                  </div>
                  <span className={cn('badge text-xs', PLATFORM_BADGE[item.platform])}>
                    {cfg.name}
                  </span>
                </div>
              );
            })}
          </div>
          <Link href="/schedule" className="btn-secondary text-sm w-full mt-4 text-center block">
            View full schedule
          </Link>
        </div>
      </div>
    </div>
  );
}
