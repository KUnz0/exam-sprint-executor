import { todayKey } from "./date";
import type { Reflection, Task } from "./types";

export function tasksForDate(tasks: Task[], date: string): Task[] {
  return tasks.filter((task) => task.date === date);
}

export function completionRate(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((tasks.filter((task) => task.status === "COMPLETED").length / tasks.length) * 100);
}

export function totalStats(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "COMPLETED").length;
  return {
    total,
    completed,
    rate: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function streakDays(tasks: Task[]): number {
  const dates = Array.from(new Set(tasks.map((task) => task.date))).sort().reverse();
  let streak = 0;
  for (const date of dates) {
    const daily = tasksForDate(tasks, date);
    if (daily.length > 0 && daily.every((task) => task.status === "COMPLETED")) {
      streak += 1;
    } else if (date <= todayKey()) {
      break;
    }
  }
  return streak;
}

export function yesterdayReflection(reflections: Reflection[]): Reflection | undefined {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const key = date.toISOString().slice(0, 10);
  return reflections.find((reflection) => reflection.date === key);
}
