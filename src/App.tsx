import React, { useState } from 'react';
import { ScreenType, CategoryId, PracticeResult, UserProfile } from './types';
import { DEFAULT_PRACTICE_RESULT, INITIAL_USER_PROFILE } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { PracticeSelectScreen } from './components/PracticeSelectScreen';
import { ScenarioDetailScreen } from './components/ScenarioDetailScreen';
import { LiveSessionScreen } from './components/LiveSessionScreen';
import { FeedbackReportScreen } from './components/FeedbackReportScreen';
import { RecommendationsScreen } from './components/RecommendationsScreen';
import { AnalyticsScreen } from './components/AnalyticsScreen';
import { RoadmapScreen } from './components/RoadmapScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { BlogScreen } from './components/BlogScreen';
import { SpeechReviewModal } from './components/SpeechReviewModal';
import { ProfileAuthModal } from './components/ProfileAuthModal';
import { InfoModal } from './components/InfoModal';

export default function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId>('mc');
  const [currentScenarioId, setCurrentScenarioId] = useState<string>('mc-khai-mac');
  const [emergencyEnabled, setEmergencyEnabled] = useState<boolean>(true);

  // User & Data States
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [practiceResult, setPracticeResult] = useState<PracticeResult>(DEFAULT_PRACTICE_RESULT);

  // Modals
  const [isSpeechReviewOpen, setIsSpeechReviewOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [infoModalData, setInfoModalData] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: '',
  });

  // Navigation handlers
  const handleNavigate = (screen: ScreenType) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setSelectedCategoryId(catId);
    handleNavigate('scenario-detail');
  };

  const handleSelectScenario = (scenarioId: string) => {
    setCurrentScenarioId(scenarioId);
    handleNavigate('scenario-detail');
  };

  const handleStartPractice = (enableEmergency: boolean) => {
    setEmergencyEnabled(enableEmergency);
    handleNavigate('live-session');
  };

  const handleFinishPractice = () => {
    // Increment XP and practice time
    setUserProfile((prev) => ({
      ...prev,
      xp: prev.xp + 50,
      totalPracticeHours: +(prev.totalPracticeHours + 0.1).toFixed(1),
    }));
    handleNavigate('feedback-report');
  };

  const handleStartRecommendedPractice = (scenarioId: string) => {
    setCurrentScenarioId(scenarioId);
    handleNavigate('scenario-detail');
  };

  const handleOpenInfoModal = (title: string, content: string) => {
    setInfoModalData({
      isOpen: true,
      title,
      content,
    });
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updated }));
  };

  // When inside the Live Practice Session, show full-screen immersion without global navbar/footer
  if (currentScreen === 'live-session') {
    return (
      <LiveSessionScreen
        scenarioId={currentScenarioId}
        enableEmergency={emergencyEnabled}
        onFinishPractice={handleFinishPractice}
        onExit={() => handleNavigate('scenario-detail')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f9f9ff] text-[#151c27]">
      {/* Top Navbar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        userProfile={userProfile}
        isLoggedIn={isLoggedIn}
        onToggleLogin={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentScreen === 'home' && (
          <HomeScreen onNavigate={handleNavigate} />
        )}

        {currentScreen === 'practice-select' && (
          <PracticeSelectScreen
            onSelectCategory={handleSelectCategory}
            onSelectScenario={handleSelectScenario}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'scenario-detail' && (
          <ScenarioDetailScreen
            currentScenarioId={currentScenarioId}
            onSelectScenario={(id) => setCurrentScenarioId(id)}
            onStartPractice={handleStartPractice}
            onBack={() => handleNavigate('practice-select')}
          />
        )}

        {currentScreen === 'feedback-report' && (
          <FeedbackReportScreen
            result={practiceResult}
            onBack={() => handleNavigate('scenario-detail')}
            onContinue={() => handleNavigate('recommendations')}
            onOpenSpeechReview={() => setIsSpeechReviewOpen(true)}
          />
        )}

        {currentScreen === 'recommendations' && (
          <RecommendationsScreen
            userProfile={userProfile}
            onBackToReport={() => handleNavigate('feedback-report')}
            onStartRecommendedPractice={handleStartRecommendedPractice}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'analytics' && (
          <AnalyticsScreen
            userProfile={userProfile}
            onNavigate={handleNavigate}
            onSelectHistoryItem={() => handleNavigate('feedback-report')}
          />
        )}

        {currentScreen === 'roadmap' && (
          <RoadmapScreen
            onStartScenario={handleStartRecommendedPractice}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'leaderboard' && (
          <LeaderboardScreen onNavigate={handleNavigate} />
        )}

        {currentScreen === 'blog' && (
          <BlogScreen onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenModal={handleOpenInfoModal} />

      {/* Modals */}
      <SpeechReviewModal
        isOpen={isSpeechReviewOpen}
        onClose={() => setIsSpeechReviewOpen(false)}
        result={practiceResult}
      />

      <ProfileAuthModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        isLoggedIn={isLoggedIn}
        onToggleLogin={() => setIsLoggedIn(!isLoggedIn)}
        onUpdateProfile={handleUpdateProfile}
      />

      <InfoModal
        isOpen={infoModalData.isOpen}
        onClose={() => setInfoModalData((prev) => ({ ...prev, isOpen: false }))}
        title={infoModalData.title}
        content={infoModalData.content}
      />
    </div>
  );
}
