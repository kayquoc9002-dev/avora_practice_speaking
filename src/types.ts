export type ScreenType = 
  | 'home'
  | 'practice-select'
  | 'scenario-detail'
  | 'live-session'
  | 'feedback-report'
  | 'recommendations'
  | 'analytics'
  | 'roadmap'
  | 'leaderboard'
  | 'blog';

export type CategoryId = 'mc' | 'presentation' | 'interview' | 'livestream' | 'communication';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
  popularCount?: number;
}

export interface ScenarioItem {
  id: string;
  categoryId: CategoryId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  difficulty: 'Dễ' | 'Trung bình' | 'Khó';
  audienceSize?: string;
  bannerImage: string;
  skills: string[];
  scriptSteps: {
    time: string;
    title: string;
    sampleContent?: string;
  }[];
  emergencyEvents: {
    title: string;
    description: string;
    suggestedAction: string;
  }[];
}

export interface PracticeResult {
  scenarioId: string;
  scenarioTitle: string;
  categoryName: string;
  date: string;
  overallScore: number;
  scriptScore: number;
  reflexScore: number;
  durationCompleted: string;
  emergencyCount: number;
  scriptStrengths: string[];
  scriptImprovements: string[];
  reflexStrengths: string[];
  reflexImprovements: string[];
  radarScript: {
    label: string;
    score: number;
  }[];
  radarReflex: {
    label: string;
    score: number;
  }[];
  scoreDetails: {
    category: string;
    score: number;
  }[];
  generalFeedback: string;
  transcript?: {
    time: string;
    speaker: 'mc' | 'ai';
    text: string;
    hasFillerWord?: boolean;
  }[];
}

export interface UserProfile {
  name: string;
  avatar: string;
  xp: number;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  totalPracticeHours: number;
  avgScore: number;
  rankPercentile: number;
  streakDays: number;
}
