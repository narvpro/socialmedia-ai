'use client';

import { Heart, MessageCircle, Repeat2, BarChart2, Bookmark, Upload, MoreHorizontal } from 'lucide-react';

interface Props {
  content: string;
  hashtags?: string[];
}

export default function TwitterPreview({ content, hashtags = [] }: Props) {
  const fullContent = hashtags.length > 0
    ? `${content} ${hashtags.slice(0, 2).join(' ')}`
    : content;

  const charCount = fullContent.length;
  const isOver = charCount > 280;

  return (
    <div className="bg-black rounded-2xl overflow-hidden max-w-[560px] shadow-2xl border border-zinc-800">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            YB
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-white">Your Brand</span>
                <svg viewBox="0 0 22 22" className="w-4 h-4 text-sky-500 fill-current">
                  <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.216 1.276.572 1.817.355.54.854.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
                </svg>
                <span className="text-sm text-zinc-500">@yourbrand · 2m</span>
              </div>
              <MoreHorizontal className="w-4 h-4 text-zinc-500" />
            </div>
          </div>
        </div>

        {/* Tweet content */}
        <p className={`text-sm whitespace-pre-wrap leading-relaxed mb-3 ${isOver ? 'text-red-400' : 'text-white'}`}>
          {fullContent.slice(0, 280)}
          {isOver && <span className="text-red-500"> [exceeds 280 chars]</span>}
        </p>

        {/* Char counter */}
        <div className="text-right mb-3">
          <span className={`text-xs ${isOver ? 'text-red-400' : 'text-zinc-500'}`}>
            {charCount}/280
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between text-zinc-500 pt-3 border-t border-zinc-800">
          {[
            { icon: MessageCircle, count: '42' },
            { icon: Repeat2,       count: '178' },
            { icon: Heart,         count: '1.2K' },
            { icon: BarChart2,     count: '18.4K' },
          ].map(({ icon: Icon, count }, i) => (
            <button key={i} className="flex items-center gap-1.5 hover:text-sky-400 transition-colors text-xs">
              <Icon className="w-4 h-4" />
              <span>{count}</span>
            </button>
          ))}
          <div className="flex gap-3">
            <Bookmark className="w-4 h-4 hover:text-sky-400 cursor-pointer transition-colors" />
            <Upload  className="w-4 h-4 hover:text-sky-400 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
}
