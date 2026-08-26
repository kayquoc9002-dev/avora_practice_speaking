import React from 'react';
import { Trophy, Medal, Flame, Zap, Award, Sparkles, ArrowRight } from 'lucide-react';
import { LEADERBOARD_USERS } from '../data/mockData';
import { ScreenType } from '../types';

interface LeaderboardScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onNavigate }) => {
  return (
    <div className="py-6 sm:py-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#050b33] tracking-tight">
          Bảng xếp hạng danh dự
        </h1>
        <p className="text-sm text-[#555c86] mt-1.5">
          Top học viên có chuỗi luyện tập và điểm số kỹ năng cao nhất tuần này.
        </p>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 items-end">
        {/* Rank 2 */}
        <div className="order-2 md:order-1 bg-white rounded-3xl border border-[#eef2fc] p-6 text-center shadow-sm relative">
          <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center mx-auto mb-3">
            2
          </div>
          <img
            src={LEADERBOARD_USERS[1].avatar}
            alt={LEADERBOARD_USERS[1].name}
            className="w-16 h-16 rounded-full mx-auto object-cover ring-4 ring-slate-200 mb-3"
            referrerPolicy="no-referrer"
          />
          <h3 className="font-bold text-[#050b33] text-base">{LEADERBOARD_USERS[1].name}</h3>
          <span className="text-xs text-[#797587] block">{LEADERBOARD_USERS[1].level}</span>
          <div className="mt-3 px-3 py-1 bg-[#fef9c3] rounded-full inline-flex items-center gap-1 text-xs font-bold text-[#854d0e]">
            <Zap className="w-3.5 h-3.5 fill-[#eab308] text-[#eab308]" />
            {LEADERBOARD_USERS[1].xp.toLocaleString()} XP
          </div>
        </div>

        {/* Rank 1 - Champion */}
        <div className="order-1 md:order-2 bg-gradient-to-b from-[#faf5ff] to-white rounded-3xl border-2 border-[#4d1bdb] p-7 text-center shadow-lg relative -translate-y-2">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#eab308] text-white font-bold flex items-center justify-center shadow-md">
            <Trophy className="w-5 h-5 fill-white" />
          </div>
          <img
            src={LEADERBOARD_USERS[0].avatar}
            alt={LEADERBOARD_USERS[0].name}
            className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-[#4d1bdb]/30 mb-3"
            referrerPolicy="no-referrer"
          />
          <h3 className="font-extrabold text-[#050b33] text-lg">{LEADERBOARD_USERS[0].name}</h3>
          <span className="text-xs font-semibold text-[#4d1bdb] block">{LEADERBOARD_USERS[0].level}</span>
          <div className="mt-3 px-4 py-1.5 bg-[#4d1bdb] text-white rounded-full inline-flex items-center gap-1.5 text-xs font-bold shadow-md shadow-[#4d1bdb]/20">
            <Zap className="w-3.5 h-3.5 fill-current" />
            {LEADERBOARD_USERS[0].xp.toLocaleString()} XP
          </div>
        </div>

        {/* Rank 3 */}
        <div className="order-3 bg-white rounded-3xl border border-[#eef2fc] p-6 text-center shadow-sm relative">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center mx-auto mb-3">
            3
          </div>
          <img
            src={LEADERBOARD_USERS[2].avatar}
            alt={LEADERBOARD_USERS[2].name}
            className="w-16 h-16 rounded-full mx-auto object-cover ring-4 ring-amber-200 mb-3"
            referrerPolicy="no-referrer"
          />
          <h3 className="font-bold text-[#050b33] text-base">{LEADERBOARD_USERS[2].name}</h3>
          <span className="text-xs text-[#797587] block">{LEADERBOARD_USERS[2].level}</span>
          <div className="mt-3 px-3 py-1 bg-[#fef9c3] rounded-full inline-flex items-center gap-1 text-xs font-bold text-[#854d0e]">
            <Zap className="w-3.5 h-3.5 fill-[#eab308] text-[#eab308]" />
            {LEADERBOARD_USERS[2].xp.toLocaleString()} XP
          </div>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-white rounded-3xl border border-[#eef2fc] p-6 shadow-sm">
        <h3 className="text-base font-bold text-[#050b33] mb-4">Danh sách xếp hạng</h3>
        <div className="divide-y divide-[#f0f3ff]">
          {LEADERBOARD_USERS.map((user) => (
            <div
              key={user.rank}
              className={`py-3.5 px-4 rounded-xl flex items-center justify-between ${
                user.isCurrentUser ? 'bg-[#f0f3ff] border border-[#4d1bdb]/30' : 'hover:bg-[#fafbff]'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="w-6 text-center font-bold text-sm text-[#050b33]">
                  {user.rank}
                </span>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#050b33] flex items-center gap-2">
                    {user.name}
                    {user.isCurrentUser && (
                      <span className="text-[10px] bg-[#4d1bdb] text-white px-2 py-0.5 rounded-full">
                        Bạn
                      </span>
                    )}
                  </h4>
                  <span className="text-xs text-[#797587]">{user.level}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-xs font-bold text-orange-500">
                  <Flame className="w-4 h-4 fill-orange-500" />
                  <span>{user.streak} ngày</span>
                </div>
                <span className="text-sm font-extrabold text-[#4d1bdb]">
                  {user.xp.toLocaleString()} XP
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
