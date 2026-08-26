import React, { useState } from 'react';
import { X, User, Zap, Flame, Award, Clock, Check, LogOut, LogIn } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  isLoggedIn: boolean;
  onToggleLogin: () => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ProfileAuthModal: React.FC<ProfileAuthModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  isLoggedIn,
  onToggleLogin,
  onUpdateProfile,
}) => {
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen) return null;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateProfile({ name: nameInput.trim() });
      setIsEditing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-[#eef2fc] overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#f0f3ff] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#050b33]">
            {isLoggedIn ? 'Hồ sơ học viên' : 'Đăng nhập AVORA'}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isLoggedIn ? (
          <div className="p-6">
            {/* User Avatar & Name */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-[#4d1bdb]/20"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
              </div>

              <div className="flex-1">
                {isEditing ? (
                  <form onSubmit={handleSaveName} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="px-2.5 py-1 text-sm font-bold border border-[#4d1bdb] rounded-lg focus:outline-none w-full"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1 text-xs bg-[#4d1bdb] text-white rounded-lg font-semibold"
                    >
                      Lưu
                    </button>
                  </form>
                ) : (
                  <div>
                    <h4 className="text-base font-bold text-[#050b33] flex items-center gap-2">
                      {userProfile.name}
                      <button
                        onClick={() => setIsEditing(true)}
                        className="text-[11px] text-[#4d1bdb] hover:underline font-normal cursor-pointer"
                      >
                        (Đổi tên)
                      </button>
                    </h4>
                    <span className="text-xs font-semibold text-[#4d1bdb]">
                      Cấp độ {userProfile.level} - {userProfile.levelTitle}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 bg-[#fafbff] rounded-xl border border-[#eef2fc]">
                <div className="flex items-center gap-1.5 text-xs text-[#854d0e] font-semibold mb-1">
                  <Zap className="w-4 h-4 fill-[#eab308] text-[#eab308]" />
                  <span>Điểm XP</span>
                </div>
                <span className="text-lg font-bold text-[#050b33]">
                  {userProfile.xp.toLocaleString()} XP
                </span>
              </div>

              <div className="p-3 bg-[#fafbff] rounded-xl border border-[#eef2fc]">
                <div className="flex items-center gap-1.5 text-xs text-orange-600 font-semibold mb-1">
                  <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span>Chuỗi liên tục</span>
                </div>
                <span className="text-lg font-bold text-[#050b33]">
                  {userProfile.streakDays} ngày
                </span>
              </div>

              <div className="p-3 bg-[#fafbff] rounded-xl border border-[#eef2fc]">
                <div className="flex items-center gap-1.5 text-xs text-[#555c86] font-semibold mb-1">
                  <Clock className="w-4 h-4 text-[#4d1bdb]" />
                  <span>Giờ luyện tập</span>
                </div>
                <span className="text-lg font-bold text-[#050b33]">
                  {userProfile.totalPracticeHours} giờ
                </span>
              </div>

              <div className="p-3 bg-[#fafbff] rounded-xl border border-[#eef2fc]">
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mb-1">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Điểm trung bình</span>
                </div>
                <span className="text-lg font-bold text-[#050b33]">
                  {userProfile.avgScore}/100
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-[#f0f3ff]">
              <button
                onClick={() => {
                  onToggleLogin();
                  onClose();
                }}
                className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 font-semibold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất</span>
              </button>

              <button
                onClick={onClose}
                className="px-5 py-2 bg-[#4d1bdb] hover:bg-[#3600ac] text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center mx-auto mb-4">
              <User className="w-7 h-7" />
            </div>
            <h4 className="text-base font-bold text-[#050b33] mb-1.5">
              Tham gia cộng đồng AVORA
            </h4>
            <p className="text-xs text-[#555c86] mb-6">
              Đăng nhập để lưu trữ kết quả luyện tập, theo dõi biểu đồ tiến độ và nhận đề xuất cá nhân hóa.
            </p>

            <button
              onClick={() => {
                onToggleLogin();
                onClose();
              }}
              className="w-full py-3 bg-[#4d1bdb] hover:bg-[#3600ac] text-white font-bold text-sm rounded-xl shadow-md shadow-[#4d1bdb]/25 cursor-pointer transition-all mb-3"
            >
              Đăng nhập ngay (Demo 1 chạm)
            </button>

            <button
              onClick={onClose}
              className="text-xs text-[#797587] hover:text-[#050b33] cursor-pointer"
            >
              Để sau
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
