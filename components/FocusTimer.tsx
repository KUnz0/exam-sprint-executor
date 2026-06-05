"use client";

import { useEffect, useState } from "react";
import type { Task } from "@/lib/types";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function FocusTimer({ task, onBack }: { task: Task; onBack: (focusedMinutes: number) => void }) {
  const initialSeconds = Math.max(1, task.estimatedDuration) * 60;
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(true);

  const finishFocus = () => {
    setRunning(false);
    const elapsedSeconds = Math.max(0, initialSeconds - seconds);
    onBack(Math.floor(elapsedSeconds / 60));
  };

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <main className="task-page task-route focus-page">
      <div className="task-page-topbar">
        <button className="back-button" type="button" onClick={finishFocus}>← 返回</button>
      </div>
      <section className="focus-hero" aria-label="专注计时器">
        <p className="eyebrow">Focus</p>
        <h2>{task.title}</h2>
        <button className="pomodoro-ring" type="button" onClick={() => setRunning((value) => !value)} aria-label={running ? "暂停专注" : "继续专注"}>
          <span className="pomodoro-time">{formatTime(seconds)}</span>
        </button>
        <div className="focus-actions">
          <button className="icon-button" type="button" onClick={() => setRunning((value) => !value)}><strong>{running ? "暂停" : "继续"}</strong></button>
          <button className="icon-button danger" type="button" onClick={finishFocus}><strong>终止</strong></button>
        </div>
      </section>
    </main>
  );
}
