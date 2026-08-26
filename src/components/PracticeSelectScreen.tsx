import React, { useState } from 'react';
import { Mic, Monitor, Users, Video, MessageSquare, Clock, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { CategoryId, ScreenType } from '../types';
import { CATEGORIES, POPULAR_PRACTICES } from '../data/mockData';

interface PracticeSelectScreenProps {
  onSelectCategory: (catId: CategoryId) => void;
  onSelectScenario: (scenarioId: string) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const PracticeSelectScreen: React.FC<PracticeSelectScreenProps> = ({
  onSelectCategory,
  onSelectScenario,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('mc');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mic':
        return <Mic className="w-5 h-5" />;
      case 'Monitor':
        return <Monitor className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Video':
        return <Video className="w-5 h-5" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5" />;
      default:
        return <Mic className="w-5 h-5" />;
    }
  };

  const handleCategoryClick = (id: CategoryId) => {
    setSelectedCategory(id);
    if (id === 'mc') {
      onSelectCategory('mc');
    }
  };

  return (
    <div className="py-8 sm:py-12 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title & Subtitle */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#050b33] tracking-tight">
          Chọn bài luyện tập
        </h1>
        <p className="text-sm sm:text-base text-[#555c86] mt-2">
          Lựa chọn kỹ năng bạn muốn cải thiện hôm nay.
        </p>
      </div>

      {/* Category Selection Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-12">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              id={`cat-card-${cat.id}`}
              onClick={() => handleCategoryClick(cat.id)}
              className={`relative flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-white border-[#4d1bdb] ring-2 ring-[#4d1bdb]/20 shadow-md shadow-[#4d1bdb]/10 -translate-y-0.5'
                  : 'bg-white border-[#eef2fc] hover:border-[#cbd5e1] hover:shadow-sm'
              }`}
            >
              {/* Icon circle */}
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                  isSelected
                    ? 'bg-[#4d1bdb] text-white'
                    : 'bg-[#f0f3ff] text-[#4d1bdb]'
                }`}
              >
                {getCategoryIcon(cat.icon)}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold text-[#050b33] mb-1.5">
                {cat.name}
              </h3>

              {/* Description */}
              <p className="text-xs text-[#797587] leading-relaxed line-clamp-2">
                {cat.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Popular Practices Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[#050b33]">
            Bài luyện phổ biến
          </h2>
          <button
            onClick={() => onSelectScenario('mc-khai-mac')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#4d1bdb] hover:text-[#3600ac] transition-colors cursor-pointer"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Practice Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {POPULAR_PRACTICES.map((item) => (
            <div
              key={item.id}
              id={`popular-item-${item.id}`}
              onClick={() => onSelectScenario(item.scenarioId)}
              className="group bg-white rounded-2xl overflow-hidden border border-[#eef2fc] hover:border-[#4d1bdb]/40 hover:shadow-lg transition-all cursor-pointer flex flex-col"
            >
              {/* Image Banner */}
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Duration Overlay Pill */}
                <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-black/75 backdrop-blur-md rounded-md text-[11px] font-medium text-white flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-white/80" />
                  <span>{item.duration}</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <h3 className="text-sm sm:text-[15px] font-bold text-[#050b33] group-hover:text-[#4d1bdb] transition-colors line-clamp-2 mb-3">
                  {item.title}
                </h3>

                {/* Tags Row */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold mt-auto pt-2 border-t border-[#f8faff]">
                  {item.categoryTag === 'MC SỰ KIỆN' && (
                    <span className="px-2.5 py-0.5 rounded bg-[#f0f3ff] text-[#4d1bdb] uppercase">
                      MC SỰ KIỆN
                    </span>
                  )}
                  {item.categoryTag === 'THUYẾT TRÌNH' && (
                    <span className="px-2.5 py-0.5 rounded bg-[#4d1bdb] text-white uppercase">
                      THUYẾT TRÌNH
                    </span>
                  )}
                  {item.categoryTag === 'PHỎNG VẤN' && (
                    <span className="px-2.5 py-0.5 rounded bg-[#ea580c] text-white uppercase">
                      PHỎNG VẤN
                    </span>
                  )}

                  {item.attendees && (
                    <span className="px-2 py-0.5 rounded text-[#555c86] bg-[#f1f5f9]">
                      👥 {item.attendees}
                    </span>
                  )}
                  {item.difficulty && (
                    <span className="px-2 py-0.5 rounded text-[#7c3aed] bg-[#f5f3ff] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {item.difficulty}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Clean Skeleton / 4th card */}
          <div
            onClick={() => onSelectScenario('mc-khai-mac')}
            className="group bg-white rounded-2xl overflow-hidden border border-[#eef2fc] hover:border-[#4d1bdb]/30 hover:shadow-md transition-all cursor-pointer flex flex-col p-4 justify-center items-center text-center min-h-[260px] bg-gradient-to-b from-[#fafbff] to-[#f4f7ff]"
          >
            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-[#e2e8f8] flex items-center justify-center text-[#4d1bdb] mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#050b33] mb-1">
              Khám phá thêm kịch bản
            </h4>
            <p className="text-xs text-[#797587] max-w-[200px] mb-4">
              Hơn 50+ tình huống thực hành MC, livestream và đàm phán độc quyền.
            </p>
            <span className="text-xs font-bold text-[#4d1bdb] group-hover:underline">
              Xem danh sách kịch bản →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
