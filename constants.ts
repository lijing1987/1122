import { Chapter, CourseMeta, GradingItem, Resource } from './types';

interface CourseContent {
  meta: CourseMeta;
  objective: string;
  chapters: Chapter[];
  grading: GradingItem[];
  resources: Resource[];
  footer: {
    dept: string;
    copyright: string;
    author: string;
    date: string;
  };
  ui: {
    hero: {
      objective: string;
      credits: string;
      prerequisites: string;
      scroll: string;
    };
    curriculum: {
      title: string;
      subtitle: string;
      content: string;
      requirements: string;
      focus: string;
      hours: string;
    };
    grading: {
      title: string;
      subtitle: string;
      description: string;
      details: string;
      total: string;
    };
    resources: {
      title: string;
      subtitle: string;
      note: string;
    };
  };
}

const DATA_ZH: CourseContent = {
  meta: {
    institution: "文华学院",
    name: "品牌系统与视觉识别",
    code: "21020139B",
    credits: "4.0",
    hours: "64学时 (理论48 / 实践16)",
    term: "大三 · 第六学期",
    prerequisites: ["多媒介编排设计", "数字字体创意设计", "数字矢量图形设计"]
  },
  objective: `本课程遵循 OBE（成果导向教育）理念，旨在培养学生系统性掌握品牌视觉识别体系的核心理论、设计方法与实践全流程。通过数智化设计工具的应用，学生将独立承担中小型品牌识别系统的调研、策划与设计，培养具备国际视野与社会责任感的应用型设计人才。`,
  chapters: [
    {
      id: 1,
      title: "品牌识别体系",
      hours: 4,
      content: [
        "品牌识别的定义",
        "视觉识别的核心概念与价值",
        "关键词与核心价值提炼"
      ],
      requirements: "建立“策略引导设计”思维，掌握从市场分析中提炼设计关键词的方法。",
      focus: "理解视觉背后的商业逻辑；难点在于将复杂信息转化为精准的“品牌关键词”。"
    },
    {
      id: 2,
      title: "标志设计原理与创意",
      hours: 16,
      content: [
        "标志类型、原则与趋势",
        "视觉符号转换逻辑",
        "设计冲刺工作坊 (AI辅助)",
        "规范化制图与延展测试"
      ],
      requirements: "掌握从草图到数字化的完整流程，确保标志兼具识别性、文化性与延展性。",
      focus: "抽象视觉思维与符号提炼；利用视觉隐喻深化内涵。"
    },
    {
      id: 3,
      title: "品牌基础要素系统构建",
      hours: 16,
      content: [
        "品牌色彩体系 (主色/辅助色)",
        "专用字体系统规范",
        "辅助图形设计",
        "基础系统构建实践"
      ],
      requirements: "建立统一且可延展的品牌色彩、字体与图像风格，塑造独特视觉气质。",
      focus: "建立“系统整体化”意识；难点在于辅助图形的功能性与识别力强化。"
    },
    {
      id: 4,
      title: "品牌应用系统开发",
      hours: 16,
      content: [
        "办公系统 (名片、信函)",
        "宣传物料 (海报、包装)",
        "导视系统 (指示牌)",
        "数字媒体 (UI/Social)"
      ],
      requirements: "掌握跨媒介应用规范，根据材质和场景灵活调整，保持视觉一致性。",
      focus: "科学地将基础要素应用于不同场景；强化“系统化设计”与整合能力。"
    },
    {
      id: 5,
      title: "VI 规范手册与提案",
      hours: 12,
      content: [
        "VI手册结构与版式",
        "规范化说明撰写",
        "方案审核与优化",
        "成果汇报"
      ],
      requirements: "系统化整理一学期的设计成果，具备清晰、自信的提案能力。",
      focus: "将设计成果转化为“规范体系”；从“设计者”视角切换为“提案者”视角。"
    }
  ],
  grading: [
    { name: "平时表现", value: 21, color: "#e5e5e5", description: "课堂参与、提问讨论 (30% x 70%)" },
    { name: "过程作业", value: 35, color: "#a3a3a3", description: "项目阶段性质量 (50% x 70%)" },
    { name: "考勤", value: 14, color: "#525252", description: "出勤率 (20% x 70%)" },
    { name: "期末大作业", value: 30, color: "#171717", description: "最终VI手册与汇报 (30%)" }
  ],
  resources: [
    { type: "book", title: "品牌设计及 IP 打造流程全解析", desc: "何亚龙, 2023" },
    { type: "book", title: "品牌设计全书", desc: "迈克尔·威翰逊, 2020" },
    { type: "web", title: "Behance / Pinterest", desc: "全球优秀设计案例库" },
    { type: "tool", title: "Midjourney / Stable Diffusion", desc: "AIGC 辅助创意生成" },
  ],
  footer: {
    dept: "文华学院 | 视觉传达设计",
    copyright: "© 2025 品牌系统与视觉识别课程组",
    author: "制定人：李静",
    date: "审核时间：二零二五年八月"
  },
  ui: {
    hero: {
      objective: "课程目标",
      credits: "学分/学时",
      prerequisites: "先修课程",
      scroll: "滚动"
    },
    curriculum: {
      title: "教学内容与进度",
      subtitle: "Curriculum & Schedule",
      content: "教学内容",
      requirements: "基本要求",
      focus: "重点与难点",
      hours: "学时"
    },
    grading: {
      title: "考核与评价",
      subtitle: "Assessment & Grading",
      description: "本课程采用过程性评价(70%)与终结性评价(30%)相结合的方式。强调设计全流程的参与度、规范性以及最终成果的专业呈现。",
      details: "考核细则",
      total: "总分"
    },
    resources: {
      title: "学习资源",
      subtitle: "Resources & Tools",
      note: "推荐深度学习资料"
    }
  }
};

const DATA_EN: CourseContent = {
  meta: {
    institution: "Wenhua College",
    name: "Brand System & Visual Identity",
    code: "21020139B",
    credits: "4.0",
    hours: "64 Hours (48 Theory / 16 Practice)",
    term: "Junior · 6th Semester",
    prerequisites: ["Multi-media Layout", "Digital Creative Font", "Vector Graphics"]
  },
  objective: `Based on the OBE (Outcome-Based Education) philosophy, this course aims to help students systematically master the core theories, design methods, and practical processes of brand visual identity systems. Through the application of digital and intelligent design tools, students will independently undertake the research, planning, and design of small to medium-sized brand identity systems, cultivating applied design talents with an international perspective and social responsibility.`,
  chapters: [
    {
      id: 1,
      title: "Brand Identity System",
      hours: 4,
      content: [
        "Definition of Brand Identity",
        "Core Concepts & Value of VI",
        "Keyword & Core Value Extraction"
      ],
      requirements: "Establish 'Strategy-led Design' thinking; master methods for extracting design keywords from market analysis.",
      focus: "Understanding the business logic behind visuals; converting complex info into precise 'Brand Keywords'."
    },
    {
      id: 2,
      title: "Logo Design Principles",
      hours: 16,
      content: [
        "Types, Principles & Trends",
        "Visual Symbol Transformation",
        "Design Sprint (AI Aided)",
        "Standardization & Extension Testing"
      ],
      requirements: "Master the full process from sketch to digitization; ensure logos are recognizable, cultural, and extensible.",
      focus: "Abstract visual thinking & symbol extraction; using visual metaphors to deepen meaning."
    },
    {
      id: 3,
      title: "Basic Element Construction",
      hours: 16,
      content: [
        "Brand Color System",
        "Typography System Specification",
        "Auxiliary Graphic Design",
        "System Construction Practice"
      ],
      requirements: "Establish a unified and extensible brand color, font, and image style to shape a unique visual temperament.",
      focus: "Building 'System Holistic' awareness; strengthening the functionality and recognizability of auxiliary graphics."
    },
    {
      id: 4,
      title: "Application System Dev",
      hours: 16,
      content: [
        "Office System (Cards, Letters)",
        "Promo Materials (Posters, Packaging)",
        "Signage System",
        "Digital Media (UI/Social)"
      ],
      requirements: "Master cross-media application specs; adjust flexibly based on materials/scenes while maintaining consistency.",
      focus: "Scientifically applying basic elements to different scenes; reinforcing 'Systematic Design' & integration skills."
    },
    {
      id: 5,
      title: "VI Manual & Proposal",
      hours: 12,
      content: [
        "Manual Structure & Layout",
        "Specification Writing",
        "Review & Optimization",
        "Final Presentation"
      ],
      requirements: "Systematically organize the semester's design results; possess clear and confident presentation skills.",
      focus: "Converting design results into a 'Normative System'; switching from 'Designer' to 'Presenter' perspective."
    },
  ],
  grading: [
    { name: "Performance", value: 21, color: "#e5e5e5", description: "Participation, Q&A (30% x 70%)" },
    { name: "Process Work", value: 35, color: "#a3a3a3", description: "Stage Quality (50% x 70%)" },
    { name: "Attendance", value: 14, color: "#525252", description: "Attendance Rate (20% x 70%)" },
    { name: "Final Project", value: 30, color: "#171717", description: "VI Manual & Presentation (30%)" }
  ],
  resources: [
    { type: "book", title: "Brand Design & IP Creation", desc: "He Yalong, 2023" },
    { type: "book", title: "Designing Brand Identity", desc: "Alina Wheeler, 2017" },
    { type: "web", title: "Behance / Pinterest", desc: "Global Design Case Studies" },
    { type: "tool", title: "Midjourney / Stable Diffusion", desc: "AIGC Creative Support" },
  ],
  footer: {
    dept: "Wenhua College | Visual Communication Design",
    copyright: "© 2025 Brand System & VI Course Group",
    author: "Prepared by: Li Jing",
    date: "Review Date: August 2025"
  },
  ui: {
    hero: {
      objective: "Course Objective",
      credits: "Credits/Hours",
      prerequisites: "Prerequisites",
      scroll: "SCROLL"
    },
    curriculum: {
      title: "Curriculum & Schedule",
      subtitle: "Weekly Progress",
      content: "Content",
      requirements: "Requirements",
      focus: "Key Points & Difficulties",
      hours: "Hours"
    },
    grading: {
      title: "Assessment & Grading",
      subtitle: "Evaluation Criteria",
      description: "This course combines formative assessment (70%) and summative assessment (30%). It emphasizes participation, standardization, and professional presentation of the final outcome throughout the design process.",
      details: "Criteria Details",
      total: "Total Score"
    },
    resources: {
      title: "Resources",
      subtitle: "Tools & References",
      note: "Recommended materials"
    }
  }
};

export const CONTENT = {
  zh: DATA_ZH,
  en: DATA_EN
};