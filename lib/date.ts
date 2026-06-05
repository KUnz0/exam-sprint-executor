const DAY_MS = 24 * 60 * 60 * 1000;

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function getRemainingDays(examDate: string): number {
  if (!examDate) return 0;
  const today = startOfDay(new Date());
  const exam = startOfDay(new Date(`${examDate}T00:00:00`));
  return Math.max(0, Math.ceil((exam.getTime() - today.getTime()) / DAY_MS));
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function countdownTo(examDate: string) {
  if (!examDate) return { days: 0, hours: 0, minutes: 0 };
  const target = new Date(`${examDate}T00:00:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / DAY_MS),
    hours: Math.floor((diff % DAY_MS) / (60 * 60 * 1000)),
    minutes: Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000)),
  };
}
