"use client";

import { useState } from "react";
import { DEFAULT_USER } from "@/lib/constants";
import type { User } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";

export function InitForm() {
  const saveUser = useExamStore((state) => state.saveUser);
  const generatePlan = useExamStore((state) => state.generatePlan);
  const [form, setForm] = useState<User>(DEFAULT_USER);

  const update = <K extends keyof User>(key: K, value: User[K]) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <main className="hero-panel">
      <section className="glass-card card-pad">
        <p className="eyebrow">Exam Sprint</p>
        <h1>备考冲刺执行器</h1>
        <p className="muted">填写考试信息后生成本地备考计划。所有数据仅保存在当前浏览器。</p>
      </section>
      <form
        className="glass-card card-pad form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          saveUser(form);
          setTimeout(() => generatePlan(), 0);
        }}
      >
        <div className="form-grid two">
          <label>姓名<input className="input" required value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
          <label>考试名称<input className="input" required value={form.examName} onChange={(event) => update("examName", event.target.value)} /></label>
          <label>考试日期<input className="input" required type="date" value={form.examDate} onChange={(event) => update("examDate", event.target.value)} /></label>
          <label>每日可学习时长<input className="input" required min={0} step={0.5} type="number" value={form.studyHoursPerDay} onChange={(event) => update("studyHoursPerDay", Number(event.target.value))} /></label>
        </div>
        <label>优势<textarea className="textarea" value={form.strengths} onChange={(event) => update("strengths", event.target.value)} /></label>
        <label>劣势<textarea className="textarea" value={form.weaknesses} onChange={(event) => update("weaknesses", event.target.value)} /></label>
        <label>备考原则<textarea className="textarea" value={form.principles} onChange={(event) => update("principles", event.target.value)} /></label>
        <button className="btn primary" type="submit">生成备考计划</button>
      </form>
    </main>
  );
}
