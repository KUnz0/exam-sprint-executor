"use client";

import type { Task } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";

const statusText: Record<Task["status"], string> = {
  TODO: "待办",
  IN_PROGRESS: "待办",
  COMPLETED: "已完成",
};

export function TaskList({ tasks, onOpen }: { tasks: Task[]; onOpen: (task: Task) => void }) {
  const updateTask = useExamStore((state) => state.updateTask);

  if (tasks.length === 0) return <p className="muted">暂无任务。</p>;

  return (
    <div className="task-grid">
      {tasks.map((task) => {
        const completed = task.status === "COMPLETED";
        return (
          <article className="task-card" key={task.id} role="button" tabIndex={0} onClick={() => onOpen(task)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen(task); } }}>
            <div className="task-head">
              <div className="task-main">
                <div className={`task-title-row ${completed ? "completed" : ""}`}>
                  <button
                    className="task-check"
                    type="button"
                    aria-label={completed ? "标记为未完成" : "标记为已完成"}
                    onClick={(event) => {
                      event.stopPropagation();
                      updateTask({ ...task, status: completed ? "TODO" : "COMPLETED" });
                    }}
                  />
                  <strong>{task.title}</strong>
                </div>
                <span className="muted">{task.estimatedDuration} 分钟</span>
              </div>
              <span className={`status-pill ${completed ? "done" : task.status === "IN_PROGRESS" ? "progress" : ""}`}>{statusText[task.status]}</span>
            </div>
            {task.note ? <span className="muted">{task.note}</span> : null}
          </article>
        );
      })}
    </div>
  );
}
