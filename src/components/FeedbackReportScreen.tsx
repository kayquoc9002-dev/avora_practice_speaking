import React, { useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Eye,
  BookOpen,
  Zap,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PracticeResult } from '../types';
import { RadarChartCustom } from './RadarChartCustom';

interface FeedbackReportScreenProps {
  result: PracticeResult;
  onBack: () => void;
  onContinue: () => void;
  onOpenSpeechReview: () => void;
}

export const FeedbackReportScreen: React.FC<FeedbackReportScreenProps> = ({
  result,
  onBack,
  onContinue,
  onOpenSpeechReview,
}) => {
  useEffect(() => {
    // Fire festive confetti on reaching feedback report
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#4d1bdb', '#818cf8', '#f59e0b', '#10b981'],
      });
    } catch {
      // Ignored
    }
  }, []);

  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Navigation & Progress Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          id="btn-back-from-report"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#555c86] hover:text-[#4d1bdb] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{result.scenarioTitle}</span>
        </button>

        <span className="text-xs font-semibold text-[#797587] bg-white px-2.5 py-1 rounded-full border border-[#eef2fc]">
          1/1
        </span>
      </div>

      {/* Main Title */}
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#050b33] tracking-tight uppercase">
          AI PHẢN HỒI
        </h1>
        <p className="text-xs sm:text-sm text-[#555c86] mt-1.5">
          Đánh giá chi tiết kỹ năng và phản xạ của bạn trong tình huống vừa thực hiện.
        </p>
      </div>

      {/* Top 2 Major Metric Cards (Script vs Reflex) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Card 1: PHẢN HỒI THEO KỊCH BẢN */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#4d1bdb]" />
              <h3 className="text-xs sm:text-sm font-bold tracking-wider text-[#050b33] uppercase">
                PHẢN HỒI THEO KỊCH BẢN
              </h3>
            </div>

            {/* Score & Badge */}
            <div className="flex items-baseline gap-2.5 mb-5">
              <span className="text-4xl font-extrabold text-[#4d1bdb] font-['Plus_Jakarta_Sans']">
                {result.scriptScore}
              </span>
              <span className="text-sm font-semibold text-[#797587]">/100</span>
              <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#f0f3ff] text-[#4d1bdb]">
                Điểm khá
              </span>
            </div>

            {/* Content Split: Feedback bullets & Radar Chart */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              
              {/* Bullets */}
              <div className="sm:col-span-7 space-y-3 text-xs leading-relaxed text-[#555c86]">
                {result.scriptStrengths.map((str, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </div>
                ))}

                {result.scriptImprovements.map((imp, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[#797587]">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-red-600 font-semibold block">
                        Điểm cần cải thiện:
                      </strong>
                      <span>{imp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Radar Chart */}
              <div className="sm:col-span-5 flex items-center justify-center p-2">
                <RadarChartCustom data={result.radarScript} color="purple" size={170} />
              </div>

            </div>
          </div>
        </div>

        {/* Card 2: PHẢN XẠ THỬ THÁCH */}
        <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <h3 className="text-xs sm:text-sm font-bold tracking-wider text-[#050b33] uppercase">
                PHẢN XẠ THỬ THÁCH
              </h3>
            </div>

            {/* Score & Badge */}
            <div className="flex items-baseline gap-2.5 mb-5">
              <span className="text-4xl font-extrabold text-amber-500 font-['Plus_Jakarta_Sans']">
                {result.reflexScore}
              </span>
              <span className="text-sm font-semibold text-[#797587]">/100</span>
              <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-200">
                Điểm khá
              </span>
            </div>

            {/* Content Split: Feedback bullets & Radar Chart */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              
              {/* Bullets */}
              <div className="sm:col-span-7 space-y-3 text-xs leading-relaxed text-[#555c86]">
                {result.reflexStrengths.map((str, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </div>
                ))}

                {result.reflexImprovements.map((imp, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[#797587]">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-red-600 font-semibold block">
                        Điểm cần cải thiện:
                      </strong>
                      <span>{imp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Radar Chart */}
              <div className="sm:col-span-5 flex items-center justify-center p-2">
                <RadarChartCustom data={result.radarReflex} color="amber" size={170} />
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Middle Grid: Overall Score Donut & Breakdown Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        
        {/* Left: Overall Summary Card */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
          <h3 className="text-base font-bold text-[#050b33] mb-4">Tổng kết</h3>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 my-2">
            {/* Circular Gauge / Donut Ring */}
            <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="transparent"
                  stroke="#eef2fc"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="transparent"
                  stroke="#4d1bdb"
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - result.overallScore / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-[10px] uppercase font-bold text-[#797587] tracking-wider">
                  TỔNG ĐIỂM
                </span>
                <span className="text-3xl font-extrabold text-[#050b33] font-['Plus_Jakarta_Sans']">
                  {result.overallScore}
                </span>
                <span className="text-[10px] text-[#797587]">/100</span>
              </div>
            </div>

            {/* Description & Stat Chips */}
            <div className="flex-1 space-y-4 text-center sm:text-left">
              <p className="text-xs sm:text-[13px] text-[#555c86] leading-relaxed">
                Bạn đã hoàn thành tốt bài luyện tập! Hãy tiếp tục cải thiện các điểm cần nâng cao để đạt kết quả tốt hơn.
              </p>

              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <div className="px-3 py-2 rounded-xl bg-[#f0f3ff] border border-[#e2e8f8] flex items-center gap-2 text-xs text-[#050b33]">
                  <Clock className="w-3.5 h-3.5 text-[#4d1bdb]" />
                  <div>
                    <span className="text-[10px] text-[#797587] block uppercase font-medium">
                      THỜI GIAN HOÀN THÀNH
                    </span>
                    <strong className="font-bold">{result.durationCompleted}</strong>
                  </div>
                </div>

                <div className="px-3 py-2 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center gap-2 text-xs text-[#050b33]">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <div>
                    <span className="text-[10px] text-amber-700 block uppercase font-medium">
                      SỐ SỰ CỐ BẤT NGỜ
                    </span>
                    <strong className="font-bold">{result.emergencyCount} lần</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right: Detailed Bar Metrics Card */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-7 shadow-sm">
          <h3 className="text-base font-bold text-[#050b33] mb-4">Chi tiết điểm</h3>
          
          <div className="space-y-2.5">
            {result.scoreDetails.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#555c86] w-24 shrink-0">
                  {item.category}
                </span>

                {/* Progress bar track */}
                <div className="flex-1 h-2.5 bg-[#f0f3ff] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.score}%`,
                      backgroundColor: item.score >= 75 ? '#4d1bdb' : item.score >= 70 ? '#6366f1' : '#f59e0b',
                    }}
                  />
                </div>

                <span className="text-xs font-bold text-[#050b33] w-12 text-right shrink-0">
                  {item.score}/100
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom General Assessment & CTA Bar */}
      <div className="p-4 sm:p-5 bg-[#f8faff] rounded-2xl border border-[#e8ecf8] flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Assessment text */}
        <div className="flex items-start gap-3 flex-1">
          <div className="w-9 h-9 rounded-xl bg-[#4d1bdb] text-white flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#4d1bdb] uppercase tracking-wider">
              ĐÁNH GIÁ CHUNG KHÁ
            </h4>
            <p className="text-xs sm:text-[13px] text-[#555c86] mt-0.5 leading-relaxed">
              {result.generalFeedback}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 w-full md:w-auto shrink-0 justify-end">
          <button
            id="btn-review-speech-transcript"
            onClick={onOpenSpeechReview}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#f0f3ff] text-xs font-semibold text-[#050b33] border border-[#e2e8f8] rounded-full transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#4d1bdb]" />
            <span>Xem lại bài nói</span>
          </button>

          <button
            id="btn-continue-to-recommendations"
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#4d1bdb] hover:bg-[#3600ac] text-xs font-bold text-white rounded-full shadow-md shadow-[#4d1bdb]/25 transition-all cursor-pointer"
          >
            <span>Luyện tiếp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
