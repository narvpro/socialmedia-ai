import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SocialAI — AI-Powered Social Media Content Platform',
  description:
    'Generate, schedule, and optimize social media content for Instagram, LinkedIn, Twitter/X, and TikTok using AI.',
  keywords: ['social media', 'AI', 'content generation', 'Instagram', 'LinkedIn', 'Twitter', 'TikTok'],
  openGraph: {
    title: 'SocialAI',
    description: 'AI-powered social media content platform',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-slate-950 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
