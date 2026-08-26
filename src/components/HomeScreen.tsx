import React, { useState } from 'react';
import { Mic, ArrowRight, Bot, Activity, Sliders, Star, Play, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { ScreenType } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  const togglePlayDemo = () => {
    setIsPlayingDemo(!isPlayingDemo);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex flex-col justify-center py-10 lg:py-16 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start z-10">
            {/* Tag / Eyebrow */}
            <span className="text-xs font-bold uppercase tracking-wider text-[#4d1bdb] mb-3">
              RÈN LỜI NÓI
            </span>

            {/* Display Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#050b33] leading-[1.12] tracking-tight mb-5">
              Tôi luyện <br />
              <span className="bg-gradient-to-r from-[#4d1bdb] to-[#7c3aed] bg-clip-text text-transparent underline decoration-[#4d1bdb]/30 decoration-wavy">
                bản lĩnh
              </span>
            </h1>

            {/* Body Description */}
            <p className="text-base sm:text-lg text-[#555c86] leading-relaxed max-w-xl mb-8">
              Luyện kỹ năng MC, thuyết trình và giao tiếp cùng AI – mọi lúc, mọi nơi. Khai phá tiềm năng ngôn ngữ của bạn với môi trường thực hành ảo thông minh.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                id="hero-start-practice-btn"
                onClick={() => onNavigate('practice-select')}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-base font-semibold rounded-full shadow-lg shadow-[#4d1bdb]/25 hover:shadow-xl hover:shadow-[#4d1bdb]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <Mic className="w-5 h-5 text-white" />
                <span>Bắt đầu luyện tập</span>
                <ArrowRight className="w-4 h-4 text-white ml-0.5" />
              </button>

              <button
                id="hero-learn-more-btn"
                onClick={() => onNavigate('roadmap')}
                className="px-6 py-3.5 text-base font-semibold text-[#050b33] hover:text-[#4d1bdb] bg-transparent hover:bg-[#4d1bdb]/5 rounded-full transition-colors cursor-pointer"
              >
                Tìm hiểu thêm
              </button>
            </div>

            {/* 3 Value Proposition Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
              {/* Card 1 */}
              <div className="p-4 bg-white rounded-2xl border border-[#f0f3ff] shadow-sm hover:shadow-md transition-shadow flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#050b33]">AI tương tác</h4>
                  <p className="text-xs text-[#797587] mt-0.5">Mô phỏng như thực tế</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-4 bg-white rounded-2xl border border-[#f0f3ff] shadow-sm hover:shadow-md transition-shadow flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#050b33]">Phản hồi chi tiết</h4>
                  <p className="text-xs text-[#797587] mt-0.5">Đánh giá giọng nói</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-4 bg-white rounded-2xl border border-[#f0f3ff] shadow-sm hover:shadow-md transition-shadow flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center shrink-0">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#050b33]">Cá nhân hóa</h4>
                  <p className="text-xs text-[#797587] mt-0.5">Lộ trình phù hợp</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Stage Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Ambient Backlight Glow */}
            <div className="absolute w-[420px] h-[420px] bg-gradient-to-tr from-[#c6ccfd]/60 to-[#e6deff]/40 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none" />

            {/* Main Stage Frame Card */}
            <div className="relative w-full max-w-[520px] bg-gradient-to-b from-[#ffffff] to-[#f6f8fe] p-4 sm:p-6 rounded-[28px] border border-[#e8ecf8] shadow-2xl shadow-[#050b33]/08">
              
              {/* Floating Top-Right Star Badge */}
              <div className="absolute -top-3.5 -right-3.5 w-12 h-12 bg-white rounded-2xl shadow-lg border border-[#eef2ff] flex items-center justify-center text-[#7c3aed] rotate-12 hover:rotate-0 transition-transform">
                <Star className="w-6 h-6 fill-[#7c3aed]" />
              </div>

              {/* Inner Mini Simulated Window */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#edf1fb] shadow-sm">
                
                {/* Header in simulated app */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#f1f4fc] mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-3.5" />
                    <span className="text-xs font-bold text-emerald-600 tracking-wide uppercase">
                      AI ĐANG NGHE
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#797587]">
                    Trang chủ - AVORA
                  </span>
                </div>

                {/* Simulated Waveform & Orb Visualizer */}
                <div className="relative bg-gradient-to-b from-[#f9faff] to-[#eef2ff] rounded-xl p-6 flex flex-col items-center justify-center overflow-hidden min-h-[170px] border border-[#e5eafd]">
                  {/* Subtle Soundwave Ring Artwork */}
                  <div className="relative flex items-center justify-center my-2">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-tr from-[#4d1bdb] to-[#a855f7] flex items-center justify-center shadow-lg shadow-[#4d1bdb]/30 ${isPlayingDemo ? 'scale-110' : ''} transition-transform duration-300`}>
                      <Volume2 className="w-8 h-8 text-white animate-pulse" />
                    </div>

                    {/* Animated Ripple Waves */}
                    <div className="absolute inset-0 -m-3 rounded-full border border-[#4d1bdb]/30 animate-ping pointer-events-none" />
                    <div className="absolute inset-0 -m-6 rounded-full border border-[#7c3aed]/20 pointer-events-none" />
                  </div>

                  {/* Dynamic Sound Wave Bars */}
                  <div className="flex items-center gap-1 mt-3">
                    {[12, 28, 45, 75, 90, 60, 85, 95, 70, 40, 65, 80, 50, 30, 15].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-1 bg-[#4d1bdb] rounded-full transition-all duration-150"
                        style={{
                          height: isPlayingDemo ? `${Math.max(10, (h * Math.random() + 20))}%` : `${h * 0.35}px`,
                          opacity: idx % 2 === 0 ? 0.9 : 0.6,
                        }}
                      />
                    ))}
                  </div>

                  <p className="text-xs text-[#555c86] font-medium mt-3 text-center">
                    &quot;Xin nồng nhiệt chào mừng quý vị đại biểu...&quot;
                  </p>
                </div>

                {/* Bottom Highlight Score Card: 95 Phát âm xuất sắc */}
                <div className="mt-4 p-3.5 bg-gradient-to-r from-[#f5f3ff] to-[#f8faff] rounded-xl border border-[#e6deff] flex items-center gap-4">
                  <div className="text-3xl font-extrabold text-[#4d1bdb] pl-1 font-['Plus_Jakarta_Sans']">
                    95
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs sm:text-sm font-bold text-[#050b33]">
                        Phát âm xuất sắc!
                      </h4>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-xs text-[#555c86] mt-0.5">
                      Nhấn nhá tốt, nhịp độ vừa phải.
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('scenario-detail')}
                    className="p-2 rounded-lg bg-white hover:bg-[#4d1bdb] text-[#4d1bdb] hover:text-white border border-[#e2e8f8] shadow-sm transition-colors text-xs font-semibold cursor-pointer shrink-0"
                    title="Thử ngay"
                  >
                    Thử ngay
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
