import type { User } from "./types";

export const USER_STORAGE_KEY = "exam-planner-user";
export const PLAN_STORAGE_KEY = "exam-planner-plan";
export const REFLECTIONS_STORAGE_KEY = "exam-planner-reflections";

export const DEFAULT_USER: User = {
  name: "",
  examName: "",
  examDate: "",
  studyHoursPerDay: 4,
  strengths: "申论基础扎实\n行测底子强\n高中语文基础好\n政治理论较强\n资料分析正确率高\n理科思维灵活\n学习效率高",
  weaknesses: "综应A未系统复习\n图推较弱\n言语未专项备考\n资料分析速度偏慢\n时政储备不足\n常识薄弱",
  principles: "拒绝假努力\n不抄错题\n不堆笔记\n只做提分动作\n图推抓规律\n资料保速度\n综应重务实\n正确率优先",
};
