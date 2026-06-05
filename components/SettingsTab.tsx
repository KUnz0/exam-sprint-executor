"use client";

import { useEffect, useState } from "react";
import { DEFAULT_USER } from "@/lib/constants";
import type { User } from "@/lib/types";
import { useExamStore } from "@/stores/useExamStore";

export function SettingsTab() {
  const user = useExamStore((state) => state.user);
  const saveUser = useExamStore((state) => state.saveUser);
  const [form, setForm] = useState<User>(user ?? DEFAULT_USER);

  useEffect(() => {
    setForm(user ?? DEFAULT_USER);
  }, [user]);

  const update = <K extends keyof User>(key: K, value: User[K]) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <form className="glass-card card-pad form-grid" onSubmit={(event) => { event.preventDefault(); saveUser(form); }}>
      <div><p className="eyebrow">Settings</p><h2>用户信息</h2></div>
      <div className="form-grid two">
        <label>姓名<input className="input" required value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>考试名称<input className="input" required value={form.examName} onChange={(event) => update("examName", event.target.value)} /></label>
        <label>考试日期<input className="input" required type="date" value={form.examDate} onChange={(event) => update("examDate", event.target.value)} /></label>
        <label>每日学习时长<input className="input" min={0} step={0.5} type="number" value={form.studyHoursPerDay} onChange={(event) => update("studyHoursPerDay", Number(event.target.value))} /></label>
      </div>
      <label>优势<textarea className="textarea" value={form.strengths} onChange={(event) => update("strengths", event.target.value)} /></label>
      <label>劣势<textarea className="textarea" value={form.weaknesses} onChange={(event) => update("weaknesses", event.target.value)} /></label>
      <label>备考原则<textarea className="textarea" value={form.principles} onChange={(event) => update("principles", event.target.value)} /></label>
      <button className="btn primary" type="submit">保存</button>
    </form>
  );
}
