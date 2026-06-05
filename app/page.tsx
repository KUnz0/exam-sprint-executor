"use client";

import { useEffect, useState } from "react";
import { HomeTab } from "@/components/HomeTab";
import { InitForm } from "@/components/InitForm";
import { KineticBackground } from "@/components/KineticBackground";
import { PlanTab } from "@/components/PlanTab";
import { SettingsTab } from "@/components/SettingsTab";
import { useExamStore } from "@/stores/useExamStore";

type Tab = "home" | "plan" | "settings";

const tabs: Array<{ id: Tab; label: string }> = [
  { id: "home", label: "首页" },
  { id: "plan", label: "计划" },
  { id: "settings", label: "设置" },
];

export default function Page() {
  const hydrate = useExamStore((state) => state.hydrate);
  const hydrated = useExamStore((state) => state.hydrated);
  const user = useExamStore((state) => state.user);
  const plan = useExamStore((state) => state.plan);
  const [activeTab, setActiveTab] = useState<Tab>("home");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <>
        <KineticBackground />
        <div className="noise-layer" aria-hidden="true" />
        <main className="app-shell"><p className="muted">加载中...</p></main>
      </>
    );
  }

  if (!user || !plan) {
    return (
      <>
        <KineticBackground />
        <div className="noise-layer" aria-hidden="true" />
        <main className="app-shell"><InitForm /></main>
      </>
    );
  }

  return (
    <>
      <KineticBackground />
      <div className="noise-layer" aria-hidden="true" />
      <div className="app-shell">
        <header className="site-header">
          <div className="brand" aria-label="备考冲刺执行器"><span className="brand-mark">C</span><span>{user.name || "CTT"}</span></div>
          <nav className="tab-nav" aria-label="主导航">
            {tabs.map((tab) => (
              <button className={`tab-button ${activeTab === tab.id ? "active" : ""}`} key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
            ))}
          </nav>
        </header>
        {activeTab === "home" ? <HomeTab /> : null}
        {activeTab === "plan" ? <PlanTab /> : null}
        {activeTab === "settings" ? <SettingsTab /> : null}
      </div>
    </>
  );
}
