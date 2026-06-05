import { addDays, getRemainingDays, toDateKey } from "./date";
import type { Plan, Task, User } from "./types";

function makeTask(date: string, title: string, estimatedDuration: number, index: number): Task {
  return {
    id: `${date}-${index}-${crypto.randomUUID()}`,
    date,
    title,
    estimatedDuration,
    note: "",
    status: "TODO",
  };
}

export function createPlan(user: User): Plan {
  const remainingDays = getRemainingDays(user.examDate);
  const totalDays = Math.max(1, remainingDays);
  const splitDay = Math.ceil(totalDays * 0.7);
  const today = new Date();
  const tasks: Task[] = [];

  for (let i = 0; i < totalDays; i += 1) {
    const date = toDateKey(addDays(today, i));
    const dailyTasks = remainingDays > 15 && i < splitDay
      ? [
          ["综应A网课", 60],
          ["判断推理练习（30题）", 40],
          ["时政网课", 20],
        ]
      : remainingDays > 15
        ? [
            ["职测小模考（1套）", 90],
            ["资料分析（10题）", 30],
            ["错题复盘", 20],
          ]
        : [
            ["职测小模考（1套）", 90],
            ["资料分析（10题）", 30],
            ["错题复盘", 20],
          ];

    dailyTasks.forEach(([title, duration], taskIndex) => {
      tasks.push(makeTask(date, String(title), Number(duration), taskIndex));
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    totalDays,
    tasks,
  };
}
