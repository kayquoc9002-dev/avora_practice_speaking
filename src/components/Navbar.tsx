import React from 'react';
import { Zap } from 'lucide-react';
import { ScreenType, UserProfile } from '../types';

interface NavbarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  userProfile: UserProfile;
  isLoggedIn: boolean;
  onToggleLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  userProfile,
  isLoggedIn,
  onToggleLogin,
}) => {
  const navLinks: { id: ScreenType; label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'practice-select', label: 'Luyện tập' },
    { id: 'roadmap', label: 'Lộ trình' },
    { id: 'analytics', label: 'Kết quả' },
    { id: 'leaderboard', label: 'Bảng xếp hạng' },
    { id: 'blog', label: 'Blog' },
  ];

  const isPracticeActive =
    currentScreen === 'practice-select' ||
    currentScreen === 'scenario-detail' ||
    currentScreen === 'live-session' ||
    currentScreen === 'feedback-report' ||
    currentScreen === 'recommendations';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#f0f3ff] transition-all">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <img
            src="/logo.jpg"
            alt="AVORA"
            className="w-10 h-10 rounded-full object-cover shadow-md shadow-[#4d1bdb]/10 group-hover:scale-105 transition-transform"
          />
          <span className="text-xl font-bold tracking-tight text-[#050b33] font-['Plus_Jakarta_Sans']">
            AVORA
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {navLinks.map((link) => {
            const isActive =
              currentScreen === link.id || (link.id === 'practice-select' && isPracticeActive);

            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => onNavigate(link.id)}
                className={`relative py-5 text-sm font-medium transition-colors cursor-pointer focus:outline-none ${
                  isActive
                    ? 'text-[#4d1bdb] font-semibold'
                    : 'text-[#555c86] hover:text-[#050b33]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#4d1bdb] rounded-t-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: XP Pill & Avatar or Login Button */}
        <div className="flex items-center gap-3.5">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <button
                id="user-xp-badge"
                onClick={() => onNavigate('leaderboard')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fef9c3] hover:bg-[#fef08a] border border-[#fef08a] rounded-full text-xs font-semibold text-[#854d0e] transition-colors cursor-pointer"
                title="Điểm kinh nghiệm luyện tập"
              >
                <Zap className="w-3.5 h-3.5 fill-[#eab308] text-[#eab308]" />
                <span>{userProfile.xp.toLocaleString()} XP</span>
              </button>

              <button
                id="user-profile-btn"
                onClick={onToggleLogin}
                className="relative group cursor-pointer focus:outline-none"
                title="Tài khoản cá nhân"
              >
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-[#4d1bdb]/20 group-hover:ring-[#4d1bdb] transition-all"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
              </button>
            </div>
          ) : (
            <button
              id="nav-login-btn"
              onClick={onToggleLogin}
              className="text-sm font-semibold text-[#4d1bdb] hover:text-[#3600ac] px-4 py-2 rounded-full hover:bg-[#4d1bdb]/5 transition-colors cursor-pointer"
            >
              Đăng nhập
            </button>
          )}

          {/* Mobile menu link toggle */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-practice-btn"
              onClick={() => onNavigate('practice-select')}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#4d1bdb] rounded-full"
            >
              Luyện tập
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
