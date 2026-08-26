import React from 'react';
import { BookOpen, Clock, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { ScreenType } from '../types';

interface BlogScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export const BlogScreen: React.FC<BlogScreenProps> = ({ onNavigate }) => {
  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          Cẩm nang &amp; Kỹ năng MC
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Tổng hợp kiến thức, kỹ thuật làm chủ sân khấu và phương pháp luyện giọng chuẩn chuyên gia.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#eef2fc] shadow-sm hover:shadow-md hover:border-[#4d1bdb]/30 transition-all flex flex-col group cursor-pointer"
          >
            <div className="h-48 overflow-hidden bg-slate-100 relative">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                {post.category}
              </span>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#797587] mb-2.5">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <h3 className="text-base font-bold text-[#050b33] group-hover:text-[#4d1bdb] transition-colors line-clamp-2 mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-[#555c86] leading-relaxed line-clamp-3 mb-4">
                  {post.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#f8faff] flex items-center justify-between text-xs font-bold text-[#4d1bdb]">
                <span>Đọc bài viết</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
