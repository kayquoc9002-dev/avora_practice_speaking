import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Award,
  ChevronDown,
  ChevronRight,
  Mic,
  Monitor,
  Users,
  Video,
  ArrowRight,
  Calendar,
  Sparkles
} from 'lucide-react';
import { HISTORY_ITEMS, WEEKLY_PROGRESS_DATA } from '../data/mockData';
import { RadarChartCustom } from './RadarChartCustom';
import { ScreenType, UserProfile } from '../types';

interface AnalyticsScreenProps {
  userProfile: UserProfile;
  onNavigate: (screen: ScreenType) => void;
  onSelectHistoryItem?: (id: string) => void;
}

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({
  userProfile,
  onNavigate,
  onSelectHistoryItem,
}) => {
  const [timeFilter, setTimeFilter] = useState<'Tháng này' | 'Tuần này' | 'Tất cả'>('Tháng này');

  const radarSkillsData = [
    { label: 'Phát âm', score: 85 },
    { label: 'Tốc độ', score: 78 },
    { label: 'Ngắt nghỉ', score: 72 },
    { label: 'Ngữ điệu', score: 80 },
    { label: 'Từ đệm', score: 68 },
  ];

  const getHistoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Mic':
        return <Mic className="w-4 h-4 text-[#4d1bdb]" />;
      case 'Monitor':
        return <Monitor className="w-4 h-4 text-[#4d1bdb]" />;
      case 'Users':
        return <Users className="w-4 h-4 text-[#4d1bdb]" />;
      case 'Video':
        return <Video className="w-4 h-4 text-[#4d1bdb]" />;
      default:
        return <Mic className="w-4 h-4 text-[#4d1bdb]" />;
    }
  };

  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title & Subtitle */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          Thống kê kết quả
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Theo dõi tiến độ và cải thiện kỹ năng của bạn mỗi ngày.
        </p>
      </div>

      {/* Top 3 Summary Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-8">
        
        {/* Card 1: Tổng điểm trung bình */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#797587] mb-2">
            <span>TỔNG ĐIỂM TRUNG BÌNH</span>
            <TrendingUp className="w-4 h-4 text-[#4d1bdb]" />
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#4d1bdb] font-['Plus_Jakarta_Sans']">
              {userProfile.avgScore}
            </span>
            <span className="text-base font-semibold text-[#797587]">/100</span>
          </div>

          <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <span>↑ +5 điểm so với tuần trước</span>
          </div>
        </div>

        {/* Card 2: Tổng giờ luyện tập */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#797587] mb-2">
            <span>TỔNG GIỜ LUYỆN TẬP</span>
            <Clock className="w-4 h-4 text-[#4d1bdb]" />
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#050b33] font-['Plus_Jakarta_Sans']">
              {userProfile.totalPracticeHours}
            </span>
            <span className="text-base font-semibold text-[#797587]">giờ</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-[#f0f3ff] rounded-full overflow-hidden">
            <div className="h-full bg-[#4d1bdb] w-[65%] rounded-full" />
          </div>
        </div>

        {/* Card 3: Thứ hạng hiện tại */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#797587] mb-2">
            <span>THỨ HẠNG HIỆN TẠI</span>
            <Award className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>

          <div className="flex items-baseline gap-2 my-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#050b33] font-['Plus_Jakarta_Sans']">
              Top {userProfile.rankPercentile}%
            </span>
          </div>

          <div className="text-xs text-[#555c86] font-medium">
            {userProfile.levelTitle} Level
          </div>
        </div>

      </div>

      {/* Middle Row: Tiến độ theo tuần (Area/Line Chart) & Chi tiết kỹ năng (Radar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Left: Tiến độ theo tuần Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base sm:text-lg font-bold text-[#050b33]">
              Tiến độ theo tuần
            </h3>

            {/* Filter */}
            <div className="relative">
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as 'Tháng này' | 'Tuần này' | 'Tất cả')}
                className="appearance-none bg-[#f8faff] border border-[#e2e8f8] rounded-xl px-3 py-1.5 pr-8 text-xs font-semibold text-[#050b33] focus:outline-none cursor-pointer"
              >
                <option value="Tháng này">Tháng này</option>
                <option value="Tuần này">Tuần này</option>
                <option value="Tất cả">Tất cả</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#797587] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* SVG Area Chart */}
          <div className="w-full h-64 relative flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="purpleAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4d1bdb" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4d1bdb" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              {[0, 25, 50, 75, 100].map((val) => {
                const y = 180 - (val / 100) * 150;
                return (
                  <g key={val}>
                    <line x1="40" y1={y} x2="490" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                    <text x="15" y={y + 4} className="text-[10px] fill-[#94a3b8] font-sans">
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Area fill */}
              {/* Coordinates: T1 (60, 180 - 25*1.5=142.5), T2 (180, 180 - 45*1.5=112.5), T3 (320, 180 - 65*1.5=82.5), T4 (460, 180 - 78*1.5=63) */}
              <polygon
                points="60,180 60,142.5 180,112.5 320,82.5 460,63 460,180"
                fill="url(#purpleAreaGrad)"
              />

              {/* Line path */}
              <polyline
                points="60,142.5 180,112.5 320,82.5 460,63"
                fill="none"
                stroke="#4d1bdb"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data points */}
              {[
                { x: 60, y: 142.5, score: 25 },
                { x: 180, y: 112.5, score: 45 },
                { x: 320, y: 82.5, score: 65 },
                { x: 460, y: 63, score: 78 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#4d1bdb" stroke="#ffffff" strokeWidth="2" />
                </g>
              ))}

              {/* X Axis labels */}
              <text x="60" y="195" textAnchor="middle" className="text-[11px] fill-[#64748b] font-medium">T1</text>
              <text x="180" y="195" textAnchor="middle" className="text-[11px] fill-[#64748b] font-medium">T2</text>
              <text x="320" y="195" textAnchor="middle" className="text-[11px] fill-[#64748b] font-medium">T3</text>
              <text x="460" y="195" textAnchor="middle" className="text-[11px] fill-[#64748b] font-medium">T4</text>
            </svg>
          </div>
        </div>

        {/* Right: Chi tiết kỹ năng Radar & Legend */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <h3 className="text-base sm:text-lg font-bold text-[#050b33] mb-2">
            Chi tiết kỹ năng
          </h3>

          <div className="flex items-center justify-center my-2">
            <RadarChartCustom data={radarSkillsData} color="purple" size={190} />
          </div>

          <div className="space-y-2 pt-2 border-t border-[#f0f3ff]">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-[#555c86]">
                <span className="w-2 h-2 rounded-full bg-[#4d1bdb]" />
                <span>Phát âm</span>
              </span>
              <strong className="text-[#050b33]">85/100</strong>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-[#555c86]">
                <span className="w-2 h-2 rounded-full bg-[#4d1bdb]" />
                <span>Tốc độ nói</span>
              </span>
              <strong className="text-[#050b33]">78/100</strong>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-[#555c86]">
                <span className="w-2 h-2 rounded-full bg-[#4d1bdb]" />
                <span>Ngắt nghỉ</span>
              </span>
              <strong className="text-[#050b33]">72/100</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Section: Lịch sử luyện tập */}
      <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base sm:text-lg font-bold text-[#050b33]">
            Lịch sử luyện tập
          </h3>
          <button
            onClick={() => onNavigate('practice-select')}
            className="text-xs sm:text-sm font-semibold text-[#4d1bdb] hover:text-[#3600ac] flex items-center gap-1 cursor-pointer"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="divide-y divide-[#f0f3ff]">
          {HISTORY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate('feedback-report')}
              className="py-4 flex items-center justify-between hover:bg-[#fafbff] -mx-4 px-4 rounded-xl transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#f0f3ff] flex items-center justify-center text-[#4d1bdb] shrink-0">
                  {getHistoryIcon(item.icon)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#050b33] group-hover:text-[#4d1bdb] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#797587] mt-0.5">
                    {item.category} • {item.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-base font-bold text-[#050b33] block">
                    {item.score}
                  </span>
                  <span className="text-[10px] text-[#797587] uppercase font-medium">
                    Điểm số
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#797587] group-hover:text-[#4d1bdb] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
