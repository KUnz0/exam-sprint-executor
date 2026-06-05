"use client";

import { useState } from "react";
import type { Task } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";
import { FocusTimer } from "./FocusTimer";

type ViewMode = "detail" | "edit" | "focus";

const statusText: Record<Task["status"], string> = {
  TODO: "待办",
  IN_PROGRESS: "待办",
  COMPLETED: "已完成",
};

export function TaskEditor({ task, onClose }: { task: Task; onClose: () => void }) {
  const updateTask = useExamStore((state) => state.updateTask);
  const deleteTask = useExamStore((state) => state.deleteTask);
  const [form, setForm] = useState<Task>({ ...task, status: task.status === "COMPLETED" ? "COMPLETED" : "TODO" });
  const [mode, setMode] = useState<ViewMode>("detail");

  const save = () => {
    updateTask(form);
    setMode("detail");
  };

  const toggleComplete = () => {
    const nextTask: Task = { ...form, status: form.status === "COMPLETED" ? "TODO" : "COMPLETED" };
    setForm(nextTask);
    updateTask(nextTask);
    if (nextTask.status === "COMPLETED") onClose();
  };

  const handleFocusBack = (focusedMinutes: number) => {
    const nextTask = {
      ...form,
      focusedDuration: (form.focusedDuration ?? 0) + focusedMinutes,
    };
    setForm(nextTask);
    updateTask(nextTask);
    setMode("detail");
  };

  if (mode === "focus") {
    return <FocusTimer task={form} onBack={handleFocusBack} />;
  }

  return (
    <main className="task-page task-route" aria-label={mode === "edit" ? "编辑任务" : "任务详情"}>
      <div className="task-page-topbar">
        <button className="back-button" type="button" onClick={mode === "edit" ? () => setMode("detail") : onClose}>← 返回</button>
      </div>

      {mode === "edit" ? (
        <section className="task-edit-panel section-stack">
          <div>
            <p className="eyebrow">Edit Task</p>
            <h2>编辑任务</h2>
          </div>
          <div className="form-grid">
            <label>任务名称<input className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
            <label>预计时长（分钟）<input className="input" min={1} type="number" value={form.estimatedDuration} onChange={(event) => setForm({ ...form, estimatedDuration: Number(event.target.value) })} /></label>
            <label>备注<textarea className="textarea" value={form.note ?? ""} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label>
          </div>
          <button className="btn primary" type="button" onClick={save}>保存任务</button>
        </section>
      ) : (
        <section className="task-detail-panel section-stack">
          <div className="task-detail-heading">
            <p className="eyebrow">Task Detail</p>
            <h1>{form.title}</h1>
            <p className="muted">专注一次，只做一个提分动作。</p>
          </div>

          {form.status !== "COMPLETED" ? (
            <button className="focus-start-button" type="button" onClick={() => setMode("focus")} aria-label="开始专注">
              <strong>开始专注</strong>
            </button>
          ) : null}

          <div className="task-meta-grid">
            <div className="task-meta-card"><span>{form.status === "COMPLETED" ? "总专注时长" : "状态"}</span><strong>{form.status === "COMPLETED" ? `${form.focusedDuration ?? 0} 分钟` : statusText[form.status]}</strong></div>
            <div className="task-meta-card"><span>预计时长</span><strong>{form.estimatedDuration} 分钟</strong></div>
          </div>
          {form.note ? <p className="task-note muted">{form.note}</p> : null}

          <div className="mobile-action-grid">
            <button className="icon-button" type="button" onClick={() => setMode("edit")}>
              <svg className="icon-line" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
              <strong>编辑任务</strong>
            </button>
            <button className="icon-button primary" type="button" onClick={toggleComplete}>
              {form.status === "COMPLETED" ? (
                <svg className="icon-line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
              ) : (
                <svg className="icon-line" viewBox="0 0 24 24" aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg>
              )}
              <strong>{form.status === "COMPLETED" ? "取消完成" : "完成任务"}</strong>
            </button>
            <button className="icon-button danger" type="button" onClick={() => { deleteTask(task.id); onClose(); }}>
              <svg className="icon-line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></svg>
              <strong>删除任务</strong>
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
