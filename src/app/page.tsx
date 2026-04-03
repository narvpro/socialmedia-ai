import Link from 'next/link';
import {
  Sparkles, Zap, BarChart3, Clock, CheckCircle,
  ArrowRight, Star, TrendingUp, Users, Globe
} from 'lucide-react';

const PLATFORMS = [
  { name: 'Instagram', icon: '📸', color: '#E1306C', gradient: 'from-orange-400 via-pink-500 to-purple-600', users: '2B+' },
  { name: 'LinkedIn',  icon: '💼', color: '#0A66C2', gradient: 'from-blue-500 to-blue-700',                  users: '1B+' },
  { name: 'Twitter/X', icon: '🐦', color: '#1DA1F2', gradient: 'from-sky-400 to-sky-600',                    users: '600M+' },
  { name: 'TikTok',    icon: '🎵', color: '#EE1D52', gradient: 'from-slate-900 via-teal-400 to-rose-500',    users: '1.5B+' },
];

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI Content Generation',
    desc: 'GPT-4o powered copy tailored to each platform\'s algorithm, tone, and best practices.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Zap,
    title: 'One Click, Four Platforms',
    desc: 'Enter one idea and get platform-optimized posts for all four networks instantly.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
  {
    icon: Clock,
    title: 'Smart Scheduling',
    desc: 'AI-recommended post times based on your audience\'s peak engagement windows.',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    desc: 'Track impressions, engagement, and follower growth across all platforms in one view.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Hashtag Intelligence',
    desc: 'Auto-generated hashtag sets tuned for reach on each platform\'s discovery engine.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  {
    icon: Globe,
    title: 'Multi-Tone Support',
    desc: 'Switch between professional, casual, inspirational, educational, and promotional voices.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
];

const STATS = [
  { value: '10M+',  label: 'Posts Generated' },
  { value: '50K+',  label: 'Active Creators' },
  { value: '4.9★',  label: 'Average Rating' },
  { value: '340%',  label: 'Avg. Engagement Lift' },
];

const TESTIMONIALS = [
  {
    quote: 'SocialAI cut my content creation time from 4 hours to 15 minutes. My LinkedIn engagement tripled in the first month.',
    author: 'Sarah Chen',
    role: 'Founder, GrowthLab',
    avatar: 'SC',
    platform: 'LinkedIn',
    color: 'from-blue-500 to-blue-700',
  },
  {
    quote: 'The TikTok scripts are insane. Three of my last five videos hit 100K views. This tool understands the algorithm.',
    author: 'Marcus Rivera',
    role: 'Content Creator, 2.1M followers',
    avatar: 'MR',
    platform: 'TikTok',
    color: 'from-slate-800 to-rose-500',
  },
  {
    quote: 'Finally an AI that knows the difference between Instagram captions and LinkedIn posts. Night and day quality.',
    author: 'Aisha Patel',
    role: 'CMO, NexaScale',
    avatar: 'AP',
    platform: 'Instagram',
    color: 'from-orange-400 to-pink-600',
  },
];

const PRICING = [
  {
    name: 'Starter',
    price: '$19',
    period: '/mo',
    desc: 'Perfect for solo creators',
    features: [
      '100 AI-generated posts/mo',
      '2 platforms connected',
      'Basic hashtag suggestions',
      'Post scheduling',
      'Email support',
    ],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/mo',
    desc: 'For serious content creators',
    features: [
      'Unlimited AI-generated posts',
      'All 4 platforms',
      'Advanced hashtag intelligence',
      'Analytics dashboard',
      'Bulk scheduling',
      'Priority support',
      'Custom brand voice',
    ],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Agency',
    price: '$149',
    period: '/mo',
    desc: 'For teams and agencies',
    features: [
      'Everything in Pro',
      'Up to 10 brand profiles',
      'Team collaboration',
      'White-label exports',
      'API access',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-purple-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">SocialAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#platforms" className="hover:text-white transition-colors">Platforms</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-secondary text-sm">
              Sign in
            </Link>
            <Link href="/dashboard" className="btn-primary text-sm">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 bg-mesh-1 opacity-20 blur-3xl" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-brand-300 mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by GPT-4o · Built for creators
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 animate-slide-up">
            Create viral content for
            <br />
            <span className="gradient-text">every platform at once</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up">
            SocialAI generates platform-optimized posts for Instagram, LinkedIn, Twitter/X,
            and TikTok in seconds — each one tuned for the algorithm and your audience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/dashboard"
              className="btn-primary flex items-center gap-2 text-base px-8 py-3.5 glow-brand animate-pulse-glow"
            >
              Start Creating Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/dashboard" className="btn-secondary flex items-center gap-2 text-base px-8 py-3.5">
              View Demo
            </Link>
          </div>

          {/* Platform pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {PLATFORMS.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium"
              >
                <span>{p.icon}</span>
                <span className="text-slate-300">{p.name}</span>
                <span className="text-slate-500 text-xs">{p.users} users</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold gradient-text mb-1">{s.value}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Everything you need to go viral</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A complete AI content stack for modern social media — from ideation to publishing.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="card group hover:scale-[1.02] transition-transform duration-200">
              <div className={`w-11 h-11 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORMS */}
      <section id="platforms" className="py-24 bg-slate-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Built for every major platform</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Each platform has its own rules. SocialAI knows them all.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLATFORMS.map((p) => (
              <div key={p.name} className="card text-center group hover:scale-[1.02] transition-transform">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${p.gradient} flex items-center justify-center text-3xl`}>
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{p.name}</h3>
                <p className="text-slate-500 text-xs mb-3">{p.users} monthly users</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {p.name === 'Instagram' && ['Captions', 'Reels', 'Stories', 'Carousels'].map(t => (
                    <span key={t} className="badge bg-pink-500/10 text-pink-400">{t}</span>
                  ))}
                  {p.name === 'LinkedIn' && ['Posts', 'Articles', 'Carousels', 'Polls'].map(t => (
                    <span key={t} className="badge bg-blue-500/10 text-blue-400">{t}</span>
                  ))}
                  {p.name === 'Twitter/X' && ['Tweets', 'Threads', 'Polls', 'Spaces'].map(t => (
                    <span key={t} className="badge bg-sky-500/10 text-sky-400">{t}</span>
                  ))}
                  {p.name === 'TikTok' && ['Scripts', 'Captions', 'Duets', 'Lives'].map(t => (
                    <span key={t} className="badge bg-rose-500/10 text-rose-400">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Creators love SocialAI</h2>
          <div className="flex items-center justify-center gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            <span className="text-slate-400 text-sm ml-2">4.9/5 from 12,000+ reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="card">
              <div className="flex items-center gap-1 text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{t.author}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
                <div className="ml-auto">
                  <span className="badge bg-white/5 text-slate-400 text-xs">{t.platform}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 bg-slate-900/30 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-400">14-day free trial · No credit card required · Cancel anytime</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`card relative ${plan.highlight ? 'border-brand-500/50 glow-brand ring-1 ring-brand-500/30' : ''}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge bg-brand-500 text-white text-xs px-3">Most Popular</span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{plan.desc}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-slate-500 pb-1">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`block text-center py-3 rounded-xl font-semibold transition-all duration-200 ${
                    plan.highlight
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center">
        <div className="card border-brand-500/20">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to 10× your social media?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Join 50,000+ creators and brands who use SocialAI to dominate every platform.
          </p>
          <Link
            href="/dashboard"
            className="btn-primary inline-flex items-center gap-2 text-base px-10 py-4 glow-brand"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-slate-600 text-xs mt-4">No credit card required · Free forever plan available</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-brand-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-white">SocialAI</span>
            </div>
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Blog</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-slate-600 text-sm">
              © 2026 SocialAI · All rights reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
