// Single source of truth for portfolio content (sourced from the CV).
// Update this file to change what the sections display.

export const profile = {
  name: "Manu H",
  title: "Software Engineer",
  subtitle: "Full-Stack Developer",
  location: "Aluva, Kerala, India",
  email: "hmanu864@gmail.com",
  linkedin: "https://www.linkedin.com/in/manu-h-7009a6298",
  github: "https://github.com/Manu-h8642",
  tagline:
    "I'm a full-stack developer who enjoys designing modern, user-friendly interfaces and building reliable, efficient backend systems.",
  summary:
    "Software Engineer and Full-Stack Developer with 3 years of experience in enterprise SMS, WhatsApp and voice communication platforms, IoT dashboards and protocol data analysis. Skilled in Angular, TypeScript, React.js, Node.js, Express.js, C#, MySQL and Oracle, with experience in Python, Django and Flask. Hands-on experience in Angular migrations, REST APIs, reporting, multi-role workflows, debugging and team collaboration.",
};

export const highlights = [
  {
    key: "frontend",
    title: "Frontend Engineering",
    desc: "Angular (v13–v21), TypeScript and React.js. Framework migrations, interactive dashboards and data visualization for enterprise users.",
  },
  {
    key: "backend",
    title: "Backend & APIs",
    desc: "Node.js, Express.js, C# / .NET, Python, Django and Flask. REST APIs, JWT authentication and server-side business logic.",
  },
  {
    key: "data",
    title: "Data & Integrations",
    desc: "MySQL, Oracle, Redis and Apache Kafka. Meta WhatsApp Business APIs, Embedded Signup, WABA and voice and messaging workflows.",
  },
] as const;

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["Angular (v13–v21)", "TypeScript", "React.js", "JavaScript", "HTML5", "CSS3", "SCSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "C# (8.0)", ".NET", "Python", "Django", "Django REST Framework", "Flask"],
  },
  {
    category: "Databases",
    items: ["MySQL", "Oracle Database", "SQL", "Prisma ORM", "Stored Procedures"],
  },
  {
    category: "APIs & Integrations",
    items: ["REST APIs", "JWT", "WebSocket", "Meta WhatsApp Business API", "Embedded Signup", "WABA"],
  },
  {
    category: "Messaging & Data",
    items: ["Apache Kafka", "Redis"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "Postman", "Linux", "VPS", "PM2", "IIS"],
  },
];

export type ProjectIcon = "voice" | "chat" | "business" | "sms" | "iot" | "network" | "store" | "shop";

export interface Project {
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  icon: ProjectIcon;
  note?: string;
}

export const professionalProjects: Project[] = [
  {
    title: "Neura CX",
    subtitle: "Voice Communication & Reporting Platform",
    desc: "Voice platform supporting outbound dialing (OBD) campaigns, inbound calls and voice streaming. Developed reporting pages and backend services, integrated report data and enabled bulk downloads for voice operations.",
    tags: ["Angular 21", "TypeScript", "MySQL", "Redis", "Apache Kafka"],
    icon: "voice",
  },
  {
    title: "ACP",
    subtitle: "Automated Communication Platform",
    desc: "Meta Tech Service Provider (TSP) platform for WhatsApp messaging, campaigns, OBD, voice calls, support chatbots, live dashboards, template submission and session messaging. Built frontend, backend and database features for REST APIs, reporting, account workflows and user management for agents, resellers and enterprise users.",
    tags: ["Angular 21", "Node.js", "Express.js", "MySQL", "Redis", "Apache Kafka"],
    icon: "chat",
    note: "Upgraded Angular 15 → 21",
  },
  {
    title: "BSP",
    subtitle: "Business Service Provider",
    desc: "Built frontend, backend and database features supporting Meta Embedded Signup, WhatsApp Business Account (WABA) management, phone number onboarding, business activation and access token handling.",
    tags: ["Angular 21", "Node.js", "Express.js", "MySQL"],
    icon: "business",
    note: "Upgraded Angular 15 → 21",
  },
  {
    title: "SMS Business Solution",
    subtitle: "Enterprise SMS & OTP Platform",
    desc: "Enterprise SMS platform supporting bulk SMS campaigns, instant SMS, OTP services, live dashboards, message templates, accounts and Sender IDs. Developed bulk report downloads and multi-role user management for resellers, aggregators and enterprise users.",
    tags: ["Angular 21", "C#", "MySQL"],
    icon: "sms",
    note: "Upgraded Angular 13 → 21",
  },
  {
    title: "IoT Dashboards",
    subtitle: "Operational Data Visualization",
    desc: "IoT SMS and call reporting dashboards with charts, structured data views, filters and bulk downloads. Supported IoT number provisioning and deprovisioning and processing of large Excel (XLSX) datasets.",
    tags: ["Angular 21", "C# 8.0", "Oracle Database"],
    icon: "iot",
  },
  {
    title: "PCAP Analyzer",
    subtitle: "Protocol Data Dashboard",
    desc: "Contributed to packet capture (PCAP) and protocol data parsing and visualization, building dynamic data views and filters and supporting large result-set handling for protocol inspection.",
    tags: ["Angular", "C#", "MySQL"],
    icon: "network",
  },
];

export const academicProjects: Project[] = [
  {
    title: "Second Store",
    subtitle: "Django Marketplace",
    desc: "A marketplace where users list, buy and sell products and communicate to arrange transactions.",
    tags: ["Python", "Django", "Django REST Framework"],
    icon: "store",
  },
  {
    title: "Fashion Store",
    subtitle: "Django E-Commerce Application",
    desc: "An e-commerce website for clothing and fashion accessories, supporting online product listings and shopping workflows.",
    tags: ["Python", "Django"],
    icon: "shop",
  },
];

export interface Milestone {
  period: string;
  role: string;
  org: string;
  kind: "work" | "education";
  points: string[];
}

export const milestones: Milestone[] = [
  {
    period: "May 2024 – Present",
    role: "Software Engineer / Full-Stack Developer",
    org: "Prudent",
    kind: "work",
    points: [
      "Develop and maintain enterprise applications across SMS Business Solution, ACP, BSP, IoT Dashboards, PCAP Analyzer and Neura CX.",
      "Modernized enterprise frontends by upgrading SMS Business Solution from Angular 13 to 21 and ACP and BSP from Angular 15 to 21.",
      "Deliver frontend features, backend services, REST APIs and database operations using Angular, TypeScript, React.js, Node.js, Express.js, C#, MySQL and Oracle.",
      "Build interactive dashboards, bulk downloads, data filters and role-based user management; integrate external APIs and debug API and authentication issues.",
      "Collaborate on voice and messaging workflows, IoT number provisioning, protocol data visualization, database updates, releases and production deployments.",
    ],
  },
  {
    period: "Oct 2023 – Apr 2024",
    role: "Python Full-Stack Developer Intern",
    org: "Luminar Technolab",
    kind: "work",
    points: [
      "Completed practical full-stack training in Python, Django and Django REST Framework, developing marketplace and e-commerce workflows involving product listings and user interactions.",
    ],
  },
  {
    period: "Sep 2019 – Jun 2023",
    role: "B.Tech in Computer Science",
    org: "K.M.E.A. Engineering College, Edathala, Aluva",
    kind: "education",
    points: [],
  },
  {
    period: "Aug 2017 – Jul 2019",
    role: "Higher Secondary in Computer Science",
    org: "St. Joseph Higher Secondary School, Kizhakkambalam",
    kind: "education",
    points: [],
  },
];

export const certifications = [
  { name: "Python Django Full-Stack Developer Course", issuer: "Luminar Technolab" },
  { name: "Python (Basic) Certificate", issuer: "HackerRank" },
  { name: "Python Basics (5-day internship)", issuer: "Technovalley" },
];

export const languages = [
  { name: "Malayalam", level: "Native" },
  { name: "English", level: "Good" },
  { name: "Tamil", level: "Good" },
  { name: "Hindi", level: "Basic" },
];
