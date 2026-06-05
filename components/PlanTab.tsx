"use client";

import { useMemo, useState } from "react";
import { completionRate } from "@/lib/stats";
import type { Task } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";
import { TaskEditor } from "./TaskEditor";
import { TaskList } from "./TaskList";

type PlanMode = "list" | "add";

export function PlanTab() {
  const plan = useExamStore((state) => state.plan);
  const addTask = useExamStore((state) => state.addTask);
  const [mode, setMode] = useState<PlanMode>("list");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [date, setDate] = useState(() => plan?.tasks[0]?.date ?? new Date().toISOString().slice(0, 10));
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(30);
  const [note, setNote] = useState("");

  const grouped = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const task of plan?.tasks ?? []) {
      map.set(task.date, [...(map.get(task.date) ?? []), task]);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [plan?.tasks]);
  const planRate = completionRate(plan?.tasks ?? []);
  const planRadius = 52;
  const planCircumference = 2 * Math.PI * planRadius;
  const planOffset = planCircumference * (1 - planRate / 100);

  if (!plan) return <p className="muted">暂无计划。</p>;

  if (selectedTask) return <TaskEditor task={selectedTask} onClose={() => setSelectedTask(null)} />;

  if (mode === "add") {
    return (
      <main className="task-page task-route">
        <div className="task-page-topbar">
          <button className="back-button" type="button" onClick={() => setMode("list")}>← 返回</button>
        </div>
        <section className="task-edit-panel section-stack">
          <div><p className="eyebrow">New Task</p><h2>新增任务</h2></div>
          <form className="form-grid" onSubmit={(event) => { event.preventDefault(); addTask({ date, title, estimatedDuration: duration, note }); setTitle(""); setNote(""); setMode("list"); }}>
            <div className="form-grid two">
              <label>日期<input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
              <label>预计时长<input className="input" min={1} type="number" value={duration} onChange={(event) => setDuration(Number(event.target.value))} /></label>
            </div>
            <label>任务名称<input className="input" required value={title} onChange={(event) => setTitle(event.target.value)} /></label>
            <label>备注<textarea className="textarea" value={note} onChange={(event) => setNote(event.target.value)} /></label>
            <button className="btn primary" type="submit">保存任务</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <div className="section-stack plan-list-page">
      <section className="glass-card card-pad section-stack">
        <div className="plan-heading">
          <div><p className="eyebrow">Plan</p><h2>全部计划</h2></div>
          <div className="progress-ring plan-progress-ring" aria-label={`计划完成率 ${planRate}%`}>
            <svg viewBox="0 0 128 128" role="img">
              <circle className="progress-ring-track" cx="64" cy="64" r={planRadius} />
              <circle className="progress-ring-value" cx="64" cy="64" r={planRadius} strokeDasharray={planCircumference} strokeDashoffset={planOffset} />
            </svg>
            <div className="progress-ring-label"><strong>{planRate}%</strong><span>计划完成率</span></div>
          </div>
        </div>
      </section>
      {grouped.map(([groupDate, tasks]) => (
        <section className="glass-card card-pad date-group" key={groupDate}>
          <div className="date-title">{groupDate}</div>
          <TaskList tasks={tasks} onOpen={setSelectedTask} />
        </section>
      ))}
      <div className="floating-action-bar">
        <button className="btn primary floating-add-button" type="button" onClick={() => setMode("add")}>新增任务</button>
      </div>
    </div>
  );
}
