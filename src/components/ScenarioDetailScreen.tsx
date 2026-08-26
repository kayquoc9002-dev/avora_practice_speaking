import React, { useState } from 'react';
import { ArrowLeft, Flag, Users, Gamepad2, Award, Play, AlertTriangle, Check, Sparkles } from 'lucide-react';
import { ScenarioItem, ScreenType } from '../types';
import { SCENARIOS } from '../data/mockData';

interface ScenarioDetailScreenProps {
  currentScenarioId: string;
  onSelectScenario: (id: string) => void;
  onStartPractice: (enableEmergency: boolean) => void;
  onBack: () => void;
}

export const ScenarioDetailScreen: React.FC<ScenarioDetailScreenProps> = ({
  currentScenarioId,
  onSelectScenario,
  onStartPractice,
  onBack,
}) => {
  const [enableEmergency, setEnableEmergency] = useState(true);

  const selectedScenario: ScenarioItem =
    SCENARIOS.find((s) => s.id === currentScenarioId) || SCENARIOS[0];

  const getScenarioIcon = (index: number) => {
    switch (index % 4) {
      case 0:
        return <Flag className="w-4 h-4 text-[#4d1bdb]" />;
      case 1:
        return <Users className="w-4 h-4 text-[#4d1bdb]" />;
      case 2:
        return <Gamepad2 className="w-4 h-4 text-[#4d1bdb]" />;
      case 3:
        return <Award className="w-4 h-4 text-[#4d1bdb]" />;
      default:
        return <Flag className="w-4 h-4 text-[#4d1bdb]" />;
    }
  };

  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        id="scenario-back-btn"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#555c86] hover:text-[#4d1bdb] transition-colors mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lại</span>
      </button>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          MC sự kiện
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Chọn tình huống bạn muốn luyện tập.
        </p>
      </div>

      {/* Main Grid: Left Scenario List & Right Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* Left Column: Scenario Options */}
        <div className="lg:col-span-4 flex flex-col gap-3.5">
          {SCENARIOS.slice(0, 4).map((scenario, index) => {
            const isSelected = scenario.id === selectedScenario.id;

            return (
              <div
                key={scenario.id}
                id={`scenario-item-${scenario.id}`}
                onClick={() => onSelectScenario(scenario.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#4d1bdb] ring-2 ring-[#4d1bdb]/20 shadow-md shadow-[#4d1bdb]/10'
                    : 'bg-white border-[#eef2fc] hover:border-[#cbd5e1] hover:shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#f0f3ff]' : 'bg-[#f8faff]'
                    }`}
                  >
                    {getScenarioIcon(index)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-[#050b33] mb-1">
                      {scenario.title}
                    </h3>
                    <p className="text-xs text-[#797587] line-clamp-2 leading-relaxed mb-2.5">
                      {scenario.shortDesc}
                    </p>
                    <div className="text-[11px] font-medium text-[#797587] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4d1bdb]" />
                      <span>{scenario.difficulty} • {scenario.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Scenario Presentation & Start CTA */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#eef2fc] p-6 sm:p-8 shadow-sm">
          
          {/* Banner Photo */}
          <div className="relative h-56 sm:h-72 rounded-2xl overflow-hidden mb-6 bg-slate-900 shadow-inner">
            <img
              src={selectedScenario.bannerImage}
              alt={selectedScenario.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white">
              LIVE SIMULATION
            </div>
          </div>

          {/* Scenario Details */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#050b33] mb-3">
              {selectedScenario.title}
            </h2>
            <p className="text-sm sm:text-base text-[#555c86] leading-relaxed">
              {selectedScenario.fullDesc}
            </p>
          </div>

          {/* Skills Required Section */}
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#797587] block mb-2.5">
              KỸ NĂNG LUYỆN TẬP:
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedScenario.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#f0f3ff] text-[#4d1bdb] border border-[#e2e8f8]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Emergency Situation Card with Toggle */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#fafbff] border border-[#e8ecf8] mb-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#050b33] flex items-center gap-1.5">
                    SỰ CỐ BẤT NGỜ
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#555c86] mt-1 leading-relaxed">
                    Bật tính năng này, AVORA sẽ ngẫu nhiên tạo ra các sự cố (ví dụ: mic hỏng, khách mời đến trễ) trong quá trình bạn luyện tập để rèn khả năng ứng biến.
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                id="toggle-emergency-situation"
                onClick={() => setEnableEmergency(!enableEmergency)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  enableEmergency ? 'bg-[#4d1bdb]' : 'bg-slate-300'
                }`}
                role="switch"
                aria-checked={enableEmergency}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    enableEmergency ? 'translate-x-5' : 'translate-x-0'
                  }`}
                >
                  {enableEmergency && (
                    <Check className="w-3 h-3 text-[#4d1bdb] m-1" />
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Big CTA Button: Bắt đầu luyện tập */}
          <button
            id="btn-launch-live-practice"
            onClick={() => onStartPractice(enableEmergency)}
            className="w-full py-4 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-base font-bold rounded-2xl shadow-lg shadow-[#4d1bdb]/25 hover:shadow-xl hover:shadow-[#4d1bdb]/35 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Bắt đầu luyện tập</span>
          </button>

        </div>

      </div>
    </div>
  );
};
