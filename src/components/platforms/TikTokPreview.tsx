'use client';

import { Heart, MessageCircle, Bookmark, Share2, Music2 } from 'lucide-react';

interface Props {
  content: string;
  hashtags?: string[];
}

export default function TikTokPreview({ content, hashtags = [] }: Props) {
  return (
    <div className="bg-black rounded-2xl overflow-hidden max-w-[300px] shadow-2xl relative" style={{ aspectRatio: '9/16', maxHeight: '540px' }}>
      {/* Video placeholder bg */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
      >
        <div className="text-7xl opacity-20">🎵</div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        {/* Right side actions */}
        <div className="absolute right-3 bottom-32 flex flex-col items-center gap-5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-b from-rose-500 to-teal-400 flex items-center justify-center text-xs font-bold text-white">
            YB
          </div>
          <div className="flex flex-col items-center gap-1">
            <Heart className="w-7 h-7 text-white fill-white" />
            <span className="text-white text-xs font-bold">98.4K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="w-7 h-7 text-white" />
            <span className="text-white text-xs font-bold">2,341</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bookmark className="w-7 h-7 text-white" />
            <span className="text-white text-xs font-bold">12.1K</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Share2 className="w-7 h-7 text-white" />
            <span className="text-white text-xs font-bold">Share</span>
          </div>
          {/* Spinning record */}
          <div className="w-9 h-9 rounded-full bg-zinc-800 border-2 border-zinc-600 flex items-center justify-center animate-spin" style={{ animationDuration: '4s' }}>
            <Music2 className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Bottom content */}
        <div className="pr-14">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-white font-semibold text-sm">@your_brand</span>
            <button className="text-xs text-white border border-white px-2 py-0.5 rounded-sm">Follow</button>
          </div>
          <p className="text-white text-xs leading-relaxed mb-2 line-clamp-3">
            {content.slice(0, 120)}{content.length > 120 ? '...' : ''}
          </p>
          {hashtags.length > 0 && (
            <p className="text-xs" style={{ color: '#EE1D52' }}>
              {hashtags.slice(0, 4).join(' ')}
            </p>
          )}
          <div className="flex items-center gap-1.5 mt-2">
            <Music2 className="w-3 h-3 text-white" />
            <div className="text-white text-xs overflow-hidden">
              <span className="inline-block animate-marquee whitespace-nowrap">
                Original Audio — your_brand ♪
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
