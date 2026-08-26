import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
  AlertTriangle,
  Clock,
  Radio,
  Camera,
  CameraOff,
  Sparkles,
  ChevronRight,
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import { ScenarioItem } from '../types';
import { SCENARIOS } from '../data/mockData';
import { AudioVisualizer } from './AudioVisualizer';

interface LiveSessionScreenProps {
  scenarioId: string;
  enableEmergency: boolean;
  onFinishPractice: () => void;
  onExit: () => void;
}

export const LiveSessionScreen: React.FC<LiveSessionScreenProps> = ({
  scenarioId,
  enableEmergency,
  onFinishPractice,
  onExit,
}) => {
  const scenario: ScenarioItem =
    SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  // States
  const [showScript, setShowScript] = useState(true);
  const [isAiAudioOn, setIsAiAudioOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isWebcamOn, setIsWebcamOn] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Time left: starts at 5:00 (300 seconds), runs down or simulates 03:42
  const [secondsLeft, setSecondsLeft] = useState(222); // 03:42 = 222 seconds
  const totalSeconds = 300; // 05:00

  // Emergency situation states
  const [emergencyActive, setEmergencyActive] = useState(enableEmergency);
  const [emergencyCountdown, setEmergencyCountdown] = useState(7);
  const [emergencyEvent, setEmergencyEvent] = useState(
    scenario.emergencyEvents[0] || {
      title: 'Khách mời chính đến trễ 10 phút',
      description: 'Ban tổ chức thông báo khách mời chính sẽ đến trễ 10 phút. Bạn sẽ xử lý như thế nào?',
      suggestedAction: 'Giao lưu nhanh với khán giả để duy trì năng lượng.',
    }
  );

  // Live AI feedback hints
  const [aiHint, setAiHint] = useState('Hãy nói rõ ràng, tự tin và giữ nhịp độ phù hợp nhé!');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Main session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onFinishPractice();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onFinishPractice]);

  // Emergency countdown timer
  useEffect(() => {
    let countdownInterval: NodeJS.Timeout | null = null;
    if (emergencyActive && emergencyCountdown > 0) {
      countdownInterval = setInterval(() => {
        setEmergencyCountdown((prev) => {
          if (prev <= 1) {
            setEmergencyActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (countdownInterval) clearInterval(countdownInterval);
    };
  }, [emergencyActive, emergencyCountdown]);

  // Script step progression based on time
  useEffect(() => {
    const elapsed = totalSeconds - secondsLeft;
    if (elapsed < 30) {
      setCurrentStepIndex(0);
      setAiHint('Hãy mở đầu bằng lời chào nồng nhiệt và nụ cười rạng rỡ!');
    } else if (elapsed < 60) {
      setCurrentStepIndex(1);
      setAiHint('Nêu rõ mục tiêu chương trình, giọng nói dứt khoát.');
    } else if (elapsed < 150) {
      setCurrentStepIndex(2);
      setAiHint('Nhấn mạnh tên các nhà tài trợ với sự trân trọng.');
    } else if (elapsed < 180) {
      setCurrentStepIndex(3);
      setAiHint('Chào đón diễn giả với tràng pháo tay nồng nhiệt.');
    } else {
      setCurrentStepIndex(4);
      setAiHint('Dẫn dắt chuyển ý mượt mà sang phần tiếp theo.');
    }
  }, [secondsLeft, totalSeconds]);

  // Webcam Handler
  const toggleWebcam = async () => {
    if (isWebcamOn) {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      setIsWebcamOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsWebcamOn(true);
      } catch (err) {
        console.warn('Webcam permission not granted, continuing with avatar mode', err);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const triggerNewEmergency = () => {
    const randomEvent =
      scenario.emergencyEvents[Math.floor(Math.random() * scenario.emergencyEvents.length)];
    setEmergencyEvent(randomEvent);
    setEmergencyCountdown(10);
    setEmergencyActive(true);
  };

  return (
    <div className="min-h-screen bg-[#11131a] text-slate-100 flex flex-col justify-between select-none">
      
      {/* Top Header Bar */}
      <header className="h-16 px-4 sm:px-8 border-b border-white/10 bg-[#161922]/90 backdrop-blur-md flex items-center justify-between shrink-0">
        
        {/* Left: Scenario info & Mic icon */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
            <Mic className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-white tracking-wide">
            {scenario.title}
          </span>
        </div>

        {/* Center: Countdown Timer */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] text-slate-400 font-medium tracking-wider">
            Thời gian còn lại
          </span>
          <div className="text-lg sm:text-xl font-bold tracking-tight text-white font-mono">
            {formatTime(secondsLeft)}{' '}
            <span className="text-slate-500 font-normal text-sm">/ 05:00</span>
          </div>
        </div>

        {/* Right: Live Recording Status */}
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="w-2 h-2 rounded-full bg-red-500 -ml-4" />
          <span className="text-xs font-semibold text-red-400">
            Đang ghi âm...
          </span>
          
          <button
            onClick={onExit}
            className="ml-4 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
          >
            Thoát
          </button>
        </div>
      </header>

      {/* Main Studio Arena */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Script gợi ý */}
        <div className="lg:col-span-3 bg-[#181c28]/90 rounded-2xl border border-white/08 p-5 flex flex-col justify-between shadow-xl">
          <div>
            {/* Header with toggle */}
            <div className="flex items-center justify-between pb-4 border-b border-white/08 mb-4">
              <h3 className="text-sm font-bold text-white">Script gợi ý</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Hiển thị</span>
                <button
                  id="toggle-show-script"
                  onClick={() => setShowScript(!showScript)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    showScript ? 'bg-[#4d1bdb]' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${
                      showScript ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Script timeline items */}
            {showScript ? (
              <div className="space-y-4">
                {scenario.scriptSteps.map((step, idx) => {
                  const isActive = idx === currentStepIndex;
                  return (
                    <div
                      key={idx}
                      className={`relative pl-5 text-xs transition-all ${
                        isActive
                          ? 'text-white font-medium scale-[1.02]'
                          : 'text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      {/* Status indicator dot */}
                      <span
                        className={`absolute left-0 top-1 w-2.5 h-2.5 rounded-full ${
                          isActive
                            ? 'bg-[#818cf8] ring-4 ring-[#4d1bdb]/40 animate-pulse'
                            : 'bg-slate-700'
                        }`}
                      />
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {step.time}
                      </span>
                      <p className="mt-0.5 text-xs font-semibold leading-relaxed">
                        {step.title}
                      </p>
                      {isActive && step.sampleContent && (
                        <p className="mt-1.5 p-2 rounded-lg bg-[#4d1bdb]/20 border border-[#818cf8]/30 text-[11px] text-indigo-200 italic leading-snug">
                          💡 &quot;{step.sampleContent}&quot;
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Script đã được ẩn để rèn luyện trí nhớ và phản xạ tự nhiên.
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/08 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Tiến độ kịch bản</span>
            <span className="text-indigo-400 font-semibold">
              {currentStepIndex + 1}/{scenario.scriptSteps.length}
            </span>
          </div>
        </div>

        {/* Center Column: Live Avatar & Stage Feed */}
        <div className="lg:col-span-6 flex flex-col items-center justify-between relative bg-black/40 rounded-3xl border border-white/10 p-5 sm:p-6 overflow-hidden backdrop-blur-sm shadow-2xl">
          
          {/* Top Audio Visualizer overlay */}
          <div className="w-full flex items-center justify-between mb-3 z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-slate-300 font-medium">
                AI Coach trực tiếp
              </span>
            </div>

            {/* Webcam / Stage Toggle */}
            <button
              onClick={toggleWebcam}
              className="flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/15 rounded-full text-xs text-slate-200 transition-colors cursor-pointer"
            >
              {isWebcamOn ? (
                <>
                  <CameraOff className="w-3.5 h-3.5" />
                  <span>Chế độ AI</span>
                </>
              ) : (
                <>
                  <Camera className="w-3.5 h-3.5" />
                  <span>Bật Camera của bạn</span>
                </>
              )}
            </button>
          </div>

          {/* Center Stage & AI Evaluator / Camera Feed */}
          <div className="relative w-full flex-1 min-h-[300px] flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#1c2233] to-[#0d1017]">
            
            {/* Visualizer waves above avatar */}
            <div className="absolute top-4 z-20">
              <AudioVisualizer
                isRecording={isMicOn}
                barCount={24}
                height={36}
                activeColor="#6366f1"
                theme="dark"
              />
            </div>

            {isWebcamOn ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover rounded-2xl transform scale-x-[-1]"
              />
            ) : (
              <div className="relative flex flex-col items-center justify-center">
                {/* AI Evaluator Stage Avatar */}
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-indigo-400/40 shadow-2xl shadow-indigo-500/20">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                    alt="AI Coach"
                    className="w-full h-full object-cover filter contrast-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle speaking pulse overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                {/* Simulated Wave Echo beneath Avatar */}
                <div className="mt-3">
                  <AudioVisualizer
                    isRecording={isMicOn}
                    barCount={16}
                    height={24}
                    activeColor="#a855f7"
                    theme="dark"
                  />
                </div>
              </div>
            )}

            {/* AI Real-time Coach Speech Bubble */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl text-center shadow-lg">
              <p className="text-xs sm:text-sm font-medium text-slate-100">
                {aiHint}
              </p>
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="w-full mt-5 pt-4 border-t border-white/10 flex items-center justify-around gap-3">
            
            {/* Audio Toggle */}
            <button
              id="btn-toggle-ai-sound"
              onClick={() => setIsAiAudioOn(!isAiAudioOn)}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/08 hover:bg-white/15 text-xs text-slate-300 font-medium transition-colors cursor-pointer"
            >
              {isAiAudioOn ? (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span>Âm thanh AI bật</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  <span>Âm thanh AI tắt</span>
                </>
              )}
            </button>

            {/* Main Microphone Button */}
            <button
              id="btn-toggle-live-mic"
              onClick={() => setIsMicOn(!isMicOn)}
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all cursor-pointer ${
                isMicOn
                  ? 'bg-[#4d1bdb] hover:bg-[#3600ac] text-white ring-4 ring-[#4d1bdb]/30 scale-105'
                  : 'bg-slate-700 text-slate-400'
              }`}
              title={isMicOn ? 'Tắt micro' : 'Bật micro'}
            >
              {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
            </button>

            {/* Finish Practice Button */}
            <button
              id="btn-finish-practice-session"
              onClick={onFinishPractice}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-red-500/20 text-xs text-slate-200 hover:text-red-400 font-semibold border border-white/10 hover:border-red-500/30 transition-colors cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Kết thúc nói</span>
            </button>

          </div>

        </div>

        {/* Right Column: TÌNH HUỐNG BẤT NGỜ Alert */}
        <div className="lg:col-span-3 bg-gradient-to-b from-[#24141a] to-[#1a131b] rounded-2xl border border-red-500/25 p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          
          {/* Subtle Ambient Red Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            {/* Alert Header */}
            <div className="flex items-center gap-2 text-red-400 mb-4 pb-3 border-b border-red-500/20">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-bounce" />
              <h3 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-red-400">
                TÌNH HUỐNG BẤT NGỜ
              </h3>
            </div>

            {/* Situation description */}
            <p className="text-sm font-semibold text-slate-100 leading-relaxed mb-3">
              {emergencyEvent.description}
            </p>

            <p className="text-xs text-red-300/90 font-bold mb-6">
              Bạn sẽ xử lý như thế nào?
            </p>

            {/* Big Countdown Timer */}
            <div className="text-center my-4">
              <div className="text-5xl sm:text-6xl font-black text-red-500 tracking-tight font-mono animate-pulse">
                {emergencyCountdown.toString().padStart(2, '0')}s
              </div>
              <p className="text-[11px] text-slate-400 mt-2 leading-tight">
                Sau {emergencyCountdown}s, thông báo sẽ biến mất và bạn cần tiếp tục chương trình.
              </p>
            </div>
          </div>

          {/* Action to test next emergency */}
          <div className="pt-4 border-t border-red-500/20 flex items-center justify-between">
            <button
              onClick={triggerNewEmergency}
              className="text-[11px] font-semibold text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Thử sự cố khác</span>
            </button>
            <span className="text-[10px] text-slate-400">
              Chế độ ứng biến
            </span>
          </div>

        </div>

      </main>

    </div>
  );
};
