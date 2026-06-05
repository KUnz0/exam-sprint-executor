"use client";

import { useEffect, useState } from "react";
import { countdownTo } from "@/lib/date";

export function CountdownCard({ examName, examDate, progress }: { examName: string; examDate: string; progress: number }) {
  const [countdown, setCountdown] = useState(() => countdownTo(examDate));

  useEffect(() => {
    setCountdown(countdownTo(examDate));
    const timer = window.setInterval(() => setCountdown(countdownTo(examDate)), 60 * 1000);
    return () => window.clearInterval(timer);
  }, [examDate]);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(100, Math.max(0, progress)) / 100);

  return (
    <section className="glass-card card-pad countdown-compact" aria-label="考试倒计时和今日进度">
      <div>
        <p className="eyebrow">Countdown</p>
        <h2>{examName || "考试"}</h2>
        <div className="countdown-days"><strong>{countdown.days}</strong><span>剩余天数</span></div>
      </div>
      <div className="progress-ring" aria-label={`今日完成率 ${progress}%`}>
        <svg viewBox="0 0 128 128" role="img">
          <circle className="progress-ring-track" cx="64" cy="64" r={radius} />
          <circle className="progress-ring-value" cx="64" cy="64" r={radius} strokeDasharray={circumference} strokeDashoffset={offset} />
        </svg>
        <div className="progress-ring-label"><strong>{progress}%</strong><span>今日完成率</span></div>
      </div>
    </section>
  );
}
