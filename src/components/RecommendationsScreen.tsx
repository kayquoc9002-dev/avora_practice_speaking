import React from 'react';
import {
  ArrowLeft,
  Activity,
  Play,
  ArrowRight,
  TrendingUp,
  Award,
  ChevronRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { ScreenType, UserProfile } from '../types';

interface RecommendationsScreenProps {
  userProfile: UserProfile;
  onBackToReport: () => void;
  onStartRecommendedPractice: (scenarioId: string) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const RecommendationsScreen: React.FC<RecommendationsScreenProps> = ({
  userProfile,
  onBackToReport,
  onStartRecommendedPractice,
  onNavigate,
}) => {
  const xpPercent = Math.min(
    100,
    Math.round((userProfile.xp / userProfile.nextLevelXp) * 100)
  );

  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top back button */}
      <button
        id="btn-back-to-feedback-report"
        onClick={onBackToReport}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#555c86] hover:text-[#4d1bdb] transition-colors mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại chi tiết điểm</span>
      </button>

      {/* Main Title & Subtitle */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          Tổng kết &amp; Đề xuất
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Dựa trên kết quả luyện tập vừa rồi, AVORA gợi ý các bài tập và lộ trình tiếp theo để bạn cải thiện kỹ năng.
        </p>
      </div>

      {/* 2-Column Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        
        {/* Left Card: Bài tập dành cho bạn */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#050b33]">
                Bài tập dành cho bạn
              </h2>
            </div>
            
            <p className="text-xs sm:text-sm text-[#797587] mb-6">
              Dựa trên kết quả luyện tập, AVORA gợi ý bài tập giúp bạn cải thiện hiệu quả hơn.
            </p>

            {/* Inner Recommended Practice Box */}
            <div className="bg-[#fafbff] rounded-2xl border border-[#e8ecf8] p-5 sm:p-6 mb-6">
              
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center shrink-0 mt-0.5">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#050b33] leading-snug">
                      Kiểm soát từ đệm và tốc độ nói
                    </h3>
                    <p className="text-xs text-[#797587] mt-0.5">
                      khi gặp áp lực
                    </p>
                  </div>
                </div>

                {/* Weakness Chip */}
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#f0f3ff] text-[#4d1bdb] shrink-0">
                  KHẮC PHỤC ĐIỂM YẾU
                </span>
              </div>

              {/* Meta information */}
              <div className="flex items-center gap-4 text-xs text-[#797587] my-4 pt-2 border-t border-[#f0f3ff]">
                <span>⏱ Thời lượng: 10 phút</span>
                <span>📊 Mức độ: Trung bình</span>
              </div>

              {/* Action Button */}
              <button
                id="btn-start-recommended-drill"
                onClick={() => onStartRecommendedPractice('weakness-filler-words')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-[#4d1bdb]/20 hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Bắt đầu luyện</span>
                <Play className="w-4 h-4 fill-white" />
              </button>

            </div>
          </div>

          {/* Footer Link */}
          <div className="text-center sm:text-right pt-2">
            <button
              onClick={() => onNavigate('practice-select')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4d1bdb] hover:text-[#3600ac] transition-colors cursor-pointer"
            >
              <span>Xem thêm bài tập khác</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Card: Lộ trình của bạn */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-7 h-7 rounded-lg bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#050b33]">
                Lộ trình của bạn
              </h2>
            </div>

            {/* Level status */}
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#797587]">
                CẤP ĐỘ HIỆN TẠI
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-[#4d1bdb] font-['Plus_Jakarta_Sans']">
                  Lv. {userProfile.level}
                </span>
                <span className="text-sm font-semibold text-[#555c86]">
                  - {userProfile.levelTitle}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-[#797587] font-medium mb-1.5">
                  <span>Tiến trình</span>
                  <span className="font-semibold text-[#050b33]">
                    {userProfile.xp} / {userProfile.nextLevelXp} XP
                  </span>
                </div>
                <div className="h-3 w-full bg-[#f0f3ff] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#4d1bdb] to-[#7c3aed] rounded-full transition-all duration-700"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Next in roadmap banner */}
            <div className="mt-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#797587] block mb-2.5">
                BÀI TIẾP THEO TRONG LỘ TRÌNH
              </span>

              <div
                id="next-roadmap-scenario-item"
                onClick={() => onStartRecommendedPractice('next-guest-reflex')}
                className="p-4 rounded-2xl bg-[#fafbff] border border-[#e8ecf8] hover:border-[#4d1bdb]/40 transition-all flex items-center justify-between cursor-pointer group"
              >
                <div>
                  <h4 className="text-sm font-bold text-[#050b33] group-hover:text-[#4d1bdb] transition-colors">
                    Ứng biến nâng cao với khách mời
                  </h4>
                  <p className="text-xs text-[#797587] mt-0.5">
                    Trung bình • 7 phút
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#797587] group-hover:text-[#4d1bdb] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          </div>

          {/* Footer Link */}
          <div className="text-center sm:text-right pt-6">
            <button
              onClick={() => onNavigate('roadmap')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4d1bdb] hover:text-[#3600ac] transition-colors cursor-pointer"
            >
              <span>Xem toàn bộ lộ trình</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
