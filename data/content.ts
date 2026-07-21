export type FileId =
  | "home.tsx"
  | "about.tsx"
  | "projects.tsx"
  | "skills.json"
  | "contact.tsx"
  | "competitive.tsx";

export type Project = {
  title: string;
  description: string;
  stack: string[];
  metric: string;
  href: string;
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
    { label: "Core Stack", value: "Full Stack Applications" },
    { label: "Availability", value: "Open" },
  ],
};

export const projects: Project[] = [
  {
    title: "Pulse Commerce",
    description:
      "A headless storefront with real-time analytics, performance budgets, and rich editorial tooling for growth teams.",
    stack: ["Next.js", "TypeScript", "Stripe", "Sanity"],
    metric: "+38% conversion lift",
    href: "#",
    gradient: "from-[#1f6feb] via-[#0e4429] to-[#238636]",
  },
  {
    title: "Signal Dashboard",
    description:
      "An internal ops dashboard that turned noisy data into actionable workflows with progressive filtering and motion-led insights.",
    stack: ["React", "Node.js", "PostgreSQL", "Framer Motion"],
    metric: "Reduced manual triage by 62%",
    href: "#",
    gradient: "from-[#7c3aed] via-[#1f2937] to-[#4fc1ff]",
  },
  {
    title: "Studio Stack",
    description:
      "A portfolio CMS and asset system for creative teams with version previews, collaborative reviews, and elegant publishing flows.",
    stack: ["Next.js", "Prisma", "Tailwind", "Vercel"],
    metric: "3x faster content publishing",
    href: "#",
    gradient: "from-[#d29922] via-[#9a6700] to-[#ff7b72]",
  },
];

export const skills = {
  languages: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL", "Bash"],
  frontend: ["Next.js", "ReactJS", "Tailwind CSS", "Material UI", "Recharts", "Spline", "Framer Motion"],
  backend: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Prisma ORM"],
  aiml: ["Pandas", "Scikit-learn", "TensorFlow", "ETL Pipelines", "Isolation Forest"],
  databases: ["PostgreSQL", "MySQL", "MongoDB"],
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
