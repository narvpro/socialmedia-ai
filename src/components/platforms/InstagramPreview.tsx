'use client';

import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';

interface Props {
  content: string;
  hashtags?: string[];
}

export default function InstagramPreview({ content, hashtags = [] }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden max-w-[400px] shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
          >
            YB
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">your_brand</div>
            <div className="text-xs text-gray-400">Sponsored</div>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-gray-600" />
      </div>

      {/* Image placeholder */}
      <div
        className="aspect-square flex items-center justify-center text-5xl"
        style={{ background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' }}
      >
        📸
      </div>

      {/* Actions */}
      <div className="px-4 pt-3 pb-1">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex gap-3.5">
            <Heart className="w-6 h-6 text-gray-800" />
            <MessageCircle className="w-6 h-6 text-gray-800" />
            <Send className="w-6 h-6 text-gray-800" />
          </div>
          <Bookmark className="w-6 h-6 text-gray-800" />
        </div>
        <div className="text-sm text-gray-800 font-semibold mb-1">1,234 likes</div>
      </div>

      {/* Caption */}
      <div className="px-4 pb-4">
        <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed line-clamp-4">
          <span className="font-semibold">your_brand </span>
          {content}
        </p>
        {hashtags.length > 0 && (
          <p className="text-sm mt-1.5" style={{ color: '#0095f6' }}>
            {hashtags.slice(0, 6).join(' ')}
          </p>
        )}
        <div className="text-xs text-gray-400 mt-2">View all 48 comments</div>
      </div>
    </div>
  );
}
