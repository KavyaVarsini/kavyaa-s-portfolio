export interface ProjectScreenshot {
  label: string;
  group: "Customer" | "Admin" | "Supervisor" | "Preview";
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: string;
  year: string;
  layoutStyle: "editorial" | "gallery" | "lookbook";
  summary: string;
  description: string;
  architectureNote: string;
  stack: string[];
  features: string[];
  impactMetric?: string;
  github: string;
  live?: string;
  demoCredentials?: {
    label?: string;
    username: string;
    password: string;
  };
  screenshots?: ProjectScreenshot[];
  previewType: "shopsphere" | "powerloom" | "femmora";
  accentTone: string;
}

export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
  score: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
  skills: string[];
}

export interface PublicationItem {
  title: string;
  category: "Book Chapter" | "Conference Paper";
  venue: string;
  year: string;
  description: string;
}

export type CertificationCategory =
  | "Engineering & Cloud"
  | "Data & AI"
  | "Internship & Hackathons"
  | "Community & Social";

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: CertificationCategory;
  highlight?: string;
  skillsAcquired: string[];
  pdfUrl: string;
  fileType: "pdf" | "image";
}

export interface AchievementItem {
  title: string;
  category: string;
  metric: string;
  description: string;
}

export interface SkillCluster {
  id: "Programming" | "Data Analytics" | "Web Development" | "Databases" | "Tools & Platforms";
  label: string;
  subtitle: string;
  items: { name: string; context: string }[];
}

export const personalInfo = {
  name: "Kavya Varsini S",
  displayName: "KAVYA VARSINI",
  shortName: "Kavya Varsini",
  monogram: "KV",
  status: "Available for Internships & Software Roles",
  location: "Tirupur, Tamil Nadu, India",
  email: "kavyasenthil505@gmail.com",
  phone: "+91 9488722250",
  github: "https://github.com/KavyaVarsini",
  linkedin: "https://www.linkedin.com/in/kavya-varsini-s-54b057321/",
  roles: [
    "Full Stack Developer",
    "Data Analyst",
    "AI Enthusiast",
    "UI/UX Enthusiast",
  ],
  heroSummary:
    "Computer Science & Data Analytics student (8.92 CGPA) building full-stack MERN & Flask web applications, AI-assisted workflows, and scalable, user-focused software solutions.",
  aboutNarrative: {
    whoIAm:
      "I am Kavya Varsini S, a Computer Science & Data Analytics undergraduate at KPR College of Arts Science and Research (2024–2027), focused on turning clean software architecture and data analysis into practical, user-focused web applications.",
    problemSolving:
      "With a strong foundation in Object-Oriented Programming, Data Structures, Algorithms, and problem solving—and experience securing 3rd place among 50 teams at KPRCAS Internal Hackathon—I approach challenges through structured design, debugging clarity, and measurable impact.",
    whatIBuild:
      "My work spans MERN stack applications (MongoDB, Express.js, React.js, Node.js), Python Flask & SQLite operational monitoring platforms, and AI-assisted data analysis and debugging workflows.",
    aspirations:
      "I am eager to contribute to practical, scalable software products in Software Development or Data Analytics roles and internships while continuing to grow alongside strong engineering teams.",
  },
  speechNotes: [
    "8.92 Aggregate · B.Sc. CS with Data Analytics",
    "3rd Place among 50 teams · Internal Hackathon, KPRCAS",
    "MERN Stack Intern @ Sparkout Tech Solutions",
    "Published researcher in Sustainable & Generative AI",
  ],
};

export const educationTimeline: EducationItem[] = [
  {
    year: "2024 – 2027",
    degree: "B.Sc. Computer Science with Data Analytics",
    institution: "KPR College of Arts Science and Research",
    score: "8.92 Aggregate",
    description:
      "Specializing in full-stack software engineering, data analysis, Object-Oriented Programming, Data Structures, Algorithms, and database systems.",
  },
  {
    year: "Graduated 2024",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "MS.Vidyalaya Matriculation Higher Secondary School",
    score: "96% · Double Centum",
    description:
      "Focused on Mathematics, Computer Applications, and Economics—securing 100/100 centums in both Computer Applications and Economics.",
  },
  {
    year: "Graduated 2022",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "MS.Vidyalaya Matriculation Higher Secondary School",
    score: "93%",
    description:
      "Built core foundations in mathematics, general sciences, and introductory programming logic.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "MERN Stack Intern",
    company: "Sparkout Tech Solutions Pvt. Ltd.",
    location: "Remote / Coimbatore, India",
    duration: "06/2026 – 07/2026",
    highlights: [
      "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Designed responsive user interfaces and integrated REST APIs.",
      "Performed CRUD operations with MongoDB.",
      "Used Git & GitHub for version control and project management.",
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "Git", "GitHub"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "powerloom",
    index: "01",
    title: "Centralized Power Loom Production & Shift Monitoring System",
    shortTitle: "Power Loom Monitor",
    tagline: "Web-Based Production, Worker & Shift Operations Platform",
    category: "Featured · Flask & SQLite",
    year: "2026",
    layoutStyle: "editorial",
    summary:
      "Developed a web-based production monitoring system using Flask, SQLite, HTML, CSS, and JavaScript to manage workers, shifts, and daily production operations.",
    description:
      "Engineered to centralize industrial power loom operations, this Flask and SQLite application manages worker tracking, shift scheduling, salary management, and daily production logging inside a structured authenticated portal.",
    architectureNote:
      "Authenticated HTML/CSS/JS UI -> Flask Route & Shift Engine (Python) -> Worker & Production Log Aggregator -> Relational Schema (SQLite).",
    stack: ["Flask (Python)", "SQLite", "HTML5", "CSS3", "JavaScript", "Shift Scheduling"],
    features: [
      "Worker & Shift Management Engine",
      "Daily Production & Loom Tracking",
      "Interactive Analytics & CSV Exports",
      "SQLite Production & Salary Audit Logs",
    ],
    impactMetric: "Featured Build",
    github: "https://github.com/KavyaVarsini/powerloom_salary_management",
    live: "https://kavyasenthil05.pythonanywhere.com/login",
    screenshots: [
      {
        label: "Admin Dashboard",
        group: "Admin",
        src: "/projects/powerloom/powerloom-admin-dashboard.jpg",
        caption: "Admin Dashboard — live worker metrics (92 total, 89 active), daily & weekly meters weaved, weekly salary, 7-day trend chart, and ML predictive alerts.",
      },
      {
        label: "Bulk Matrix Entry",
        group: "Admin",
        src: "/projects/powerloom/powerloom-admin-bulk-entry.jpg",
        caption: "Admin Bulk Daily Production Entry — loom gang block allocator, last-shift roster copy, and batch shift logging.",
      },
      {
        label: "Daily History",
        group: "Admin",
        src: "/projects/powerloom/powerloom-admin-daily-history.jpg",
        caption: "Admin Daily History — filterable worker & date logs with loom meters, shift hours, inline edits, and PDF export.",
      },
      {
        label: "Production Report",
        group: "Admin",
        src: "/projects/powerloom/powerloom-admin-production-report.jpg",
        caption: "Admin Production Report — date-range worker output aggregation with ML Weekly Forecast and bonus tracking.",
      },
      {
        label: "PDF Export",
        group: "Admin",
        src: "/projects/powerloom/powerloom-admin-pdf-export.png",
        caption: "Admin Exported PDF Report — formatted Jai Krishna Weaving Mills production & ML weekly forecast statement.",
      },
      {
        label: "Supervisor Session",
        group: "Supervisor",
        src: "/projects/powerloom/powerloom-supervisor-session.jpg",
        caption: "Supervisor Session (Role-Based Access, Dark Mode) — scoped floor operations menu (Dashboard, Daily Entry, Bulk Matrix, Daily History) and live alerts.",
      },
    ],
    previewType: "powerloom",
    accentTone: "#0E6B4E",
  },
  {
    id: "shopsphere",
    index: "02",
    title: "ShopSphere",
    shortTitle: "ShopSphere",
    tagline: "High-Performance Full-Stack Commerce Architecture",
    category: "MERN Stack · E-Commerce",
    year: "2026",
    layoutStyle: "gallery",
    summary:
      "An end-to-end e-commerce platform built on the MERN stack with JWT authentication middleware, dynamic catalog filtering, cart state management, and order processing APIs.",
    description:
      "ShopSphere is a complete software architecture for digital shopping. Engineered with React.js on the client and Node.js + Express.js backed by MongoDB on the server, it separates authentication middlewares, product management endpoints, persistent cart operations, and shipping/order workflows.",
    architectureNote:
      "Client SPA (React) -> JWT Auth & Validation Middleware (Express) -> RESTful Order/Cart Controllers (Node.js) -> Indexed Collections (MongoDB).",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JWT Auth"],
    features: [
      "Secure User Auth & JWT Middleware",
      "Dynamic Product Catalog Filter",
      "Advanced Persistent Cart Management",
      "Order Processing & Shipping APIs",
    ],
    github: "https://github.com/KavyaVarsini/shopsphere",
    live: "https://shopsphere-livid-gamma.vercel.app/",
    demoCredentials: {
      label: "Admin Demo",
      username: "adminshopsphere",
      password: "shopsphere@2511",
    },
    screenshots: [
      {
        label: "Customer Storefront",
        group: "Customer",
        src: "/projects/shopsphere/shopsphere-customer.png",
        caption: "Customer Storefront — live product search, category filtering, stock indicators, and instant order placement.",
      },
      {
        label: "Admin Overview",
        group: "Admin",
        src: "/projects/shopsphere/shopsphere-admin-overview.png",
        caption: "Admin Operations Overview — revenue analytics, completed vs. pending orders, monthly sales bar chart, and top spenders.",
      },
      {
        label: "Admin Products",
        group: "Admin",
        src: "/projects/shopsphere/shopsphere-admin-products.png",
        caption: "Admin Catalog Management — SKU pricing, stock alerts (In Stock, Low Stock, Out of Stock), restocking, and + Add Product.",
      },
      {
        label: "Admin Orders",
        group: "Admin",
        src: "/projects/shopsphere/shopsphere-admin-orders.png",
        caption: "Admin Orders Fulfillment — status filters (Completed, Pending, Cancelled), inline status updates, and order audit log.",
      },
    ],
    previewType: "shopsphere",
    accentTone: "#6E8B74",
  },
  {
    id: "femmora",
    index: "03",
    title: "Femmora",
    shortTitle: "Femmora",
    tagline: "Responsive Fashion E-Commerce Frontend Experience",
    category: "Frontend UI/UX · Fashion Retail",
    year: "2025",
    layoutStyle: "lookbook",
    summary:
      "A responsive client-side fashion e-commerce interface engineered with semantic HTML5, CSS3, Bootstrap, and vanilla JavaScript featuring real-time product search and interactive cart flows.",
    description:
      "Femmora focuses on editorial clarity and cross-device responsiveness for modern fashion retail. Built without heavy frontend frameworks, it delivers instant real-time catalog filtering, interactive cart drawer interactions, and clean semantic markup.",
    architectureNote:
      "Semantic HTML5 Layout -> Responsive Bootstrap Grid + Custom CSS3 -> Vanilla JS State & Real-Time Filter Engine.",
    stack: ["Bootstrap", "JavaScript", "HTML5", "CSS3", "Responsive UI"],
    features: [
      "Real-Time Product Search UI",
      "Interactive Client Cart Module",
      "Cross-Browser Responsive Layout",
      "SEO-Compliant Semantic Structure",
    ],
    github: "https://github.com/KavyaVarsini/femmora-frontend",
    live: "https://femmora-frontend.vercel.app/",
    screenshots: [
      {
        label: "Storefront Home",
        group: "Customer",
        src: "/projects/femmora/femmora-home.jpg",
        caption: "Femmora Home — editorial fashion hero, curated Featured Collection, wishlist toggles, and live search bar.",
      },
      {
        label: "Our Collection",
        group: "Customer",
        src: "/projects/femmora/femmora-collection.jpg",
        caption: "Our Collection — 16-item catalog with category filtering (Dresses, Tops, Jackets, Bottoms) and discount pricing.",
      },
      {
        label: "Shopping Cart",
        group: "Customer",
        src: "/projects/femmora/femmora-cart.jpg",
        caption: "Shopping Cart — interactive quantity controls, automatic GST (5%) and free-shipping calculation, and Order Summary.",
      },
      {
        label: "My Orders",
        group: "Customer",
        src: "/projects/femmora/femmora-orders.jpg",
        caption: "My Orders — itemized order tracking cards with processing status and order detail views.",
      },
    ],
    previewType: "femmora",
    accentTone: "#8D7B68",
  },
];

export const publications: PublicationItem[] = [
  {
    title: "Sustainable AI and Green Data Analytics",
    category: "Book Chapter",
    venue: "Research & Development Publication",
    year: "2024",
    description:
      "Authored a scholarly book chapter examining energy-aware engineering architectures, optimized server workloads for neural model training, and sustainable data structures in cloud computing.",
  },
  {
    title: "Generative AI in Analytical Era",
    category: "Conference Paper",
    venue: "Presented at ICBAIC'24",
    year: "2024",
    description:
      "Authored and presented a peer-reviewed conference paper detailing how large language models integrate into modern data pipelines, model calibration workflows, and enterprise analytics.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Programming in Java (Elite · 87%)",
    issuer: "NPTEL · IIT Kharagpur (MoE, Govt. of India)",
    date: "Jul–Oct 2026",
    credentialId: "NPTEL26CS153S1174100237",
    category: "Engineering & Cloud",
    highlight: "Elite · 87% (25/25 Assignments)",
    skillsAcquired: ["Java", "OOP", "61.5/75 Proctored Exam", "4 Credits"],
    pdfUrl: "/certificates/nptel_java.pdf",
    fileType: "pdf",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Foundations Associate",
    issuer: "Oracle University",
    date: "Mar 2026",
    credentialId: "326317741OCI25FNDCFA",
    category: "Engineering & Cloud",
    highlight: "Oracle Certified · Valid 2028",
    skillsAcquired: ["Oracle Cloud (OCI)", "Cloud Infrastructure", "Security & Core"],
    pdfUrl: "/certificates/oracle_oci_foundations.pdf",
    fileType: "pdf",
  },
  {
    title: "MERN Stack Internship Completion",
    issuer: "Sparkout Tech Solutions Pvt. Ltd.",
    date: "Jun–Jul 2026",
    credentialId: "CBE-06 · 22 Jun – 13 Jul 2026",
    category: "Internship & Hackathons",
    highlight: "Official Internship Letter",
    skillsAcquired: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    pdfUrl: "/certificates/sparkout_internship.pdf",
    fileType: "pdf",
  },
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    date: "Nov 2026",
    credentialId: "F59F13FBE6D2",
    category: "Engineering & Cloud",
    highlight: "Intermediate DSA",
    skillsAcquired: ["Algorithms", "Data Structures", "Problem Solving"],
    pdfUrl: "/certificates/hackerrank_problem_solving_intermediate.pdf",
    fileType: "pdf",
  },
  {
    title: "Data Analytics Associate (Assessed Project)",
    issuer: "insiderOne University",
    date: "Nov 2026",
    credentialId: "IO-DAA-WZ9E78FM",
    category: "Data & AI",
    highlight: "8 Units + Assessed Project",
    skillsAcquired: ["Data Analysis", "SQL", "Statistics", "Data Visualization"],
    pdfUrl: "/certificates/insiderone_data_analytics.pdf",
    fileType: "pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    date: "Jan 2026",
    credentialId: "kK8vZYTZxRkmouL3T",
    category: "Data & AI",
    skillsAcquired: ["Data Analysis", "Forensic Technology", "Enterprise Analytics"],
    pdfUrl: "/deloitte_data_analytics.pdf",
    fileType: "pdf",
  },
  {
    title: "Global MOOC on the Ethics of AI",
    issuer: "UNESCO & LG AI Research (Coursera)",
    date: "Nov 2026",
    credentialId: "OEC6LCJ50WM3",
    category: "Data & AI",
    highlight: "UNESCO Authorized",
    skillsAcquired: ["AI Ethics", "Responsible AI", "AI Governance"],
    pdfUrl: "/certificates/unesco_ethics_of_ai.pdf",
    fileType: "pdf",
  },
  {
    title: "Basics of Artificial Intelligence",
    issuer: "UniAthena & CIQ, UK",
    date: "Nov 2026",
    credentialId: "2511-1394-9271",
    category: "Data & AI",
    highlight: "Blockchain Verified",
    skillsAcquired: ["Artificial Intelligence", "ML Foundations", "CIQ UK"],
    pdfUrl: "/certificates/uniathena_basics_of_ai.pdf",
    fileType: "pdf",
  },
  {
    title: "Build AI Automations with Make / Zapier",
    issuer: "FreeAcademy.ai",
    date: "Nov 2026",
    credentialId: "FA-2026-AAMZ-TOOY5S",
    category: "Data & AI",
    skillsAcquired: ["Make", "Zapier", "No-Code AI Automation"],
    pdfUrl: "/certificates/freeacademy_ai_automations.jpg",
    fileType: "image",
  },
  {
    title: "Freedom With AI Masterclass",
    issuer: "Freedom With AI",
    date: "Dec 2026",
    credentialId: "FWAI-MC-20261203-19259E",
    category: "Data & AI",
    skillsAcquired: ["AI Productivity", "Applied AI Workflows"],
    pdfUrl: "/certificates/freedom_with_ai_masterclass.pdf",
    fileType: "pdf",
  },
  {
    title: "2026 Certificate of IEEE Membership",
    issuer: "IEEE · Podhigai Subsection",
    date: "2026",
    credentialId: "Member # 102581531",
    category: "Community & Social",
    highlight: "Student Member · Valid Dec 2026",
    skillsAcquired: ["IEEE Member", "Research Network", "Technical Publications"],
    pdfUrl: "/certificates/ieee_membership_certificate.pdf",
    fileType: "pdf",
  },
  {
    title: "Legacy Responsive Web Design V8 (300 Hours)",
    issuer: "freeCodeCamp",
    date: "Dec 12, 2025",
    credentialId: "kavyavarsini/responsive-web-design",
    category: "Engineering & Cloud",
    highlight: "300 Hours Developer Cert",
    skillsAcquired: ["HTML5", "CSS3", "Responsive Web Design", "Accessibility"],
    pdfUrl: "/certificates/freecodecamp_responsive_web_design.pdf",
    fileType: "pdf",
  },
  {
    title: "30 Days MasterClass in Data Analytics",
    issuer: "NoviTech R&D Private Limited",
    date: "Jun–Jul 2026",
    credentialId: "NT_B55DAET560",
    category: "Data & AI",
    highlight: "30-Day Intensive MasterClass",
    skillsAcquired: ["Data Analytics", "Applied Insights", "Reporting"],
    pdfUrl: "/certificates/novitech_data_analytics.pdf",
    fileType: "pdf",
  },
  {
    title: "EY Techathon 6.0 — Executive Summary",
    issuer: "EY & Unstop",
    date: "2026",
    credentialId: "EY-Techathon-6.0",
    category: "Internship & Hackathons",
    skillsAcquired: ["Executive Summary", "Solution Design", "Case Pitching"],
    pdfUrl: "/certificates/ey_techathon_6.jpg",
    fileType: "image",
  },
  {
    title: "Fixit@KPRCAS — 24-Hour Hackathon",
    issuer: "KPR College (IIC & Dept. of AI & DS)",
    date: "2025",
    credentialId: "Team Tech Titans",
    category: "Internship & Hackathons",
    skillsAcquired: ["24-Hour Prototyping", "Team Tech Titans", "Problem Solving"],
    pdfUrl: "/certificates/fixit_kprcas_hackathon.pdf",
    fileType: "pdf",
  },
  {
    title: "AI Tools and ChatGPT Workshop",
    issuer: "be10x",
    date: "Apr 19, 2026",
    credentialId: "BE10X-AI-8831",
    category: "Data & AI",
    skillsAcquired: ["AI Data Analysis", "Content Creation", "Code Debugging"],
    pdfUrl: "/be10x_cert.pdf",
    fileType: "pdf",
  },
  {
    title: "Adobe University Hackathon",
    issuer: "Adobe (via Unstop)",
    date: "Aug 2026",
    credentialId: "Adobe-Unstop-2026",
    category: "Internship & Hackathons",
    skillsAcquired: ["Product Prototyping", "Hackathon", "Team Collaboration"],
    pdfUrl: "/certificates/adobe_hackathon.pdf",
    fileType: "pdf",
  },
  {
    title: "Smart India Internal Hackathon 2026",
    issuer: "KPR College (CITE & IIC)",
    date: "Sep 2026",
    credentialId: "SIH-KPRCAS-2026",
    category: "Internship & Hackathons",
    skillsAcquired: ["SIH 2026", "Solution Pitching", "Problem Solving"],
    pdfUrl: "/certificates/sih_internal_hackathon_2026.jpg",
    fileType: "image",
  },
  {
    title: "UX Design Introduction Job Simulation",
    issuer: "Lloyds Banking Group (via Forage)",
    date: "Jan 26, 2026",
    credentialId: "4RqgSbtQ7FDR2EFx7",
    category: "Engineering & Cloud",
    skillsAcquired: ["Competitive Analysis", "Customer Research", "Survey Design"],
    pdfUrl: "/lloyds_ux_design.pdf",
    fileType: "pdf",
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM SkillsBuild · Naan Mudhalvan",
    date: "Nov 2025",
    credentialId: "NMO2526ABRU34598843332",
    category: "Engineering & Cloud",
    skillsAcquired: ["HTML5", "CSS3", "Responsive Design", "Web Fundamentals"],
    pdfUrl: "/ibm_cert.pdf",
    fileType: "pdf",
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "2026",
    credentialId: "BEC8430AD632",
    category: "Engineering & Cloud",
    skillsAcquired: ["Algorithms", "Data Structures", "Logic Building"],
    pdfUrl: "/hackerrank_problem_solving.pdf",
    fileType: "pdf",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "May 21, 2026",
    credentialId: "24605857658B",
    category: "Engineering & Cloud",
    skillsAcquired: ["Java", "OOP Concepts", "Syntax Fundamentals"],
    pdfUrl: "/hackerrank_java.pdf",
    fileType: "pdf",
  },
  {
    title: "Pledge Against Drug Abuse Campaign",
    issuer: "Government of Tamil Nadu",
    date: "Aug 2026",
    credentialId: "TN-MMU-2026-0811",
    category: "Community & Social",
    skillsAcquired: ["Civic Awareness", "Drug Free Tamil Nadu"],
    pdfUrl: "/certificates/tn_drug_free_pledge.pdf",
    fileType: "pdf",
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "3rd Place – Internal Hackathon, KPRCAS",
    category: "KPRCAS Hackathon · 50 Teams",
    metric: "3rd / 50 Teams",
    description:
      "Secured 3rd place among 50 teams as part of a team, contributing to the development and presentation of our solution.",
  },
  {
    title: "Certificate of Proficiency — Highest Academic Performer",
    category: "B.Sc. CSDA · KPR College",
    metric: "8.92 Aggregate",
    description:
      "Recognized with the Certificate of Proficiency as Highest Academic Performer in B.Sc. Computer Science with Data Analytics.",
  },
  {
    title: "Centum in Computer Applications & Economics",
    category: "XII Standard · MS.Vidyalaya",
    metric: "100 / 100 × 2",
    description:
      "Achieved perfect 100% scores in both Computer Applications and Economics with a 96% HSC aggregate.",
  },
  {
    title: "Fixit@KPRCAS — 24-Hour Intra-Collegiate Hackathon",
    category: "Co-Curricular Innovation",
    metric: "Team Lead",
    description:
      "Participated in 24-hour rapid prototyping, coordinating full-stack API architecture and presentation.",
  },
  {
    title: "Regional Kho Kho Tournament Winner",
    category: "Athletics & Teamwork · MSV",
    metric: "Gold Medal",
    description:
      "Won Gold in Kho Kho tournaments; also active in PIX Club, Cookery Club, and blood donation camp.",
  },
];

export const skillClusters: SkillCluster[] = [
  {
    id: "Programming",
    label: "Programming",
    subtitle: "Core languages & computer science foundations",
    items: [
      { name: "Python", context: "Flask backend, data analysis & operational scripting" },
      { name: "Java", context: "HackerRank certified · OOP & problem solving" },
      { name: "JavaScript", context: "ES6+ full-stack & interactive web engineering" },
      { name: "Object-Oriented Programming", context: "Modular class & system architecture" },
      { name: "Data Structures & Algorithms", context: "HackerRank Problem Solving certified" },
    ],
  },
  {
    id: "Data Analytics",
    label: "Data Analytics",
    subtitle: "Applied analytics, AI workflows & research",
    items: [
      { name: "Data Analysis", context: "Deloitte Job Simulation & quantitative coursework" },
      { name: "AI-Assisted Development & Debugging", context: "be10x certified · code debugging & productivity" },
      { name: "AI Tools for Data Analysis", context: "Automated insight extraction & content workflows" },
      { name: "Forensic Technology", context: "Deloitte Forage enterprise auditing tasks" },
      { name: "Sustainable & Generative AI", context: "ICBAIC'24 conference paper & book chapter" },
      { name: "User & Competitive Research", context: "Lloyds Banking Group UX simulation" },
    ],
  },
  {
    id: "Web Development",
    label: "Web Development",
    subtitle: "Full-stack interfaces & RESTful backends",
    items: [
      { name: "React.js", context: "Component SPAs · ShopSphere & Sparkout internship" },
      { name: "Node.js", context: "Server runtime & asynchronous APIs" },
      { name: "Express.js", context: "REST routing & JWT auth middleware" },
      { name: "Flask", context: "Python web system for Power Loom monitoring" },
      { name: "HTML, CSS & Bootstrap", context: "Responsive UI design · IBM SkillsBuild & Femmora" },
      { name: "REST APIs & MERN Stack", context: "End-to-end CRUD & full-stack integration" },
    ],
  },
  {
    id: "Databases",
    label: "Databases",
    subtitle: "Relational & document persistence",
    items: [
      { name: "MongoDB", context: "Document schemas & CRUD at Sparkout & ShopSphere" },
      { name: "SQLite", context: "Embedded relational store for Power Loom logs" },
      { name: "SQL & Database Modeling", context: "Normalized schemas, joins & audit queries" },
    ],
  },
  {
    id: "Tools & Platforms",
    label: "Tools & Platforms",
    subtitle: "Workflow, version control & collaboration",
    items: [
      { name: "Git & GitHub", context: "Branching, collaboration & source hosting" },
      { name: "VS Code", context: "Primary full-stack development workspace" },
      { name: "Problem Solving", context: "Structured debugging & hackathon execution" },
    ],
  },
];
