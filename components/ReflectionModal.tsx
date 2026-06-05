"use client";

import { useState } from "react";
import { todayKey } from "@/lib/date";
import { useExamStore } from "@/stores/useExamStore";

export function ReflectionModal({ onClose }: { onClose: () => void }) {
  const saveReflection = useExamStore((state) => state.saveReflection);
  const [learned, setLearned] = useState("");
  const [achievement, setAchievement] = useState("");
  const [improvement, setImprovement] = useState("");

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="每日复盘">
      <form
        className="modal-card section-stack"
        onSubmit={(event) => {
          event.preventDefault();
          saveReflection({ date: todayKey(), learned, achievement, improvement });
          onClose();
        }}
      >
        <div>
          <p className="eyebrow">Daily Review</p>
          <h2>每日复盘</h2>
        </div>
        <label>今天学了什么<textarea className="textarea" required value={learned} onChange={(event) => setLearned(event.target.value)} /></label>
        <label>今天最大的收获<textarea className="textarea" required value={achievement} onChange={(event) => setAchievement(event.target.value)} /></label>
        <label>明天需要加强什么<textarea className="textarea" required value={improvement} onChange={(event) => setImprovement(event.target.value)} /></label>
        <div className="actions-row">
          <button className="btn primary" type="submit">保存复盘</button>
          <button className="btn secondary" type="button" onClick={onClose}>稍后填写</button>
        </div>
      </form>
    </div>
  );
}
