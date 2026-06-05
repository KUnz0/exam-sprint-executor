export type TaskStatus = "TODO" | "IN_PROGRESS" | "COMPLETED";

export interface User {
  name: string;
  examName: string;
  examDate: string;
  studyHoursPerDay: number;
  strengths: string;
  weaknesses: string;
  principles: string;
}

export interface Task {
  id: string;
  date: string;
  title: string;
  estimatedDuration: number;
  focusedDuration?: number;
  note?: string;
  status: TaskStatus;
}

export interface Plan {
  generatedAt: string;
  totalDays: number;
  tasks: Task[];
}

export interface Reflection {
  id: string;
  date: string;
  learned: string;
  achievement: string;
  improvement: string;
}
