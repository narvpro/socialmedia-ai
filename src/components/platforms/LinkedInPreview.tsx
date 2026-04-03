'use client';

import { ThumbsUp, MessageSquare, Repeat2, Send, Bookmark, MoreHorizontal, Globe } from 'lucide-react';

interface Props {
  content: string;
  hashtags?: string[];
}

export default function LinkedInPreview({ content, hashtags = [] }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden max-w-[560px] shadow-2xl">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-3">
        <div className="flex gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            YB
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Your Brand</div>
            <div className="text-xs text-gray-400">CEO & Founder · 1st</div>
            <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
              <span>1h ·</span>
              <Globe className="w-3 h-3" />
            </div>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <button className="text-xs text-blue-600 font-semibold border border-blue-600 px-3 py-1 rounded-full hover:bg-blue-50">
            + Follow
          </button>
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
          {content.length > 300 ? content.slice(0, 300) + '... see more' : content}
        </p>
        {hashtags.length > 0 && (
          <p className="text-sm mt-2 text-blue-600">
            {hashtags.slice(0, 3).join(' ')}
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-400 border-t border-gray-100">
        <span>👍 ❤️ 💡 843 reactions</span>
        <span>204 comments · 56 reposts</span>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-4 border-t border-gray-100">
        {[
          { icon: ThumbsUp,      label: 'Like' },
          { icon: MessageSquare, label: 'Comment' },
          { icon: Repeat2,       label: 'Repost' },
          { icon: Send,          label: 'Send' },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
