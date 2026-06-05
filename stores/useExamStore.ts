"use client";

import { create } from "zustand";
import { PLAN_STORAGE_KEY, REFLECTIONS_STORAGE_KEY, USER_STORAGE_KEY } from "@/lib/constants";
import { createPlan } from "@/lib/plan";
import type { Plan, Reflection, Task, User } from "@/lib/types";

interface ExamStore {
  user: User | null;
  plan: Plan | null;
  reflections: Reflection[];
  hydrated: boolean;
  hydrate: () => void;
  saveUser: (user: User) => void;
  generatePlan: () => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  addTask: (task: Omit<Task, "id" | "status"> & { status?: Task["status"] }) => void;
  reorderTask: (taskId: string, direction: "up" | "down") => void;
  saveReflection: (reflection: Omit<Reflection, "id">) => void;
}

function readStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function normalizePlan(plan: Plan | null): Plan | null {
  if (!plan) return null;
  return {
    ...plan,
    tasks: plan.tasks.map((task) => ({
      ...task,
      title: task.title === "时政网课（20分钟）" ? "时政网课" : task.title,
      status: task.status === "IN_PROGRESS" ? "TODO" : task.status,
    })),
  };
}

export const useExamStore = create<ExamStore>((set, get) => ({
  user: null,
  plan: null,
  reflections: [],
  hydrated: false,
  hydrate: () => {
    const plan = normalizePlan(readStorage<Plan>(PLAN_STORAGE_KEY));
    if (plan) writeStorage(PLAN_STORAGE_KEY, plan);
    set({
      user: readStorage<User>(USER_STORAGE_KEY),
      plan,
      reflections: readStorage<Reflection[]>(REFLECTIONS_STORAGE_KEY) ?? [],
      hydrated: true,
    });
  },
  saveUser: (user) => {
    writeStorage(USER_STORAGE_KEY, user);
    set({ user });
  },
  generatePlan: () => {
    const user = get().user;
    if (!user) return;
    const plan = createPlan(user);
    writeStorage(PLAN_STORAGE_KEY, plan);
    set({ plan });
  },
  updateTask: (task) => {
    const plan = get().plan;
    if (!plan) return;
    const nextPlan = {
      ...plan,
      tasks: plan.tasks.map((item) => (item.id === task.id ? task : item)),
    };
    writeStorage(PLAN_STORAGE_KEY, nextPlan);
    set({ plan: nextPlan });
  },
  deleteTask: (taskId) => {
    const plan = get().plan;
    if (!plan) return;
    const nextPlan = {
      ...plan,
      tasks: plan.tasks.filter((task) => task.id !== taskId),
    };
    writeStorage(PLAN_STORAGE_KEY, nextPlan);
    set({ plan: nextPlan });
  },
  addTask: (task) => {
    const plan = get().plan;
    if (!plan) return;
    const nextTask: Task = {
      ...task,
      id: `${task.date}-${crypto.randomUUID()}`,
      status: task.status ?? "TODO",
    };
    const nextPlan = {
      ...plan,
      tasks: [...plan.tasks, nextTask].sort((a, b) => a.date.localeCompare(b.date)),
    };
    writeStorage(PLAN_STORAGE_KEY, nextPlan);
    set({ plan: nextPlan });
  },
  reorderTask: (taskId, direction) => {
    const plan = get().plan;
    if (!plan) return;
    const tasks = [...plan.tasks];
    const index = tasks.findIndex((task) => task.id === taskId);
    if (index < 0) return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= tasks.length) return;
    if (tasks[index].date !== tasks[targetIndex].date) return;
    [tasks[index], tasks[targetIndex]] = [tasks[targetIndex], tasks[index]];
    const nextPlan = { ...plan, tasks };
    writeStorage(PLAN_STORAGE_KEY, nextPlan);
    set({ plan: nextPlan });
  },
  saveReflection: (reflection) => {
    const reflections = get().reflections;
    const nextReflection: Reflection = {
      ...reflection,
      id: `${reflection.date}-${crypto.randomUUID()}`,
    };
    const nextReflections = [
      nextReflection,
      ...reflections.filter((item) => item.date !== reflection.date),
    ];
    writeStorage(REFLECTIONS_STORAGE_KEY, nextReflections);
    set({ reflections: nextReflections });
  },
}));
