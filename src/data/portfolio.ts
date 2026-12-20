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

export type Contribution = {
  title: string;
  content: string;
};

export type ProjectDetails = {
  overview: string;
  contributions: Contribution[];
};

export type ProjectCategory =
  | "AI/ML"
  | "DL/GenAI"
  | "Software Engineering";

export type Project = {
  category: ProjectCategory;
  title: string;
  description: string;
  details: ProjectDetails;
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
    details: {
      overview:
        "A multi-tenant, multi-vendor SaaS that automates certificate-of-insurance compliance for property managers and general contractors across 18 capabilities: it reads each certificate, checks it against contract requirements, flags suspected forgeries and chases vendors before their cover lapses.",
      contributions: [
        {
          title: "Structured LLM Extraction",
          content:
            "Reads each ACORD certificate with the Claude API under a forced-tool schema, so every extraction returns structured data rather than free text that has to be parsed downstream.",
        },
        {
          title: "Compliance Engine",
          content:
            "Judges each certificate against organisation-, project- or party-level requirements, flags suspected forgeries, and chases vendors automatically before cover lapses.",
        },
        {
          title: "Tenant Isolation",
          content:
            "Isolates tenants in PostgreSQL with row-level security on all 31 tables plus 6 foreign-key triggers, so no customer can reach another's data even through an application bug.",
        },
        {
          title: "Predictable AI Cost",
          content:
            "Prices every model call with a free token count before any billable call is made, making cost predictable per document.",
        },
      ],
    },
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
    details: {
      overview:
        "An agentic retrieval-augmented generation system over 50 SEC 10-K filings from 10 companies. It downloads filings from EDGAR, converts the filing HTML (tables included) into retrievable text, and puts a tool-calling agent in front of it that can both look facts up and compute with them. It began as a coursework notebook and was rebuilt as an installable Python package with 413 offline tests, a FastAPI service on Google Cloud Run and a Next.js interface on Cloudflare Pages that ticks every figure matching a source passage or calculation.",
      contributions: [
        {
          title: "Hybrid Retrieval & Reranking",
          content:
            "Fused BM25 and dense retrieval by reciprocal rank fusion, then reordered with a cross-encoder: the right passage retrieved on 30 of 30 labelled probes and MRR 0.84 (0.695 with vector search alone), with faithfulness of 0.975. The agent puts the right figure in the answer on 15 of 15 questions with a checkable figure.",
        },
        {
          title: "Evaluation That Catches Regressions",
          content:
            "Built three evaluation tiers and a retrieval quality gate that runs on every pull request with no API key. A sweep over 13 values of k showed k=15 saturated the retrieval metrics at 28% fewer tokens but cut answer faithfulness to 0.65, so k=20 shipped instead. Checking the test questions themselves found six errors in the expected answers.",
        },
        {
          title: "Tool-Calling Agent",
          content:
            "Gave the agent an AST-whitelisted calculator tool so financial ratios are computed rather than hallucinated.",
        },
        {
          title: "Data Correctness",
          content:
            "Found and fixed a fiscal-year metadata bug that had corrupted six of the ten default tickers; filter accuracy (right company, right year) now holds at 1.00.",
        },
      ],
    },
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
    details: {
      overview:
        "Delivered an end-to-end, production inventory management system for Power Zone, an enterprise diesel generator manufacturer, replacing a legacy spreadsheet process and cutting client-reported inventory mismatches by over 98%.",
      contributions: [
        {
          title: "Full-Stack Delivery",
          content:
            "Designed and shipped the complete operational flow covering shipments, factory receiving, engine and alternator coupling, order creation and fulfillment, and stock adjustments.",
        },
        {
          title: "Concurrency-Safe Engine",
          content:
            "Engineered a derived stock model on atomic PostgreSQL functions, using row-level and advisory locking with post-write balance guards to guarantee accurate stock under simultaneous edits.",
        },
        {
          title: "Access Control and Security",
          content:
            "Built role-based access control across all 8 modules, enforced in PostgreSQL with row-level security, server-side authentication guards and session revocation; two months in production with zero data-integrity incidents.",
        },
        {
          title: "Analytics and Reporting",
          content:
            "Developed a real-time dashboard with inventory matrices by rating and one-click CSV and Excel exports.",
        },
      ],
    },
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
    details: {
      overview:
        "A telemedicine app that connects patients directly to verified doctors for search, booking and in-app consultation. I led a 5-person Agile team through the original build (Django and MongoDB, 2025), then rewrote it on my own onto FastAPI and PostgreSQL with 89 automated tests (2026).",
      contributions: [
        {
          title: "Team Lead (2025)",
          content:
            "Led a 5-person team through end-to-end delivery of the original build: appointment booking, live in-app chat, email notifications and an AI chatbot for routine patient queries, shipped as an Android build.",
        },
        {
          title: "Solo Rewrite (2026)",
          content:
            "Rewrote the backend onto FastAPI and PostgreSQL with Firebase token authentication, double-booking prevented in the database, and 89 automated tests.",
        },
        {
          title: "Doctor Verification",
          content:
            "Built a credential upload and review flow backed by Firebase and Cloudinary, with an admin console for verifying doctors.",
        },
      ],
    },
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
    details: {
      overview:
        "A Deep Learning course project, built with one teammate in collaboration with the LUMS Computer Vision & Graphics Lab: a two-stage pipeline that first segments the lungs with UNet++, then classifies the segmented X-ray for tuberculosis.",
      contributions: [
        {
          title: "Data Curation",
          content:
            "Curated a balanced 6,000-image training set from 11,000+ public chest X-rays across multiple repositories, so the model does not learn one source's imaging quirks.",
        },
        {
          title: "Segmentation-First Pipeline",
          content:
            "UNet++ lung segmentation (0.96 Dice) feeding an SEResNet50 classifier reached 99% accuracy and 0.99 macro F1; a Swin Transformer baseline reached 96.28%.",
        },
        {
          title: "Explainability",
          content:
            "Used GradCAM++ heatmaps to verify that the classifier attends to pulmonary regions rather than image artifacts.",
        },
        {
          title: "Write-Up",
          content:
            "Documented the methodology and evaluation (IoU, F1, sensitivity) in a research manuscript (unpublished).",
        },
      ],
    },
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
    details: {
      overview:
        "A modular CRM and business-operations platform covering lead generation, outreach, accounting and project tracking, built to replace a stack of separate SaaS subscriptions.",
      contributions: [
        {
          title: "Browser-to-CRM Lead Ingestion",
          content:
            "A Manifest V3 Chrome extension that intercepts network responses (more stable than DOM scraping alone) to pull contacts from lead generation tools into the CRM, processing 350–400 leads a week.",
        },
        {
          title: "Automated Outreach",
          content:
            "A two-way IMAP/SMTP email system that personalizes outreach with the Claude API, with throttled sending queues and a test-mode gate against accidental live sends, cutting manual outreach time by over 75%.",
        },
        {
          title: "Automated Double-Entry Accounting",
          content:
            "Receipts parsed by a vision model and posted to the ledger automatically, cutting per-receipt entry from about 60 seconds to 5 and producing trial balances, income statements and balance sheets.",
        },
        {
          title: "Project Hub",
          content:
            "Milestone tracking with per-project P&L, an AES-256-GCM encrypted credentials vault and automated handover exports.",
        },
      ],
    },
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
    details: {
      overview:
        "Reengineered and evaluated HippoRAG, a retrieval framework mapping human memory indexing theory onto LLMs and Knowledge Graphs for multi-hop question answering.",
      contributions: [
        {
          title: "Exploratory Data Analysis",
          content:
            "Developed a data pipeline to normalize multi-schema datasets, validating passage lengths, hop-count distributions, and corpus filtration characteristics.",
        },
        {
          title: "Modular System Architecture",
          content:
            "Engineered a custom Python package using igraph for accelerated PageRank routing, abstract LLM layers, and a hybrid dense-graph scoring engine.",
        },
        {
          title: "Resource Optimization",
          content:
            "Executed the pipeline using 4-bit quantized open-weight models on cloud GPUs, implementing state checkpointing and soft time guards across 40 compute hours.",
        },
        {
          title: "Analytical Evaluation",
          content:
            "Benchmarked multi-hop recall metrics and analyzed open-weight LLM failure modes, compiling the insights into a formal NeurIPS style technical report.",
        },
      ],
    },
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
    details: {
      overview:
        "Engineered a full-stack, server-authoritative multiplayer Ludo game featuring real-time WebSocket communication, dynamic matchmaking, and automated AI fault tolerance.",
      contributions: [
        {
          title: "Event-Driven Architecture",
          content:
            "Implemented a bi-directional, real-time communication layer using Socket.IO to handle synchronized gameplay events, including dice rolls, token movements, in-game room chats, and live activity logs.",
        },
        {
          title: "Server-Authoritative Logic",
          content:
            "Developed a complete Ludo rules engine in TypeScript to compute valid moves, safe-zone captures, turn timers, and victory standings entirely on the backend.",
        },
        {
          title: "Matchmaking & Resiliency",
          content:
            "Built a dynamic room management system supporting live lobby broadcasting, automatic player color allocation, session restoration, and a 10-second AI takeover fallback to maintain gameplay continuity if a user disconnects.",
        },
        {
          title: "State Persistence & Metrics",
          content:
            "Designed a MongoDB schema and REST API to manage user accounts, calculate ranked coin reward distributions based on player counts, and track historical match data for a global leaderboard.",
        },
      ],
    },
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
    details: {
      overview:
        "Developed a comprehensive NLP pipeline to categorize Urdu-language news articles into five distinct categories: Entertainment, Business, Sports, Technology, and International. This project addressed the challenges of processing low-resource languages by implementing custom scraping and specialized linguistic preprocessing.",
      contributions: [
        {
          title: "Data Acquisition",
          content:
            "Engineered custom Python scripts to scrape 2,750+ articles from premier news outlets including Geo Urdu, Jang, and Dunya News.",
        },
        {
          title: "Linguistic Preprocessing",
          content:
            "Leveraged the LughaatNLP library to implement text normalization, including lemmatization, stemming, and stopword removal tailored for Urdu script.",
        },
        {
          title: "Comparative Modeling",
          content:
            "Built and evaluated three supervised learning architectures: Multinomial Naive Bayes, Multiclass Logistic Regression, and a Feedforward Neural Network.",
        },
        {
          title: "Performance Metrics",
          content:
            "Achieved a peak accuracy of 97.45% and an F1-score of 0.97 using the Neural Network model, outperforming traditional statistical baselines.",
        },
        {
          title: "End-to-End Documentation",
          content:
            "Authored a technical report visualizing model comparisons and detailing the practical application of deep learning in regional language processing.",
        },
      ],
    },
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
    details: {
      overview:
        "Developed a predictive modeling system to track micro-robot trajectories in obstacle-dense environments using K-Nearest Neighbors (KNN) and Regression Trees.",
      contributions: [
        {
          title: "Custom Algorithm Engineering",
          content:
            "Built a KNN algorithm from scratch in Python using custom Euclidean distance and tie-handling functions, optimizing model performance by evaluating RMSE trends against varying k-values to prevent overfitting.",
        },
        {
          title: "Temporal & Predictive Modeling",
          content:
            "Implemented a temporal 'lookback' mechanism to capture time-series dependencies, enabling the model to predict future coordinates based on historical movement data.",
        },
        {
          title: "Trajectory Visualization & Validation",
          content:
            "Developed a comparative visualization suite to map actual robot paths against algorithmic predictions, validating the model's spatial accuracy and generalization.",
        },
      ],
    },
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
    details: {
      overview:
        "Co-led a team of four in the end-to-end development of a data science research project analyzing the impact of socioeconomic inequality on academic major selection and career aspirations among university students, using real survey data and statistical modeling to derive actionable insights.",
      contributions: [
        {
          title: "Data Collection & Analysis",
          content:
            "Designed and analyzed a multi-university survey using Python (pandas, NumPy) to explore relationships between income indicators, field of study, and career intent.",
        },
        {
          title: "Statistical Modeling",
          content:
            "Built and evaluated a logistic regression model with scikit-learn to assess the influence of socioeconomic factors on technical vs. non-technical major choices.",
        },
        {
          title: "Visualization & Reporting",
          content:
            "Created data visualizations with Matplotlib and Seaborn and published analytical findings through well-documented Medium articles.",
        },
      ],
    },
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
