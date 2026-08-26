import React from 'react';
import { CheckCircle2, Lock, Play, Star, Award, Sparkles, BookOpen } from 'lucide-react';
import { ScreenType } from '../types';

interface RoadmapScreenProps {
  onStartScenario: (scenarioId: string) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({
  onStartScenario,
  onNavigate,
}) => {
  const levels = [
    {
      level: 1,
      title: 'Khởi đầu tự tin',
      status: 'completed',
      xp: '300/300 XP',
      skills: ['Luyện thở hoành', 'Chuẩn hóa phát âm cơ bản', 'Giải tỏa lo âu sân khấu'],
      scenarioId: 'mc-khai-mac',
    },
    {
      level: 2,
      title: 'Làm chủ ngữ điệu & Nhịp điệu',
      status: 'completed',
      xp: '600/600 XP',
      skills: ['Nhấn nhá từ khóa', 'Kiểm soát tốc độ 120-150 từ/phút', 'Sử dụng khoảng lặng vàng'],
      scenarioId: 'mc-gioi-thieu',
    },
    {
      level: 3,
      title: 'Bản lĩnh MC & Ứng biến tình huống',
      status: 'current',
      xp: '1200/1500 XP',
      skills: ['Xử lý sự cố trễ giờ & hỏng mic', 'Loại bỏ từ đệm ừm/ờ', 'Giao lưu khán phòng 200+ người'],
      scenarioId: 'mc-khai-mac',
    },
    {
      level: 4,
      title: 'Thuyết trình truyền cảm hứng & Gọi vốn',
      status: 'locked',
      xp: '0/2500 XP',
      skills: ['Cấu trúc Pitching Series A', 'Storytelling cảm xúc', 'Thao túng ngôn ngữ cơ thể'],
      scenarioId: 'startup-series-a',
    },
    {
      level: 5,
      title: 'Bậc thầy Diễn giả & MC Đỉnh cao',
      status: 'locked',
      xp: '0/5000 XP',
      skills: ['Dẫn dắt Đại hội & Hội nghị Thượng đỉnh', 'Đàm phán truyền thông trực tiếp'],
      scenarioId: 'interview-marketing',
    },
  ];

  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          Lộ trình luyện tập
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Hệ thống đào tạo 5 cấp độ từ cơ bản đến bậc thầy MC &amp; Diễn giả chuyên nghiệp.
        </p>
      </div>

      {/* Roadmap vertical list */}
      <div className="relative border-l-2 border-[#e2e8f8] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8">
        {levels.map((lvl) => {
          const isCompleted = lvl.status === 'completed';
          const isCurrent = lvl.status === 'current';
          const isLocked = lvl.status === 'locked';

          return (
            <div key={lvl.level} className="relative">
              {/* Node indicator */}
              <div
                className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-4 border-[#f9f9ff] ${
                  isCompleted
                    ? 'bg-emerald-500 text-white'
                    : isCurrent
                    ? 'bg-[#4d1bdb] text-white ring-4 ring-[#4d1bdb]/30 animate-pulse'
                    : 'bg-slate-300 text-slate-600'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : isCurrent ? (
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </div>

              {/* Level Card */}
              <div
                className={`p-6 rounded-3xl border transition-all ${
                  isCurrent
                    ? 'bg-white border-[#4d1bdb] ring-2 ring-[#4d1bdb]/20 shadow-lg shadow-[#4d1bdb]/10'
                    : isCompleted
                    ? 'bg-white border-[#eef2fc] shadow-sm'
                    : 'bg-white/60 border-[#e2e8f8] opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#797587]">
                      CẤP ĐỘ {lvl.level}
                    </span>
                    <h3 className="text-base sm:text-xl font-bold text-[#050b33]">
                      {lvl.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-700'
                          : isCurrent
                          ? 'bg-[#f0f3ff] text-[#4d1bdb]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {lvl.xp}
                    </span>

                    {isCurrent && (
                      <button
                        onClick={() => onStartScenario(lvl.scenarioId)}
                        className="px-4 py-2 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-[#4d1bdb]/25 transition-all cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Luyện ngay</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#f8faff]">
                  <span className="text-xs font-semibold text-[#797587] block mb-2">
                    Kỹ năng cốt lõi đạt được:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {lvl.skills.map((s, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#f0f3ff] text-[#050b33] border border-[#e2e8f8]"
                      >
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
