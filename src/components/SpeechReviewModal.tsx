import React, { useState } from 'react';
import { X, Play, Pause, RotateCcw, Volume2, Mic, AlertCircle, CheckCircle2, Award } from 'lucide-react';
import { PracticeResult } from '../types';

interface SpeechReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: PracticeResult;
}

export const SpeechReviewModal: React.FC<SpeechReviewModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(35);

  if (!isOpen) return null;

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#eef2fc] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#f0f3ff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#050b33]">
                Bản ghi âm &amp; Phân tích lời nói
              </h3>
              <p className="text-xs text-[#797587]">
                {result.scenarioTitle} • Điểm tổng: {result.overallScore}/100
              </p>
            </div>
          </div>

          <button
            id="close-speech-review-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Player Controller Bar */}
        <div className="px-6 py-4 bg-[#f8faff] border-b border-[#f0f3ff] flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs text-[#797587]">
            <span className="font-mono">01:45</span>
            <span className="font-semibold text-[#4d1bdb]">Đoạn phát hiện từ đệm</span>
            <span className="font-mono">05:00</span>
          </div>

          {/* Progress Slider */}
          <div className="relative w-full h-2 bg-[#e2e8f8] rounded-full overflow-hidden cursor-pointer">
            <div
              className="h-full bg-[#4d1bdb] rounded-full"
              style={{ width: `${playbackProgress}%` }}
            />
          </div>

          {/* Player controls */}
          <div className="flex items-center justify-center gap-4 mt-1">
            <button
              onClick={() => setPlaybackProgress(Math.max(0, playbackProgress - 10))}
              className="p-2 text-slate-500 hover:text-[#050b33] cursor-pointer"
              title="Lùi 10s"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              id="btn-modal-play-audio"
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-[#4d1bdb] hover:bg-[#3600ac] text-white flex items-center justify-center shadow-md shadow-[#4d1bdb]/25 transition-transform cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
            </button>

            <div className="flex items-center gap-1.5 text-xs text-[#555c86]">
              <Volume2 className="w-4 h-4 text-[#4d1bdb]" />
              <span>1.0x</span>
            </div>
          </div>
        </div>

        {/* Transcript Body with Highlights */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-[#797587] pb-2 border-b border-[#f8faff]">
            <span>DÒNG THỜI GIAN LỜI NÓI (TRANSCRIPT)</span>
            <span className="text-amber-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> 2 từ đệm phát hiện
            </span>
          </div>

          {result.transcript?.map((item, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                item.speaker === 'ai'
                  ? 'bg-[#f0fdf4] border border-emerald-200 text-emerald-900 font-medium'
                  : item.hasFillerWord
                  ? 'bg-[#fffbeb] border border-amber-200 text-[#050b33]'
                  : 'bg-[#fafbff] border border-[#eef2fc] text-[#050b33]'
              }`}
            >
              <div className="flex items-center justify-between mb-1 text-[11px] font-mono text-[#797587]">
                <span className="font-bold uppercase">
                  {item.speaker === 'mc' ? '🎤 Bạn (MC)' : '🤖 AI Evaluator'}
                </span>
                <span>{item.time}</span>
              </div>

              <p>
                {item.text.split(' ').map((word, wIdx) => {
                  const isFiller = ['ờm...', 'ừ...', 'ừm', 'ờ'].includes(word.toLowerCase());
                  return isFiller ? (
                    <mark
                      key={wIdx}
                      className="bg-red-200 text-red-900 px-1 py-0.5 rounded font-bold mx-0.5 inline-block"
                    >
                      {word}
                    </mark>
                  ) : (
                    <span key={wIdx}>{word} </span>
                  );
                })}
              </p>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#f8faff] border-t border-[#f0f3ff] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-xs font-bold rounded-xl cursor-pointer transition-colors"
          >
            Đóng xem lại
          </button>
        </div>

      </div>
    </div>
  );
};
