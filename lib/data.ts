export type SkillCategory = {
  category: string;
  items: string[];
};

export const SKILLS: SkillCategory[] = [
  {
    category: "AI & LLM",
    items: [
      "RAG Pipelines",
      "Google Gemini",
      "OpenAI API",
      "Vector Embeddings",
      "ChromaDB",
      "MiniLM",
      "Whisper STT",
      "BLIP",
      "Vercel AI SDK",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "React Native (Expo)", "TypeScript", "JavaScript", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "FastAPI", "Python", "Prisma", "REST APIs", "JWT Auth", "RBAC", "C++"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Supabase", "MySQL", "SQL Server", "MongoDB"],
  },
  {
    category: "Data Engineering",
    items: ["SQL", "ETL Pipelines", "Apache Airflow", "Snowflake", "Snowpipe", "Pandas", "scikit-learn", "Power BI", "Streamlit"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (Lambda, S3, EC2, CloudWatch)", "Oracle Cloud (OCI)", "Azure", "Vercel", "Railway", "Render"],
  },
  {
    category: "Testing & Tools",
    items: ["Jest", "Unit & Integration Testing", "Git", "Claude Code (AI-assisted dev)", "Agile / Scrum"],
  },
];

export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string; // path in /public
  imageKind?: "app" | "diagram"; // "app" gets a browser-chrome frame, "diagram" gets a framed light card
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "quickreply-ai",
    name: "QuickReply AI",
    description:
      "Solo project. An AI WhatsApp assistant that answers customer questions from a business's own information, with a browser chat demo and Twilio WhatsApp messaging.",
    longDescription:
      "Built solo. A RAG pipeline (Gemini embeddings and gemini-2.5-flash) answers from a business knowledge base. Includes a landing page with an animated WhatsApp chat mockup, a browser chat demo with streaming replies that needs no Twilio setup, an admin dashboard (sample data) and a Twilio webhook for two-way WhatsApp messaging.",
    tech: ["Next.js 14", "TypeScript", "Google Gemini", "Twilio", "Recharts", "Vercel"],
    liveUrl: "https://quickreply-ai-blue.vercel.app",
    githubUrl: "https://github.com/ahmeraftab/quickreply-ai",
    image: "/quickreply-ai-1.png",
    imageKind: "app",
    featured: true,
  },
  {
    slug: "larch-market",
    name: "Larch Market: Marketplace with AI Listing Helper",
    description:
      "Solo project. A multi-vendor marketplace with buyer, seller and admin flows, live pricing, and a Gemini helper that suggests listing text from a photo.",
    longDescription:
      "Built solo. Buyers configure a product with a live price and check out, sellers manage listings and orders with live status updates, and an admin approves shops and listings. The AI helper suggests a title, description and alt text from a photo, and the seller chooses what to apply. Row-level security on every table, server-side price checks at checkout, unit and database tests, and Playwright end-to-end tests. Installs on phones as a PWA.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Google Gemini", "Playwright", "Vercel"],
    liveUrl: "https://mini-marketplace-six.vercel.app",
    githubUrl: "https://github.com/ahmeraftab/mini-marketplace",
    image: "/larch-market-1.png",
    imageKind: "app",
    featured: true,
  },
  {
    slug: "ai-resume-reviewer",
    name: "AI Resume Reviewer",
    description:
      "Solo project. Upload a PDF resume and get a structured AI review: overall score, strengths, weaknesses, ATS feedback, and job-description matching.",
    longDescription:
      "Built solo. A resume analysis tool with drag-and-drop PDF upload, an animated 0-10 score ring, and a tabbed breakdown (Overview, Strengths, Weaknesses, Suggestions, ATS, and Job Match when a job description is supplied). A FastAPI backend parses resumes with pdfplumber and calls Gemini for structured feedback. Reports can be downloaded.",
    tech: ["FastAPI", "Google Gemini", "pdfplumber", "JavaScript", "Vercel"],
    liveUrl: "https://ai-resume-reviewer-gold-theta.vercel.app",
    githubUrl: "https://github.com/ahmeraftab/ai-resume-reviewer",
    image: "/ai-resume-reviewer-2.png",
    imageKind: "app",
    featured: true,
  },
  {
    slug: "bella-cucina-ai-concierge",
    name: "Bella Cucina: AI Concierge",
    description:
      "Solo project. An AI concierge chatbot for a fictional Italian restaurant that answers from the restaurant's own information, with streaming replies.",
    longDescription:
      "Built solo. A RAG pipeline over 16 restaurant knowledge chunks, retrieved at runtime by cosine similarity, with token-by-token streaming through the Vercel AI SDK. The assistant is instructed to answer from the restaurant's information and to point guests to the restaurant's phone line when it lacks details. Includes a filterable menu page and a password-protected admin dashboard (sample data).",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Google Gemini", "Vercel AI SDK", "Framer Motion"],
    liveUrl: "https://bella-cucina-roan.vercel.app",
    githubUrl: "https://github.com/ahmeraftab/bella-cucina",
    image: "/bella-cucina-2.png",
    imageKind: "app",
    featured: true,
  },
  {
    slug: "automated-domain-expert-chatbot",
    name: "Multimodal RAG Assistant",
    description:
      "Final year team project: a multimodal RAG assistant that answers questions from users' documents by text, voice or image. No live demo is currently available.",
    longDescription:
      "Team project (final year). My contributions were retrieval, vector embeddings, vector search, prompt construction, and the Whisper and BLIP integrations. The system uses semantic chunking, MiniLM embeddings and ChromaDB vector search, with Google Gemini generating document-grounded answers. Whisper (speech to text) and BLIP (image captioning) are pretrained models integrated for voice and image input; they were not trained. Deployed on a Hostinger VPS with per-user data isolation, MySQL persistence and API-key access. The deployment has since expired.",
    tech: ["React", "FastAPI", "Google Gemini", "ChromaDB", "MiniLM", "Whisper STT", "BLIP", "MySQL", "Hostinger VPS"],
    image: "/domain-expert-chatbot-1.jpg",
    imageKind: "app",
    featured: true,
  },
  {
    slug: "customer-churn-prediction",
    name: "Customer Churn Prediction",
    description:
      "A machine learning app that predicts customer churn from account data, served through an interactive Streamlit interface.",
    longDescription:
      "End-to-end ML workflow: exploratory data analysis and preprocessing in a notebook, feature scaling and model export via scikit-learn, and an interactive Streamlit app that loads the trained model and scaler to serve live churn predictions.",
    tech: ["Python", "scikit-learn", "Streamlit", "Pandas"],
    githubUrl: "https://github.com/ahmeraftab/Customer-Churn-Prediction",
    image: "/customer-churn-prediction.png",
    imageKind: "diagram",
  },
  {
    slug: "spotify-data-pipeline",
    name: "Spotify Data Pipeline",
    description:
      "A serverless ETL pipeline that extracts Spotify playlist data, transforms it on AWS Lambda, and loads it into Snowflake via Snowpipe for real-time analytics.",
    longDescription:
      "Amazon CloudWatch triggers a daily Lambda function that pulls playlist track data from the Spotify API into a raw S3 bucket, which fires a second Lambda on an object-put trigger to clean and enrich the data into a transformed bucket. Snowpipe auto-ingests the transformed data into Snowflake in near real-time, where Power BI connects for dashboarding and analysis, in a fully serverless, event-driven pipeline end to end.",
    tech: ["Python", "AWS Lambda", "Amazon S3", "Amazon CloudWatch", "Snowflake", "Snowpipe", "Power BI"],
    githubUrl: "https://github.com/ahmeraftab/Spotify-AWS",
    image: "/spotify-data-pipeline.jpg",
    imageKind: "diagram",
  },
  {
    slug: "weather-data-etl-pipeline",
    name: "Weather Data ETL Pipeline",
    description:
      "A real-time ETL pipeline orchestrated with Apache Airflow, extracting live weather data and auto-loading it into Snowflake via Snowpipe.",
    longDescription:
      "Three coordinated Airflow DAGs: one validates the OpenWeatherMap API is healthy, a second extracts real-time weather data into S3, and a third transforms the raw data and triggers Snowpipe to load it into Snowflake, ready for querying and analysis immediately after ingestion.",
    tech: ["Python", "Apache Airflow", "Amazon S3", "Snowflake", "Snowpipe", "OpenWeatherMap API"],
    githubUrl: "https://github.com/ahmeraftab/RealTime_Weather_ETL_Pipeline",
    image: "/weather-data-etl-pipeline.png",
    imageKind: "diagram",
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  companyUrl?: string;
  start: string;
  end: string;
  bullets: string[];
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Full Stack AI Developer (Project-based)",
    company: "NexTek, Remote",
    start: "May 2026",
    end: "Present",
    bullets: [
      "eClients (commercial project delivered by our three-person team): I personally developed it and own its backend architecture and database design. A multi-tenant CRM with 30+ screens, 100+ permissions and five user roles, built with NestJS, Prisma, PostgreSQL on Supabase and Next.js, deployed on Oracle Cloud.",
      "Implemented the GPT-4o assistant in eClients that lets users query live business data in plain English, enforcing existing access permissions.",
      "Work directly with the client on requirements and write unit and integration tests with Jest.",
      "ePurchase (commercial project, three-person team): contributed to delivering an AI-powered procurement assistant using GPT-4o and .NET 8. My implementation contribution was limited.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Evolisyss, Karachi",
    start: "May 2025",
    end: "Mar 2026",
    bullets: [
      "Shipped web and mobile features (React, Next.js, React Native) for a multi-role service marketplace.",
      "Delivered 30+ employer and customer screens across web and mobile, covering job posts, applicants, chat, and notifications.",
      "Designed REST APIs and PostgreSQL data workflows for core features such as job posts, applications, chat and notifications.",
      "Built role-based dashboards for five user types and worked in agile sprints with frontend, backend and QA engineers across production releases.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "PhantomCave Game Development, Karachi",
    start: "Jul 2024",
    end: "Sep 2024",
    bullets: [
      "Designed SQL Server schemas for player authentication and game analytics.",
      "Served game data and player leaderboards through Node.js APIs and responsive web pages (HTML, CSS, JavaScript).",
    ],
  },
  {
    role: "Data Engineer Intern",
    company: "Bytewise Limited, Remote",
    start: "Jun 2024",
    end: "Sep 2024",
    bullets: [
      "Automated data workflows with AWS ETL pipelines (Lambda, Airflow on EC2) loading into S3.",
      "Built and maintained Snowflake data warehouses.",
      "Designed S3-based data storage.",
    ],
  },
];

export type EducationEntry = {
  degree: string;
  school: string;
  start: string;
  end: string;
};

export const EDUCATION: EducationEntry[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Bahria University, Karachi",
    start: "Mar 2022",
    end: "Jan 2026",
  },
  {
    degree: "A-Levels, Computer Science",
    school: "The American Foundation School",
    start: "Sep 2019",
    end: "Oct 2021",
  },
];
