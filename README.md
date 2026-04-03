# SocialAI — AI-Powered Social Media Platform

A full-stack SaaS application for generating, scheduling, and analyzing social media content across **Instagram**, **LinkedIn**, **Twitter/X**, and **TikTok** — powered by **GPT-4o**.

---

## Tech Stack

| Layer      | Technology                                 |
|------------|--------------------------------------------|
| Framework  | Next.js 14 (App Router)                    |
| Language   | TypeScript                                 |
| Styling    | Tailwind CSS                               |
| AI         | OpenAI GPT-4o / GPT-4o-mini               |
| Charts     | Recharts                                   |
| Animation  | Framer Motion                              |
| Icons      | Lucide React                               |

---

## Features

### AI Content Generation
- **One topic → 4 platform-optimized posts** simultaneously
- Platform-aware prompting (character limits, tone, algorithm best practices)
- Six tone modes: Professional, Casual, Humorous, Inspirational, Educational, Promotional
- Content types: Post, Story, Reel Script, Thread, Article, Carousel
- Intelligent hashtag generation per platform
- AI-recommended best posting times

### Platform Previews
Live, pixel-accurate post previews for:
- 📸 **Instagram** — Feed post with like/comment/share UI
- 💼 **LinkedIn** — Professional post card
- 🐦 **Twitter/X** — Dark-mode tweet card with character counter
- 🎵 **TikTok** — Full-screen vertical video mockup

### Content Management
- Inline post editing with character counter
- Per-post regeneration without re-running all platforms
- One-click hashtag/content copy
- Pro tips surfaced per platform

### Scheduling
- Visual content calendar
- Status tracking: Scheduled / Published / Failed / Draft
- Smart time display (relative & absolute)

### Analytics Dashboard
- Combined follower/impression/engagement stats across all platforms
- Per-platform deep dive with weekly line charts
- Powered by Recharts

### Settings
- Brand voice configuration (fed directly into AI prompts)
- BYOK (Bring Your Own OpenAI Key)
- Platform OAuth connection management
- Notification preferences

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env.local
# Add your OPENAI_API_KEY to .env.local

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── (app)/                   # Authenticated app (shared sidebar layout)
│   │   ├── dashboard/page.tsx
│   │   ├── create/page.tsx      # AI content generator
│   │   ├── schedule/page.tsx
│   │   ├── analytics/page.tsx
│   │   └── settings/page.tsx
│   └── api/
│       ├── generate/route.ts    # POST — AI generation endpoint
│       ├── schedule/route.ts    # GET/POST/DELETE — scheduling
│       └── analytics/route.ts   # GET — analytics stub
├── components/
│   ├── ContentGenerator.tsx     # Main generator form + results
│   ├── PostCard.tsx             # Individual post card with edit/copy/preview
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── AppShell.tsx
│   └── platforms/
│       ├── InstagramPreview.tsx
│       ├── LinkedInPreview.tsx
│       ├── TwitterPreview.tsx
│       └── TikTokPreview.tsx
├── lib/
│   ├── ai/
│   │   ├── openai.ts            # GPT-4o integration
│   │   └── prompts.ts           # Platform-specific prompt builders
│   └── utils.ts                 # PLATFORM_CONFIGS + helpers
└── types/index.ts               # Shared TypeScript types
```

---

## Environment Variables

| Variable            | Required | Description                            |
|---------------------|----------|----------------------------------------|
| `OPENAI_API_KEY`    | ✅        | OpenAI API key (GPT-4o access needed) |
| `NEXTAUTH_SECRET`   | Optional | For adding auth (NextAuth.js)          |
| `NEXTAUTH_URL`      | Optional | App base URL                           |
| `*_CLIENT_ID/SECRET`| Optional | Platform OAuth for real publishing     |

---

## Extending in Production

- **Auth**: Add [NextAuth.js](https://next-auth.js.org/) or [Clerk](https://clerk.com/) for user accounts
- **Database**: Use [Supabase](https://supabase.com/) or [Planetscale](https://planetscale.com/) for post storage
- **Publishing**: Integrate platform APIs (Meta Graph, LinkedIn API, Twitter API v2, TikTok Display API)
- **Queue**: Use [Inngest](https://www.inngest.com/) or [Trigger.dev](https://trigger.dev/) for scheduled publishing
- **Billing**: Add [Stripe](https://stripe.com/) for subscription management

---

## License

MIT © 2026 SocialAI
