/**
 * ============================================================================
 *  PORTFOLIO CONTENT  —  single source of truth
 * ============================================================================
 *  Edit everything about the site here. Sections read from these exports, so
 *  you never have to touch the components to update copy, add a project, etc.
 *
 *  HOW TO ADD MORE:
 *   • Experience  → add an object to `experiences`
 *   • Project     → add an object to `projects` (put images in /public)
 *   • Skill group → add an object to `skillCategories`
 *   • Certificate → add an object to `certificates` (image in /public)
 *   • Blog post   → add an object to `blogPosts` (give it a unique `slug`)
 *
 *  Look for the `// TODO:` markers — they are ready-to-fill placeholder slots.
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/*  TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  name: string;
  href: string;
  /** lucide-react icon name, resolved in the component */
  icon: "github" | "linkedin" | "mail" | "twitter";
};

export type Profile = {
  name: string;
  /** short professional title shown in the hero / metadata */
  title: string;
  tagline: string;
  location: string;
  education: string;
  email: string;
  /** CV (preview + download) */
  resumeUrl: string;
  /** full rectangular photo (used as fallback) */
  photo: string;
  /** transparent background-removed cut-out for the ProfileCard */
  avatar: string;
  /** one-liner for the hero */
  shortBio: string;
  /** paragraphs for the About section */
  longBio: string[];
  social: SocialLink[];
};

export type Experience = {
  role: string;
  company: string;
  duration: string;
  location: string;
  /** intro paragraph shown above the bullets (LinkedIn's "Description") */
  summary?: string;
  description: string[];
  /** true for the most relevant / current role — gets the accent dot */
  featured?: boolean;
};

export type Education = {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  gpa?: string;
  details: string[];
  featured?: boolean;
};

export type ProjectCategory =
  | "AI/ML"
  | "DL/GenAI"
  | "Software Engineering";

export type Project = {
  category: ProjectCategory;
  title: string;
  description: string;
  /** one paragraph shown in the pop-up */
  details: string;
  tags: string[];
  githubUrl: string;
  /** optional live product / demo URL */
  liveUrl?: string;
  /** paths relative to /public, e.g. "/healthsync-1.webp" */
  images: string[];
  pdfs: { name: string; url: string }[];
};

export type SkillCategory = {
  title: string;
  /** lucide-react icon name, resolved in the component */
  icon: "code" | "cpu" | "terminal" | "database" | "chart" | "git";
  skills: string[];
};

export type TechLogo = {
  name: string;
  /**
   * simple-icons export slug (e.g. "react" -> siReact). Set to null for brands
   * that simple-icons doesn't ship (a fallback icon + name is rendered instead).
   */
  slug: string | null;
};

export type Certificate = {
  title: string;
  issuer: string;
  image: string;
};

export type BlogPost = {
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  slug: string;
  /** markdown-ish paragraphs rendered on the article page */
  content: string[];
};

/* -------------------------------------------------------------------------- */
/*  PROFILE                                                                    */
/* -------------------------------------------------------------------------- */

export const profile: Profile = {
  name: "Haris Tahir Rana",
  title: "Software & AI Engineer",
  tagline: "I build full-stack products with AI inside them: LLM and RAG systems, machine learning models, and the web apps that put them in front of users.",
  location: "Lahore, Pakistan",
  education: "BSc Computer Science (AI), LUMS 2026",
  email: "haristahirrana@gmail.com",
  resumeUrl: "/Haris_Tahir_Rana_CV.pdf",
  photo: "/img.webp",
  // Transparent cut-out PNG for the ProfileCard. Falls back to `photo` until added.
  avatar: "/avatar.webp",
  shortBio:
    "Software & AI engineer (LUMS CS, AI specialization). I build LLM and RAG systems, machine learning models and the full-stack products around them.",
  longBio: [
    "I'm Haris, a software and AI engineer. I graduated from LUMS in July 2026 with a BSc (Hons.) in Computer Science, specializing in Artificial Intelligence, with High Merit.",
    "My work sits where models meet products: a RAG system over SEC filings with an evaluation suite gated in CI, a multi-tenant compliance SaaS that reads insurance certificates with an LLM, an inventory platform that replaced a manufacturer's spreadsheets, and clinical machine learning for speech and chest X-rays.",
    "I care about measuring things honestly and building systems that hold up in production: integrity enforced in the database, real test suites, and evaluations that catch regressions before users do.",
    "Outside of work, I enjoy playing tennis and cricket, reading history and poetry, and tinkering with new technologies.",
  ],
  social: [
    {
      name: "GitHub",
      href: "https://github.com/HarisTahir2003",
      icon: "github",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/haristahirrana/",
      icon: "linkedin",
    },
    {
      name: "Email",
      href: "mailto:haristahirrana@gmail.com",
      icon: "mail",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  EDUCATION                                                                  */
/* -------------------------------------------------------------------------- */

export const educations: Education[] = [
  {
    institution: "Lahore University of Management Sciences",
    location: "Lahore, Pakistan",
    degree: "BSc (Hons.) in Computer Science (Artificial Intelligence Specialization)",
    duration: "Aug 2022 – Jul 2026",
    gpa: "3.37/4.0",
    featured: true,
    details: [
      "Graduated with High Merit; Dean's Honour List (Fall 2024, Spring 2025)",
      "Relevant Courses: Deep Learning, Generative AI, NLP, Machine Learning, Data Mining, Data Science, Databases, Software Engineering",
    ]
  },
  {
    institution: "Lahore Grammar School",
    location: "Lahore, Pakistan",
    degree: "A-Level - 3 A* 1 B; SAT Score - 1510",
    duration: "Aug 2020 – Jun 2022",
    details: [
      "Student council prefect"
    ]
  },
  {
    institution: "Scholastic Islamiah",
    location: "Lahore, Pakistan",
    degree: "O-Level - 8 A*s",
    duration: "2017 – 2019",
    details: [
      "Head of mathematics society"
    ]
  }
];

/* -------------------------------------------------------------------------- */
/*  EXPERIENCE                                                                 */
/* -------------------------------------------------------------------------- */

export const experiences: Experience[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Power Zone",
    duration: "Apr 2026 – Aug 2026",
    location: "Remote / Lahore, Pakistan",
    featured: true,
    summary:
      "Replaced a legacy spreadsheet-based inventory process with an end-to-end platform for an enterprise diesel generator manufacturer.",
    description: [
      "Cut client-reported inventory mismatches by over 98% by designing and deploying an end-to-end inventory platform in Next.js and TypeScript, covering shipment creation, factory receiving, engine and alternator coupling, order fulfillment and stock adjustments.",
      "Guaranteed accurate stock under simultaneous edits with a derived stock model on atomic PostgreSQL functions, using row-level and advisory locking with post-write balance guards rather than application-layer checks.",
      "Ran two months in production with zero data-integrity incidents by enforcing role-based access control across all 8 modules inside PostgreSQL (row-level security, server-side authentication guards and session revocation).",
      "Gave the client one-click visibility into stock position with a real-time dashboard and CSV/Excel export.",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "CLAPP Trust (Cleft Lip & Palate Association of Pakistan)",
    duration: "Feb 2026 – May 2026",
    location: "Remote / Lahore, Pakistan",
    summary:
      "Built an automated speech-diagnosis system with one colleague, working with the clinical team, to classify hypernasal versus normal speech in pediatric patients.",
    description: [
      "Produced the training dataset by isolating 5,349 clean pediatric speech segments from 352 minutes of raw clinic audio, using speaker diarization to strip adult assessor voices.",
      "Extracted 45 acoustic features, refined to 30 diagnostic markers, for a 91.16% baseline under patient-level cross-validation that prevents leakage between training and test patients.",
      "Reached 96.97% accuracy, with 98.08% sensitivity and 95.74% specificity on 99 held-out patients, by choosing XGBoost over a deep learning alternative for interpretability on a constrained dataset and aggregating each patient's segments by majority vote.",
    ],
  },
  {
    role: "Undergraduate Teaching Assistant",
    company: "Lahore University of Management Sciences",
    duration: "Jan 2026 – May 2026",
    location: "On-Site / Lahore, Pakistan",
    summary:
      "Served as the Teaching Assistant for the \"Introduction to Arabic Language\" course.",
    description: [
      "Supported a 25-student cohort with 2 hours of office hours every week across a 10-week term.",
      "Graded 5 assignment sets with written feedback on foundational vocabulary and grammar.",
      "Tracked attendance and participation, and coordinated and invigilated midterms and finals.",
    ],
  },
  {
    role: "Full-Stack Web Development Intern",
    company: "Rozee",
    duration: "Jul 2024 – Aug 2024",
    location: "On-Site / Lahore, Pakistan",
    summary:
      "Built accessibility-focused CV creation tools at Rozee.pk, Pakistan's largest careers site with 10M+ registered professionals.",
    description: [
      "Built the company's first voice-enabled WhatsApp bot prototype in Node.js, guiding users with limited literacy through CV creation entirely by voice.",
      "Integrated OpenAI Whisper and Azure Speech for real-time multilingual transcription and translation in the bot's response loop.",
      "Developed a second, text-messaging CV builder inside Rozee.pk's Laravel (PHP) platform. Both prototypes were carried into production after the internship.",
    ],
  },
  {
    role: "Research Analyst — Public Policy & Finance",
    company: "FINTRA (LUMS Finance Society)",
    duration: "Sep 2023 – May 2024",
    location: "Hybrid / Lahore, Pakistan",
    summary:
      "Economic research and policy analysis on national social welfare initiatives.",
    description: [
      "Published \"How Can the Ehsaas Program Be a Financial Revolution for the Masses of Pakistan?\" in Bottomline, FINTRA-LUMS's annual finance magazine, analyzing the program's economic impact and financial inclusion mechanisms.",
      "Benchmarked Pakistan's social protection initiatives against global models such as Brazil's Bolsa Família to identify scalability limits and structural gaps.",
      "Assessed how biometric verification and digital payment systems reduce fiscal leakage in public spending.",
    ],
  },
  {
    role: "Sustainability Research Intern",
    company: "WWF - Pakistan",
    duration: "Jul 2021 – Aug 2021",
    location: "Remote / Lahore, Pakistan",
    summary:
      "Remote program on translating global sustainability standards into practical, localized solutions for resource management and reforestation.",
    description: [
      "Researched the socio-economic drivers behind Pakistan's low forest cover and deforestation rates.",
      "Authored and presented a business model proposal for distributing fast-growing, resource-efficient seeds to accelerate forest regeneration.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  PROJECTS                                                                   */
/* -------------------------------------------------------------------------- */

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI/ML",
  "DL/GenAI",
  "Software Engineering",
];

export const projects: Project[] = [
  {
    category: "Software Engineering",
    title: "CertGuard — Insurance Compliance SaaS",
    description:
      "Multi-tenant SaaS that reads insurance certificates with an LLM and tracks vendor compliance.",
    details:
      "A web app for property managers and general contractors that checks whether their vendors are properly insured. I built it so that Claude reads each insurance certificate and returns structured data, which is then compared with the contract's requirements. It flags suspected forgeries and chases vendors before their cover lapses. Each customer's data is kept separate inside the database itself, so a bug in the app can't expose it to another customer.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Claude API"],
    githubUrl: "",
    liveUrl: "https://coi-project-eight.vercel.app/",
    images: [],
    pdfs: [],
  },
  {
    category: "DL/GenAI",
    title: "finrag — Agentic RAG over SEC 10-K Filings",
    description:
      "Agentic RAG over 50 SEC 10-K filings with hybrid retrieval and reranking, deployed with a web interface that links every figure to its source.",
    details:
      "Ask a question about a company's annual report and get an answer with every figure linked to its source. It covers 50 SEC filings from 10 companies. I turned a coursework notebook into a tested, live product that combines keyword and meaning-based search, and does its sums with a calculator tool instead of letting the model guess. On 15 test questions with a checkable figure, it got all 15 right.",
    tags: ["Python", "LangChain", "ChromaDB", "RAGAS", "Hybrid Retrieval", "Gemini", "FastAPI", "Next.js"],
    githubUrl: "https://github.com/HarisTahir2003/finrag",
    liveUrl: "https://finrag-74n.pages.dev/",
    images: ["/finrag-ksweep.png"],
    pdfs: [{ name: "Original Coursework Report", url: "/Finance_Project_Report.pdf" }],
  },
  {
    category: "Software Engineering",
    title: "Power Zone Inventory Management System",
    description:
      "A production inventory platform for an enterprise diesel generator manufacturer.",
    details:
      "An inventory system for Power Zone, a diesel generator manufacturer, that replaced its spreadsheets and tracks stock from shipment to finished order. I designed and built it end to end. The hardest part was keeping stock accurate when several people edit it at once, which I solved with locking and balance checks inside the database. Client-reported stock mismatches fell by over 98%.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Vercel"],
    githubUrl: "",
    images: ["/IMS1.webp", "/IMS2.webp", "/IMS3.webp"],
    pdfs: [],
  },
  {
    category: "Software Engineering",
    title: "HealthSync",
    description:
      "Telemedicine app connecting patients directly to verified doctors.",
    details:
      "A telemedicine app where patients find verified doctors, book appointments and chat with them. I led a five-person team that shipped the original Android app in 2025, then rewrote the backend on my own in 2026. The new version makes double-booking impossible at the database level, even if two patients tap the same slot at once, and is covered by 89 automated tests.",
    tags: ["React Native", "Expo", "TypeScript", "FastAPI", "PostgreSQL", "Firebase", "pytest"],
    githubUrl: "https://github.com/HarisTahir2003/healthsync",
    images: ["/healthsync-1.webp", "/healthsync-2.webp", "/healthsync-3.webp", "/healthsync-4.webp", "/healthsync-5.webp", "/healthsync-6.webp"],
    pdfs: [{ name: "Original Course Report", url: "/HealthSync_Report.pdf" }],
  },
  {
    category: "DL/GenAI",
    title: "Automated Tuberculosis Detection",
    description:
      "Two-stage deep learning pipeline that segments the lungs, then detects tuberculosis in chest X-rays.",
    details:
      "A deep learning system that looks for tuberculosis in chest X-rays, built with one teammate in collaboration with the LUMS Computer Vision & Graphics Lab. It first isolates the lungs, then classifies only that area. We balanced 6,000 images from several public sources so the model wouldn't learn one source's quirks. It reached 99% accuracy, and heatmaps confirmed that it was looking at the lungs.",
    tags: ["PyTorch", "UNet++", "SEResNet50", "Swin Transformer", "GradCAM++"],
    githubUrl: "https://github.com/HarisTahir2003/Deep-Learning-Project-Group-17",
    images: [],
    pdfs: [],
  },
  {
    category: "Software Engineering",
    title: "Company Management System",
    description:
      "CRM and operations platform with a Chrome extension for lead capture, AI-personalized outreach and automated bookkeeping.",
    details:
      "A CRM and operations platform that replaces a stack of separate subscriptions for leads, outreach, accounting and project tracking. I built a Chrome extension that brings in 350–400 leads a week, and outreach emails personalised by Claude that cut manual work by over 75%. Receipts are read by a vision model and posted to the accounts automatically, taking about 5 seconds each instead of 60.",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Chrome Extension", "Claude API"],
    githubUrl: "",
    images: ["/CMS1.webp", "/CMS2.webp", "/CMS3.webp", "/CMS4.webp"],
    pdfs: [],
  },
  {
    category: "DL/GenAI",
    title: "HippoRAG Replication & Evaluation",
    description:
      "Replication and evaluation of the HippoRAG retrieval framework using Knowledge Graphs.",
    details:
      "A rebuild of HippoRAG, a NeurIPS 2024 method that helps language models answer questions whose evidence is spread across several documents. Working in a team of three, we swapped the paper's paid model for a small open one that runs on free GPUs. It found 63% of the supporting passages on HotpotQA, against 68.3% in the paper, and we traced most of the gap to the smaller model.",
    tags: ["GraphRAG", "Knowledge Graphs", "Data Engineering", "Data Analysis"],
    githubUrl: "https://github.com/HarisTahir2003/Data-Mining-Project",
    images: [],
    pdfs: [{ name: "Project Report", url: "/Final Report HippoRAG.pdf" }],
  },
  {
    category: "Software Engineering",
    title: "Multiplayer Ludo Game",
    description:
      "A full-stack, server-authoritative multiplayer Ludo game with real-time WebSockets.",
    details:
      "An online Ludo game where players join a room, chat and play on a shared live board. I put all the rules on the server, so dice rolls, moves and captures can't be faked from the browser. The hardest part was handling players who drop out: their session can be restored, and a computer player takes over after 10 seconds so the game never stalls.",
    tags: ["React", "TypeScript", "MongoDB", "Node.js", "REST APIs", "Socket.IO"],
    githubUrl: "https://github.com/HarisTahir2003/ludo-game",
    images: ["/ludo1.webp", "/ludo2.webp", "/ludo3.webp", "/ludo4.webp", "/ludo5.webp", "/ludo6.webp"],
    pdfs: [],
  },
  {
    category: "AI/ML",
    title: "Urdu Text Classification using Machine Learning models",
    description:
      "End-to-end NLP pipeline for multi-class categorization of Urdu news articles.",
    details:
      "A system that sorts Urdu news articles into five topics, built in a team of four. Urdu has few ready-made language tools, so we collected 2,750 articles from Pakistani news sites and cleaned the text with Urdu-specific processing. We then compared three models. A neural network came out on top at 97.45% accuracy, but a far simpler Naive Bayes model came within one point of it.",
    tags: ["NLP", "Naive Bayes", "Neural Networks", "Logistic Regression", "Web Scraping"],
    githubUrl: "https://github.com/HarisTahir2003/Machine-Learning-Project",
    images: [],
    pdfs: [{ name: "Project Report", url: "/ML_Project_Report.pdf" }],
  },
  {
    category: "AI/ML",
    title: "Micro-Robot Motion Prediction: ML Algorithm Analysis",
    description:
      "Predictive modeling system to track micro-robot trajectories in obstacle-dense environments.",
    details:
      "A model that predicts where a micro-robot will move next in a box full of obstacles, using positions tracked from 20 minutes of video. I wrote the K-Nearest Neighbours algorithm from scratch and compared different settings, then tested regression trees on the same data. Giving the trees more of the robot's recent path made predictions more accurate, but the gains soon levelled off.",
    tags: ["Machine Learning", "Time Series", "KNN", "Regression Trees", "Scikit-Learn", "Data Visualization"],
    githubUrl: "https://github.com/HarisTahir2003/AI_Project",
    images: ["/AIProj-1.webp", "/AIProj-2.webp"],
    pdfs: [],
  },
  {
    category: "AI/ML",
    title: "Study of Socioeconomic Inequality & Career Aspirations",
    description:
      "Statistical analysis of socioeconomic impacts on university major selection and career paths.",
    details:
      "A study of whether family income shapes which degree students in Pakistan choose. I co-led a team of four that surveyed 108 university students and analysed the answers in Python. The stereotype that technical degrees attract less affluent students didn't hold up: household spending had almost no link to choosing one (correlation 0.07). The sample was small and not random, so it's a signal rather than proof.",
    tags: [
      "Data Science",
      "pandas",
      "NumPy",
      "Seaborn",
      "Scikit-Learn",
      "Data Visualization",
      "Statistical Modeling",
    ],
    githubUrl: "https://github.com/HarisTahir2003/Data-Science-Project",
    images: ["/Data-1.webp", "/Data-2.webp", "/Data-3.webp"],
    pdfs: [{ name: "Project Report", url: "/DataScience_Project.pdf" }],
  },
];

/* -------------------------------------------------------------------------- */
/*  SKILLS & CERTIFICATES                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Logos shown in the sliding marquee at the top of the Skills section.
 * `slug` is the simple-icons key; brands simple-icons doesn't ship use
 * `slug: null` and fall back to a generic icon + name.
 */
export const techLogos: TechLogo[] = [
  { name: "Python", slug: "python" },
  { name: "TypeScript", slug: "typescript" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "FastAPI", slug: "fastapi" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Supabase", slug: "supabase" },
  { name: "PyTorch", slug: "pytorch" },
  { name: "LangChain", slug: "langchain" },
  { name: "Hugging Face", slug: "huggingface" },
  { name: "scikit-learn", slug: "scikitlearn" },
  { name: "Docker", slug: "docker" },
  { name: "Git", slug: "git" },
  { name: "Vercel", slug: "vercel" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "HTML / CSS"],
  },
  {
    title: "ML & AI",
    icon: "cpu",
    skills: ["PyTorch", "scikit-learn", "XGBoost", "LangChain", "ChromaDB", "RAGAS", "Hugging Face", "OpenCV", "Pandas", "NumPy"],
  },
  {
    title: "Web & Backend",
    icon: "terminal",
    skills: ["React", "Next.js", "Node.js", "FastAPI", "React Native (Expo)", "Laravel"],
  },
  {
    title: "Data & Infrastructure",
    icon: "database",
    skills: ["PostgreSQL", "Supabase", "MongoDB", "Firebase", "Docker", "GitHub Actions", "Vercel", "Git"],
  },
];

export const certificates: Certificate[] = [
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco",
    image: "/certificate1.webp",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    image: "/certificate2.webp",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco",
    image: "/certificate3.webp",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    image: "/certificate4.webp",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    image: "/certificate5.webp",
  },

  // TODO: add more certificates here ↓
];

/* -------------------------------------------------------------------------- */
/*  BLOG                                                                       */
/* -------------------------------------------------------------------------- */

// Empty until real posts are written; /blog returns 404 while this is empty.
export const blogPosts: BlogPost[] = [
];

/* -------------------------------------------------------------------------- */
/*  NAVIGATION  —  single-page anchors + standalone routes                     */
/* -------------------------------------------------------------------------- */

export type NavLink = { name: string; href: string };

/** Section anchors on the home page (smooth-scroll) */
export const sectionLinks: NavLink[] = [
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Skills", href: "/#skills" },
];

/** Standalone routes */
export const routeLinks: NavLink[] = [];
