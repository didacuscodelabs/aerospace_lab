
export interface UserData {
  username: string;
  xp: number;
  level: number;
  completedLessons: string[];
  completedQuizzes: string[];
  unlockedAchievements: string[];
}

export interface Level {
  level: number;
  name: string;
  minXp: number;
}

export enum SectionType {
  THEORY = "teoria",
  EXAMPLE = "ejemplo",
  SIMULATION = "simulacion",
  QUIZ = "quiz"
}

export interface Section {
  type: SectionType;
  title: string;
  content: string;
  simulationId?: string;
  quizId?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  xp_reward: number;
  sections: Section[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
  xp_reward: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji or SVG path
}

export type View = 
  | { type: 'DASHBOARD' }
  | { type: 'MODULES' }
  | { type: 'MODULE_DETAIL', moduleId: string }
  | { type: 'LESSON', moduleId: string, lessonId: string }
  | { type: 'SIMULATORS' }
  | { type: 'ACHIEVEMENTS' }
  | { type: 'PROFILE' };
