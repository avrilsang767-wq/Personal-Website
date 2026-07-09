import {
  Award,
  BookOpenCheck,
  Bot,
  BriefcaseBusiness,
  Code2,
  FileText,
  GraduationCap,
  Home,
  Mail,
  NotebookTabs,
  UserRound,
} from "lucide-react";

export const profile = {
  name: "Miss Ning",
  roles: ["数学教育背景", "持证教师", "AI 教育科技学习者"],
  intro:
    "我拥有数学教育相关专业背景和教师资格证，正在系统学习前端开发、React、ChatGPT、Codex 与 AI Agent，希望把扎实的教育理解与新技术结合，探索更高效、更有温度的学习方式。",
  email: "待补充邮箱",
  github: "待补充 GitHub 链接",
  wechat: "待上传微信二维码",
  avatar: "/images/avatar-placeholder.svg",
};

export const navigation = [
  { label: "首页", path: "/", icon: Home },
  { label: "个人简介", path: "/about", icon: UserRound },
  { label: "教育经历", path: "/education", icon: GraduationCap },
  { label: "专业证书", path: "/certificates", icon: Award },
  { label: "教学经历", path: "/teaching", icon: NotebookTabs },
  { label: "专业技能", path: "/skills", icon: BookOpenCheck },
  { label: "项目作品", path: "/projects", icon: BriefcaseBusiness },
  { label: "AI 历程", path: "/ai-journey", icon: Bot },
  { label: "在线简历", path: "/resume", icon: FileText },
  { label: "联系我", path: "/contact", icon: Mail },
];

export const stats = [
  { label: "教育背景", value: "数学教育", note: "师范学习与教学实践" },
  { label: "专业证书", value: "1+", note: "教师资格证已预留展示位" },
  { label: "项目作品", value: "4", note: "AI、英语、数学、个人品牌" },
  { label: "学习方向", value: "AI + 教育", note: "持续构建可展示作品集" },
];

export const focusCards = [
  { label: "专业定位", value: "AI 教育科技从业者候选人" },
  { label: "核心优势", value: "教育理解 + 技术学习 + 产品意识" },
  { label: "未来方向", value: "智能学习工具与教育产品设计" },
];

export const homeHighlights = [
  {
    title: "数学教育",
    description:
      "具备数学教育相关专业背景，关注知识结构、学习习惯、思维训练与学生长期成长。",
  },
  {
    title: "教师资格",
    description:
      "持有教师资格证，重视教学规范、课堂表达、学习反馈和教育行业的专业可信度。",
  },
  {
    title: "AI 学习",
    description:
      "持续学习 ChatGPT、Codex、AI Agent 等工具，探索 AI 在学习规划、答疑反馈和内容生成中的价值。",
  },
  {
    title: "软件开发",
    description:
      "正在学习 HTML、CSS、JavaScript、React 与 Git，把教育想法逐步转化为可体验的网站和工具。",
  },
];

export const aboutSections = [
  {
    title: "教育背景",
    body:
      "我接受过数学教育相关专业训练，系统学习课程设计、教育心理、课堂组织和教学实践等内容，形成了稳定的学科基础与教育专业意识。",
  },
  {
    title: "教学理念",
    body:
      "我相信好的教学不只是讲清知识点，更是帮助学生建立方法、信心和长期学习能力。数学学习尤其需要清晰结构、耐心反馈和可持续的练习体系。",
  },
  {
    title: "AI 学习方向",
    body:
      "我正在关注 AI 如何辅助学习计划、个性化答疑、错题整理、写作反馈和学习记录，希望未来能把 AI 工具真正用于教育场景。",
  },
  {
    title: "软件开发经历",
    body:
      "我正在学习前端开发和 React，通过搭建个人品牌网站、学习工具和作品集项目，把职业展示、教育内容和产品思维结合起来。",
  },
];

export const careerDirection =
  "我希望成长为兼具教育理解、AI 工具应用能力和软件产品意识的复合型人才，未来可以服务于教育科技产品、AI 学习工具、课程设计、用户增长或学习体验相关岗位。";

export const educationTimeline = [
  {
    time: "专业学习",
    title: "数学教育相关专业背景",
    detail:
      "系统学习数学教育理论、课程设计、教育心理学和课堂管理等课程，建立学科知识与教学方法的双重基础。",
  },
  {
    time: "师范训练",
    title: "课堂表达与教学设计训练",
    detail:
      "围绕教学目标、课堂节奏、学生理解路径和学习反馈进行训练，持续提升结构化表达和因材施教能力。",
  },
  {
    time: "实践积累",
    title: "教学实践与学生辅导",
    detail:
      "参与教学实践、家教辅导和学习规划相关工作，关注不同学生的学习差异、薄弱点和成长节奏。",
  },
  {
    time: "专业认证",
    title: "教师资格证",
    detail:
      "通过教师资格相关认证，为后续从事教育教学、教育产品和学习服务方向奠定正式、可信的专业基础。",
  },
];

export const certificates = [
  {
    title: "教师资格证",
    status: "已获得 / 待上传图片",
    description: "用于证明教育教学方向的专业资质，后续可上传正式证书照片或扫描件。",
    image: "/images/certificate-placeholder.svg",
  },
  {
    title: "普通话水平证书",
    status: "预留补充",
    description: "如已获得，可在后续阶段补充证书等级、获得时间和证书图片。",
    image: "/images/certificate-placeholder.svg",
  },
  {
    title: "英语等级证书",
    status: "预留补充",
    description: "用于展示语言学习能力和跨学科发展潜力，后续可继续完善。",
    image: "/images/certificate-placeholder.svg",
  },
];

export const teachingExperiences = [
  {
    title: "学生数学辅导",
    label: "个性化支持",
    detail:
      "根据学生基础、错题类型和学习习惯，拆解知识漏洞，设计阶段性练习和复盘路径，帮助学生形成更稳定的解题方法。",
  },
  {
    title: "课程设计与学习规划",
    label: "结构化教学",
    detail:
      "围绕教学目标、重点难点和练习节奏进行课程设计，把零散知识整理为可理解、可训练、可追踪的学习模块。",
  },
  {
    title: "家教与陪伴式学习",
    label: "长期反馈",
    detail:
      "关注学生的学习情绪、专注力和自信心，通过及时反馈和阶段总结，帮助学生建立可持续的学习习惯。",
  },
  {
    title: "教育科技方向探索",
    label: "AI + 教育",
    detail:
      "尝试用 AI 工具辅助任务拆解、资料整理、学习计划生成和学习记录，为未来教育产品实践积累场景理解。",
  },
];

export const skillGroups = [
  {
    title: "教育教学能力",
    items: ["数学知识结构梳理", "课程设计与课堂表达", "学生学习诊断", "学习规划与反馈"],
  },
  {
    title: "软件开发能力",
    items: ["HTML / CSS / JavaScript", "React 组件化开发", "Tailwind CSS 页面搭建", "Git 与项目迭代"],
  },
  {
    title: "AI 工具应用能力",
    items: ["ChatGPT 提示词与内容生成", "Codex 协作开发", "AI Agent 学习探索", "教育场景 AI 应用构思"],
  },
];

export const projects = [
  {
    title: "AI 日程助手",
    category: "AI 工具",
    description: "帮助用户通过语音输入整理每日任务，并由 AI 生成合理计划。",
    status: "概念规划",
  },
  {
    title: "英语学习网站",
    category: "学习平台",
    description: "用于单词、听力、写作训练和学习记录。",
    status: "预留开发",
  },
  {
    title: "数学学习辅助工具",
    category: "教育产品",
    description: "帮助学生整理数学知识点、错题和学习计划。",
    status: "重点方向",
  },
  {
    title: "个人品牌网站",
    category: "作品集",
    description: "展示个人经历、证书、项目和职业发展方向。",
    status: "当前项目",
  },
];

export const aiTimeline = [
  {
    time: "阶段 01",
    title: "学习 ChatGPT",
    detail: "理解 AI 对话、提示词、内容生成和学习辅助的基本方法。",
  },
  {
    time: "阶段 02",
    title: "学习 Codex 协作开发",
    detail: "通过真实项目练习需求表达、页面搭建、代码修改和问题排查。",
  },
  {
    time: "阶段 03",
    title: "学习 AI Agent",
    detail: "关注 AI 如何完成多步骤任务、资料整理、计划生成和工具协作。",
  },
  {
    time: "阶段 04",
    title: "学习 React 与前端开发",
    detail: "学习组件化开发、路由、样式系统和响应式布局，把想法做成可访问网页。",
  },
  {
    time: "阶段 05",
    title: "构建教育科技作品集",
    detail: "围绕 AI 日程、英语学习、数学辅助和个人品牌网站持续积累项目。",
  },
];

export const CodeIcon = Code2;
