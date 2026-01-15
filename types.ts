export enum AppView {
  HOME = 'home',
  TASKS = 'tasks',
  PARAMETERS = 'parameters',
  CHECKUPS = 'checkups',
  WELLNESS = 'wellness',
}

export enum ProfileView {
  MAIN = 'main',
  MANAGEMENT = 'management',
  REPORTS = 'reports',
  DOCTOR = 'doctor',
  ABOUT_APP = 'about_app',
  ABOUT_DR = 'about_dr',
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  time: string;
  category: 'exercise' | 'diet' | 'medication' | 'general';
  reminder?: boolean;
}

export interface HealthMetric {
  date: string;
  weight: number;
  bpSys: number;
  bpDia: number;
  sugar: number;
}

export interface Checkup {
  id: string;
  title: string;
  date: string;
  doctor: string;
  status: 'upcoming' | 'completed' | 'missed';
  reminder?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
  explanation: string;
}

export interface UserStats {
  points: number;
  badges: string[];
}