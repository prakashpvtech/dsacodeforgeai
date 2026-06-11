export type TopicCategory = 
  | "Arrays" | "Strings" | "Linked Lists" | "Stacks" | "Queues"
  | "Trees" | "Graphs" | "Dynamic Programming" | "Greedy" | "Backtracking" | "Two Pointers" | "Math";

export type AIPersonality =
  | "Friendly Teacher"
  | "Strict Interviewer"
  | "Senior Engineer"
  | "FAANG Mentor"
  | "Motivational Coach"
  | "Competitive Programming Expert";

export interface TopicMastery {
  category: TopicCategory;
  masteryPercentage: number;
  problemsSolved: number;
  lastPracticed: number; // timestamp
}

export interface SpacedRepetitionItem {
  problemId: string;
  problemTitle: string;
  category: TopicCategory;
  lastReviewed: number; // timestamp
  nextReview: number; // timestamp
  interval: number; // in days
  easinessFactor: number;
  repetitions: number;
}

export interface UserPreferences {
  preferredLanguage: string;
  aiPersonality: AIPersonality;
}

export interface LearningMemoryState {
  // Core Stats
  xp: number;
  level: number;
  coins: number;
  contestRating: number;
  interviewScore: number;
  
  // Problem Stats
  problemsSolved: number;
  problemsAttempted: number;
  solvedEasy: number;
  solvedMedium: number;
  solvedHard: number;
  
  // Engagement
  currentStreak: number;
  longestStreak: number;
  completedRoadmaps: number;
  skillTreeProgress: number; // percentage
  
  // Collections
  achievements: string[]; // array of unlocked badge IDs
  savedProblems: string[];
  bookmarks: string[];
  recentActivity: Array<{ problemId: string; status: string; timestamp: number }>;
  aiMentorHistory: Array<{ problemId: string; interactionCount: number; lastInteraction: number }>;
  
  // Intelligence Engine
  topicMastery: Record<string, TopicMastery>;
  revisionQueue: Record<string, SpacedRepetitionItem>;
  learningSpeed: number; // 0 to 1 scale
  consistencyScore: number; // 0 to 100
  weakTopics: string[];
  strongTopics: string[];
  
  // Configuration
  preferences: UserPreferences;
}

export const PRISTINE_USER_STATE: LearningMemoryState = {
  xp: 0,
  level: 1,
  coins: 0,
  contestRating: 0,
  interviewScore: 0,
  problemsSolved: 0,
  problemsAttempted: 0,
  solvedEasy: 0,
  solvedMedium: 0,
  solvedHard: 0,
  currentStreak: 0,
  longestStreak: 0,
  completedRoadmaps: 0,
  skillTreeProgress: 0,
  achievements: [],
  savedProblems: [],
  bookmarks: [],
  recentActivity: [],
  aiMentorHistory: [],
  topicMastery: {},
  revisionQueue: {},
  learningSpeed: 0,
  consistencyScore: 0,
  weakTopics: [],
  strongTopics: [],
  preferences: {
    preferredLanguage: "javascript",
    aiPersonality: "Friendly Teacher",
  },
};

export type MemoryAction =
  | { type: "SOLVE_PROBLEM"; payload: { problemId: string; problemTitle: string; category: TopicCategory; difficulty: string; timeTakenSeconds: number } }
  | { type: "REVIEW_PROBLEM"; payload: { problemId: string; quality: number } } // quality 0-5
  | { type: "UPDATE_PREFERENCES"; payload: Partial<UserPreferences> }
  | { type: "LOAD_STATE"; payload: LearningMemoryState };

export interface LearningMemoryContextType {
  state: LearningMemoryState;
  dispatch: React.Dispatch<MemoryAction>;
  getDueRevisions: () => SpacedRepetitionItem[];
  getAIContextPrompt: () => string;
}
