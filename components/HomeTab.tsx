"use client";

import { useState } from "react";
import { todayKey } from "@/lib/date";
import { completionRate, tasksForDate } from "@/lib/stats";
import type { Task } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";
import { CountdownCard } from "./CountdownCard";
import { TaskEditor } from "./TaskEditor";
import { TaskList } from "./TaskList";

export function HomeTab() {
  const user = useExamStore((state) => state.user);
  const plan = useExamStore((state) => state.plan);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const tasks = plan?.tasks ?? [];
  const todayTasks = tasksForDate(tasks, todayKey());
  const todayRate = completionRate(todayTasks);

  if (!user) return null;

  return selectedTask ? (
    <TaskEditor task={selectedTask} onClose={() => setSelectedTask(null)} />
  ) : (
    <div className="section-stack">
      <CountdownCard examName={user.examName} examDate={user.examDate} progress={todayRate} />
      <section className="glass-card card-pad section-stack">
        <div><p className="eyebrow">Today</p><h2>今日任务</h2></div>
        <TaskList tasks={todayTasks} onOpen={setSelectedTask} />
      </section>
    </div>
  );
}
