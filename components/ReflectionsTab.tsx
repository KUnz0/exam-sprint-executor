"use client";

import { useExamStore } from "@/stores/useExamStore";

export function ReflectionsTab() {
  const reflections = useExamStore((state) => state.reflections);
  const sorted = [...reflections].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="glass-card card-pad section-stack">
      <div><p className="eyebrow">Reviews</p><h2>历史复盘</h2></div>
      {sorted.length === 0 ? <p className="muted">暂无复盘记录。</p> : sorted.map((reflection) => (
        <article className="task-card" key={reflection.id}>
          <div className="date-title">{reflection.date}</div>
          <p><strong>今天学了什么：</strong>{reflection.learned}</p>
          <p><strong>今天最大的收获：</strong>{reflection.achievement}</p>
          <p><strong>明天需要加强什么：</strong>{reflection.improvement}</p>
        </article>
      ))}
    </section>
  );
}
