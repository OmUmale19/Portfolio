export type FileId =
  | "home.tsx"
  | "about.tsx"
  | "projects.tsx"
  | "skills.json"
  | "contact.tsx"
  | "competitive.tsx";

export type ProjectCategory = "Agentic AI" | "Full Stack" | "AI & ML" | "Systems & Backend" | "Frontend & Tools" | (string & {});

export type Project = {
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  icon?: string;
  image?: string;
  description: string;
  status?: string;
  date?: string;
  statsLabel1?: string;
  statsVal1?: string;
  statsLabel2?: string;
  statsVal2?: string;
  statsLabel3?: string;
  statsVal3?: string;
  techAvatarList?: string[];
  keyFeatures?: string[];
  stack: string[];
  metric: string;
  github?: string;
  demo?: string;
  href?: string;
  gradient: string;
};

export const fileOrder: FileId[] = [
  "home.tsx",
  "about.tsx",
  "projects.tsx",
  "skills.json",
  "contact.tsx",
  "competitive.tsx",
];

export const sidebarGroups = [
  {
    label: "portfolio",
    items: fileOrder,
  },
];

export const hero = {
  name: "Om Umale",
  role: "Full-Stack Developer",
  tagline:
    "I build polished web experiences that feel fast, intuitive, and memorable.",
  description:
    "I'm a Software Engineer and recent graduate from Vishwakarma Institute of Technology, Pune. I enjoy building full-stack applications, AI-powered tools, and scalable systems that solve real-world problems. With experience across modern web technologies, backend development, and AI, I focus on creating products that are fast, reliable, and genuinely useful.",
  primaryCta: {
    label: "View Projects",
    target: "projects.tsx" as FileId,
  },
  secondaryCta: {
    label: "Contact Me",
    target: "contact.tsx" as FileId,
  },
};

export type RatingPoint = {
  contestName: string;
  date: string;
  rating: number;
  rank: number;
  change?: number;
};

export type PlatformId = "leetcode" | "codechef" | "codeforces";

export type PlatformRatingData = {
  id: PlatformId;
  name: string;
  color: string;
  currentRating: number;
  maxRating: number;
  badge: string;
  history: RatingPoint[];
};

export const ratingHistories: Record<PlatformId, PlatformRatingData> = {
  leetcode: {
    id: "leetcode",
    name: "LeetCode",
    color: "#e3b341",
    currentRating: 1959,
    maxRating: 1960,
    badge: "Knight",
    history: [
      { contestName: "Weekly Contest 380", date: "15 Jan 2025", rating: 1480, rank: 9230, change: 0 },
      { contestName: "Biweekly Contest 122", date: "28 Jan 2025", rating: 1410, rank: 11400, change: -70 },
      { contestName: "Weekly Contest 384", date: "11 Feb 2025", rating: 1425, rank: 8900, change: 15 },
      { contestName: "Biweekly Contest 124", date: "25 Feb 2025", rating: 1395, rank: 12100, change: -30 },
      { contestName: "Weekly Contest 388", date: "10 Mar 2025", rating: 1445, rank: 7800, change: 50 },
      { contestName: "Biweekly Contest 127", date: "30 Mar 2025", rating: 1540, rank: 5100, change: 95 },
      { contestName: "Weekly Contest 392", date: "14 Apr 2025", rating: 1590, rank: 4200, change: 50 },
      { contestName: "Biweekly Contest 130", date: "04 May 2025", rating: 1630, rank: 3800, change: 40 },
      { contestName: "Weekly Contest 397", date: "19 May 2025", rating: 1645, rank: 3500, change: 15 },
      { contestName: "Biweekly Contest 132", date: "08 Jun 2025", rating: 1690, rank: 2900, change: 45 },
      { contestName: "Weekly Contest 401", date: "23 Jun 2025", rating: 1670, rank: 4100, change: -20 },
      { contestName: "Biweekly Contest 134", date: "07 Jul 2025", rating: 1695, rank: 2750, change: 25 },
      { contestName: "Weekly Contest 405", date: "21 Jul 2025", rating: 1680, rank: 3400, change: -15 },
      { contestName: "Biweekly Contest 136", date: "04 Aug 2025", rating: 1715, rank: 2400, change: 35 },
      { contestName: "Weekly Contest 409", date: "18 Aug 2025", rating: 1700, rank: 2900, change: -15 },
      { contestName: "Biweekly Contest 139", date: "07 Sep 2025", rating: 1730, rank: 2100, change: 30 },
      { contestName: "Weekly Contest 414", date: "22 Sep 2025", rating: 1765, rank: 1850, change: 35 },
      { contestName: "Biweekly Contest 141", date: "12 Oct 2025", rating: 1800, rank: 1500, change: 35 },
      { contestName: "Weekly Contest 420", date: "03 Nov 2025", rating: 1870, rank: 1200, change: 70 },
      { contestName: "Biweekly Contest 145", date: "24 Nov 2025", rating: 1895, rank: 980, change: 25 },
      { contestName: "Weekly Contest 427", date: "15 Dec 2025", rating: 1905, rank: 890, change: 10 },
      { contestName: "Biweekly Contest 149", date: "11 Jan 2026", rating: 1885, rank: 1450, change: -20 },
      { contestName: "Weekly Contest 433", date: "01 Feb 2026", rating: 1925, rank: 720, change: 40 },
      { contestName: "Biweekly Contest 152", date: "22 Feb 2026", rating: 1915, rank: 890, change: -10 },
      { contestName: "Weekly Contest 438", date: "15 Mar 2026", rating: 1948, rank: 590, change: 33 },
      { contestName: "Biweekly Contest 156", date: "05 Apr 2026", rating: 1935, rank: 780, change: -13 },
      { contestName: "Weekly Contest 442", date: "26 Apr 2026", rating: 1960, rank: 480, change: 25 },
      { contestName: "Biweekly Contest 160", date: "17 May 2026", rating: 1945, rank: 650, change: -15 },
      { contestName: "Weekly Contest 446", date: "07 Jun 2026", rating: 1955, rank: 510, change: 10 },
      { contestName: "Biweekly Contest 186", date: "04 Jul 2026", rating: 1930, rank: 6845, change: -25 },
      { contestName: "Weekly Contest 450", date: "18 Jul 2026", rating: 1959, rank: 420, change: 29 },
    ],
  },
  codechef: {
    id: "codechef",
    name: "CodeChef",
    color: "#ff7b72",
    currentRating: 1695,
    maxRating: 1695,
    badge: "3-Star Coder",
    history: [
      { contestName: "Starters 140", date: "10 Jan 2025", rating: 1250, rank: 4500, change: 0 },
      { contestName: "Starters 145", date: "15 Feb 2025", rating: 1310, rank: 3200, change: 60 },
      { contestName: "Starters 150", date: "20 Mar 2025", rating: 1385, rank: 2400, change: 75 },
      { contestName: "Starters 155", date: "25 Apr 2025", rating: 1440, rank: 1800, change: 55 },
      { contestName: "Starters 160", date: "30 May 2025", rating: 1420, rank: 2900, change: -20 },
      { contestName: "Starters 165", date: "05 Jul 2025", rating: 1495, rank: 1500, change: 75 },
      { contestName: "Starters 170", date: "10 Aug 2025", rating: 1540, rank: 1200, change: 45 },
      { contestName: "Starters 175", date: "15 Sep 2025", rating: 1585, rank: 950, change: 45 },
      { contestName: "Starters 180", date: "20 Oct 2025", rating: 1570, rank: 1350, change: -15 },
      { contestName: "Starters 185", date: "25 Nov 2025", rating: 1625, rank: 820, change: 55 },
      { contestName: "Starters 188", date: "15 Jan 2026", rating: 1650, rank: 740, change: 25 },
      { contestName: "Starters 190", date: "20 Mar 2026", rating: 1640, rank: 910, change: -10 },
      { contestName: "Starters 192 (Div 2)", date: "12 Jun 2026", rating: 1695, rank: 675, change: 55 },
    ],
  },
  codeforces: {
    id: "codeforces",
    name: "Codeforces",
    color: "#4fc1ff",
    currentRating: 1342,
    maxRating: 1342,
    badge: "Pupil",
    history: [
      { contestName: "Codeforces Round 920 (Div. 3)", date: "12 Jan 2025", rating: 980, rank: 6200, change: 0 },
      { contestName: "Codeforces Round 930 (Div. 2)", date: "25 Feb 2025", rating: 1045, rank: 4800, change: 65 },
      { contestName: "Codeforces Round 942 (Div. 2)", date: "10 Apr 2025", rating: 1120, rank: 3900, change: 75 },
      { contestName: "Codeforces Round 950 (Div. 3)", date: "20 May 2025", rating: 1185, rank: 2900, change: 65 },
      { contestName: "Educational Codeforces Round 166", date: "15 Jun 2025", rating: 1160, rank: 4100, change: -25 },
      { contestName: "Codeforces Round 960 (Div. 2)", date: "25 Jul 2025", rating: 1225, rank: 2400, change: 65 },
      { contestName: "Codeforces Round 970 (Div. 3)", date: "05 Sep 2025", rating: 1290, rank: 1800, change: 65 },
      { contestName: "Educational Codeforces Round 170", date: "20 Oct 2025", rating: 1275, rank: 2600, change: -15 },
      { contestName: "Codeforces Round 985 (Div. 2)", date: "10 Dec 2025", rating: 1315, rank: 1650, change: 40 },
      { contestName: "Codeforces Round 995 (Div. 3)", date: "18 Feb 2026", rating: 1300, rank: 2100, change: -15 },
      { contestName: "Codeforces Global Round 28", date: "25 May 2026", rating: 1342, rank: 1420, change: 42 },
    ],
  },
};

export const competitive = {
  title: "Competitive Programming",
  body: "",
  profiles: [
    {
      id: "leetcode" as PlatformId,
      platform: "LeetCode",
      handle: "🏅Knight",
      rating: "1959",
      detail: "700+ problems solved",
      accent: "#e3b341",
      profileUrl: "https://leetcode.com/u/omumale127/",
    },
    {
      id: "codechef" as PlatformId,
      platform: "CodeChef",
      handle: "⭐⭐⭐ 3-Star Coder",
      rating: "1695",
      detail: "Global Rank 675 — Starters 192 (Div 2)",
      accent: "#ff7b72",
      profileUrl: "https://www.codechef.com/users/byte_recon_19",
    },
    {
      id: "codeforces" as PlatformId,
      platform: "Codeforces",
      handle: "Pupil",
      rating: "1342",
      detail: "Consistent participation across rounds",
      accent: "#4fc1ff",
      profileUrl: "https://codeforces.com/profile/omumale127",
    },
  ],
  stats: [
    { label: "LeetCode rating", value: "1959" },
    { label: "Problems solved", value: "950+" },
    { label: "CodeChef rating", value: "1695" },
    { label: "Codeforces rating", value: "1342" },
  ],
};

export const about = {
  title: "About Me",
  body: [
    "I'm a full-stack developer who enjoys turning ideas into products that are both functional and enjoyable to use. I recently graduated from Vishwakarma Institute of Technology, Pune with a B.Tech in Electronics and Telecommunication Engineering (CGPA: 8.02). My background in engineering taught me how to approach problems systematically, and I bring that mindset into every project I build. I primarily work with Next.js, TypeScript, Node.js, PostgreSQL, and Python, focusing on creating scalable applications with clean architecture and intuitive user experiences.",
    "What excites me most about software development is the combination of problem-solving and creativity. I enjoy building everything from responsive frontends to reliable backend systems, always paying attention to performance, maintainability, and user experience. Outside of development, I actively practice competitive programming and data structures & algorithms, having solved 900+ problems across platforms. As a Knight on LeetCode (max rating 1959) and a 3-star CodeChef competitor, I enjoy tackling challenging problems that strengthen my analytical thinking and help me write better software."
  ],
  stats: [
    { label: "Years Building", value: "2+" },
    { label: "Projects Shipped", value: "05" },
    { label: "Core Stack", value: "Full Stack Web Development & DevOps" },
    { label: "Availability", value: "Open" },
  ],
};

export const projects: Project[] = [
  {
    title: "AI-Test Automation",
    category: "Full Stack • Agentic AI",
    featured: true,
    icon: "cpu",
    image: "/AITesting.svg",
    description:
      "Full-stack SaaS workspace built with Next.js 15, TypeScript, Drizzle ORM, Neon PostgreSQL, Clerk Auth, and Stripe for automated code quality workflows.",
    status: "Live Prod",
    date: "07 Aug, 2026",
    statsLabel1: "Auth & DB",
    statsVal1: "Clerk + Neon",
    statsLabel2: "Payments",
    statsVal2: "Stripe Webhooks",
    statsLabel3: "Released",
    statsVal3: "07 Aug, 2026",
    techAvatarList: ["Next", "TS", "Drizzle", "Postgres", "Stripe", "Clerk"],
    keyFeatures: [
      "Authenticated workspace access with automated Clerk database user auto-provisioning",
      "Serverless data layer with Drizzle ORM & Neon PostgreSQL with credit tracking (100 free credits)",
      "Enterprise monetization pipeline powered by Stripe Checkout API & verified webhook endpoints",
    ],
    stack: [
      "Next.js 15",
      "TypeScript",
      "React 19",
      "Drizzle ORM",
      "Neon Postgres",
      "Clerk Auth",
      "Stripe",
      "Tailwind CSS",
    ],
    metric: "Automated Credit & Billing SaaS",
    github: "https://github.com/OmUmale19/AI-Testing-Automation-Agent",
    demo: "https://ai-testing-automation-agent-liart.vercel.app/",
    gradient: "from-[#6366f1] via-[#4f46e5] to-[#0f172a]",
  },
  {
    title: "FinSight Pro",
    category: "Full Stack",
    featured: true,
    icon: "bar-chart",
    image: "/FinSight.svg",
    description:
      "Production-ready full-stack expense intelligence platform built with Next.js, Prisma, PostgreSQL, and a Python ETL + analytics engine for financial health scoring.",
    status: "Live Prod",
    date: "15 Apr, 2026",
    statsLabel1: "Pipeline",
    statsVal1: "ETL Engine",
    statsLabel2: "Health Score",
    statsVal2: "Automated",
    statsLabel3: "Released",
    statsVal3: "15 Apr, 2026",
    techAvatarList: ["Next", "Prisma", "Py", "Postgres", "Sklearn"],
    keyFeatures: [
      "Python ETL pipeline for normalization & anomaly detection",
      "Financial health scoring, waste signals & forecasting",
      "Interactive Recharts dashboard & Framer Motion transitions",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Python", "Pandas", "Scikit-learn", "Tailwind CSS"],
    metric: "Financial Intelligence",
    github: "https://github.com/OmUmale19/finsight-pro",
    demo: "https://finsight-pro-pi.vercel.app/",
    gradient: "from-[#059669] via-[#065f46] to-[#0f172a]",
  },
  {
    title: "Pulse Commerce",
    category: "Full Stack",
    featured: true,
    icon: "shopping-bag",
    description:
      "High-performance headless storefront with real-time analytics, performance budgets, and rich editorial tooling.",
    status: "Live Prod",
    date: "12 Feb, 2026",
    statsLabel1: "Status",
    statsVal1: "34/34 OK",
    statsLabel2: "Metric",
    statsVal2: "+38% Lift",
    statsLabel3: "Released",
    statsVal3: "12 Feb, 2026",
    techAvatarList: ["Next", "TS", "Stripe", "Prisma", "Sanity"],
    keyFeatures: [
      "Sub-second SSR page loads",
      "Real-time Stripe checkout webhooks",
      "Headless Sanity CMS integration",
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Stripe", "Prisma"],
    metric: "+38% conversion lift",
    github: "https://github.com/OmUmale19",
    demo: "#",
    gradient: "from-[#1f6feb] via-[#0e4429] to-[#238636]",
  },
  {
    title: "Sales Analytics Dashboard",
    category: "Data Analytics",
    featured: true,
    icon: "bar-chart",
    image: "/SalesAnalytics.svg",
    description:
      "Interactive Power BI executive dashboard integrated with MySQL to analyze revenue, profit, customer performance, and regional sales trends with optimized SQL queries, Power Query ETL pipelines, and DAX measures.",
    status: "Production",
    date: "30 Jan, 2026",
    statsLabel1: "Database",
    statsVal1: "MySQL + SQL",
    statsLabel2: "Reporting",
    statsVal2: "DAX + Power BI",
    statsLabel3: "Released",
    statsVal3: "30 Jan, 2026",
    techAvatarList: ["PBI", "SQL", "MySQL", "ETL", "DAX"],
    keyFeatures: [
      "Interactive Power BI dashboard integrated with MySQL for revenue, profit & regional sales analysis",
      "Optimized SQL queries & Power Query ETL pipelines with DAX measures for automated KPI reporting",
      "Executive dashboards with drill-through analysis, KPI cards, and interactive slicers",
    ],
    stack: ["Power BI", "SQL", "MySQL", "Power Query", "DAX", "ETL"],
    metric: "Automated KPI Reporting & Business Analytics",
    github: "https://github.com/OmUmale19/Sales_Insights",
    demo: "https://app.powerbi.com/groups/me/reports/7fde7087-1626-413d-a69d-bdd7d983ff5d/df60d6cc76d190d0dc77?experience=power-bi",
    gradient: "from-[#f59e0b] via-[#d97706] to-[#1e1b4b]",
  },
  {
    title: "Signal Analytics Dashboard",
    category: "Full Stack",
    featured: false,
    icon: "bar-chart",
    description:
      "Internal operations dashboard turning noisy system logs into actionable incident triage workflows with progressive filtering.",
    status: "Active Ops",
    date: "15 Jan, 2026",
    statsLabel1: "Streams",
    statsVal1: "56/66",
    statsLabel2: "Triage",
    statsVal2: "-62% Time",
    statsLabel3: "Released",
    statsVal3: "15 Jan, 2026",
    techAvatarList: ["React", "Node", "Postgres", "Framer"],
    keyFeatures: [
      "Real-time event stream visualizations",
      "Interactive time-series metric charts",
      "Motion-led incident response workflows",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Framer Motion", "Recharts"],
    metric: "Reduced triage by 62%",
    github: "https://github.com/OmUmale19",
    demo: "#",
    gradient: "from-[#38bdf8] via-[#0369a1] to-[#1e293b]",
  },
  {
    title: "AI Anomaly Sentinel",
    category: "AI & ML",
    featured: false,
    icon: "cpu",
    description:
      "Intelligent log analysis pipeline using Isolation Forest machine learning algorithms to detect security anomalies in server logs.",
    status: "Deployed ML",
    date: "20 Mar, 2026",
    statsLabel1: "Accuracy",
    statsVal1: "99.4%",
    statsLabel2: "Pipeline",
    statsVal2: "FastAPI",
    statsLabel3: "Released",
    statsVal3: "20 Mar, 2026",
    techAvatarList: ["Py", "Sklearn", "Pandas", "Docker"],
    keyFeatures: [
      "Unsupervised anomaly detection model",
      "Automated feature extraction pipeline",
      "Dockerized microservice deployment",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "FastAPI", "Docker"],
    metric: "99.4% Detection Accuracy",
    github: "https://github.com/OmUmale19",
    demo: "#",
    gradient: "from-[#f43f5e] via-[#881337] to-[#1e1b4b]",
  },
  {
    title: "Studio Stack Portfolio CMS",
    category: "Frontend & Tools",
    featured: false,
    icon: "layout",
    description:
      "Developer portfolio CMS and asset publishing system for creative teams with live version previews and instant publishing.",
    status: "Active Tool",
    date: "31 Mar, 2026",
    statsLabel1: "Speed",
    statsVal1: "3x Fast",
    statsLabel2: "Deploy",
    statsVal2: "Vercel Edge",
    statsLabel3: "Released",
    statsVal3: "31 Mar, 2026",
    techAvatarList: ["Next", "Prisma", "Tailwind", "Vercel"],
    keyFeatures: [
      "Visual page builder & preview engine",
      "Automated image optimization pipeline",
      "One-click Vercel edge deployment",
    ],
    stack: ["Next.js", "Prisma", "Tailwind CSS", "Vercel"],
    metric: "3x faster publishing",
    github: "https://github.com/OmUmale19",
    demo: "#",
    gradient: "from-[#d29922] via-[#9a6700] to-[#ff7b72]",
  },
];

export const skills = {
  languages: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL", "Bash"],
  frontend: ["Next.js", "ReactJS", "Tailwind CSS", "Material UI", "Recharts", "Spline", "Framer Motion"],
  backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Drizzle ORM", "Prisma ORM", "Clerk Auth", "Stripe API"],
  aiml: ["Pandas", "Scikit-learn", "TensorFlow", "ETL Pipelines", "Isolation Forest"],
  databases: ["PostgreSQL", "Neon Serverless Postgres", "MySQL", "MongoDB"],
  devops: ["Docker", "Kubernetes", "AWS", "Git", "CI/CD"],
  mobile: ["Android Notification Listener Service", "Regex Parsing", "IoT Systems"],
};

export const contact = {
  heading: "Let’s Build Something Sharp",
  blurb:
    "If you need a frontend-heavy product, a polished portfolio, or a modern SaaS experience, I’d love to collaborate.",
  details: [
    { label: "Email", value: "omumale1904@gmail.com" },
    { label: "Location", value: "Pune, Maharashtra, India" },
    { label: "GitHub", value: "github.com/https://github.com/OmUmale19" },
    { label: "LinkedIn", value: "https://www.linkedin.com/in/om-umale-2648a4253/" },
    { label: "Codolio", value: "https://codolio.com/profile/Byte_Recon" },
  ],
};
