export const portfolioConfig = {
  name: "Sandeep Kumar",
  title: "AI Engineer & Full-Stack Developer",
  availability: {
    openToWork: true,
    label: "Open to opportunities",
  },
  hero: {
    heading: "Building Intelligent Systems.\nCrafting Digital Experiences.",
    subheading:
      "I'm Sandeep Kumar, an AI & Full-Stack Developer passionate about building intelligent applications, AI-powered systems, and scalable digital products.",
  },
  summary:
    "Software Developer with strong foundations in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks. Experienced in building full-stack applications using Python, FastAPI, JavaScript, React.js, Node.js, and PostgreSQL. Familiar with AI/LLM technologies, including LangGraph, RAG, vector databases, OpenAI and Anthropic APIs, with an interest in developing intelligent AI agents, voice-enabled applications, and scalable automation solutions.",
  education: {
    institute: "National Institute of Technology Delhi",
    degree: "B.Tech in Electronics and Communication Engineering",
    years: "2023-2027",
  },
  links: {
    resume: "#",
    github: "https://github.com/your-github-username",
    linkedin: "https://www.linkedin.com/in/your-linkedin-username",
    leetcode: "https://leetcode.com/your-leetcode-username",
    email: "your.email@example.com",
  },
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["Python", "C", "C++", "JavaScript"],
  },
  {
    title: "AI & LLM Engineering",
    items: [
      "LangGraph",
      "OpenAI API",
      "Anthropic API",
      "MCP",
      "RAG",
      "Embeddings",
      "AI Agents",
    ],
  },
  {
    title: "Backend Development",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Frontend Development",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Databases & Vector Stores",
    items: ["PostgreSQL", "MySQL", "MongoDB", "pgvector","Postman","vectordb"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS EC2", "AWS S3", "AWS IAM", "Git", "GitHub", "Linux"],
  },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
};

export type VlogVideo = {
  title: string;
  platform: string;
  url: string;
  duration: string;
  description: string;
};

export type VlogQuote = {
  text: string;
  context: string;
};

export const projects: Project[] = [
  {
    title: "FoodBridge",
    description:
      "A surplus food redistribution platform connecting restaurants, caterers, and event organizers with nearby shelters and NGOs.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: [
      "Donation management",
      "Role-based authentication",
      "NGO and volunteer workflows",
      "Analytics dashboard",
      "1000+ donation records",
      "Meals saved and CO2 offset tracking",
    ],
    githubUrl: "https://github.com/your-github-username/foodbridge",
    image: "/projects/foodbridge.svg",
  },
  {
    title: "RAG-Based AI Document Assistant",
    description:
      "An AI-powered document assistant that allows users to upload documents and ask natural language questions.",
    stack: [
      "Python",
      "FastAPI",
      "React.js",
      "MongoDB Atlas Vector Search",
      "Sentence Transformers",
      "Groq API",
      "JWT",
    ],
    features: [
      "Document processing",
      "Text chunking",
      "Semantic search",
      "Retrieval-Augmented Generation",
      "Llama 3.1 through Groq API",
      "Source citations",
      "Conversational memory",
      "JWT authentication",
    ],
    githubUrl:
      "https://github.com/your-github-username/rag-document-assistant",
    image: "/projects/rag-assistant.svg",
  },
  {
    title: "URL Shortener",
    description:
      "A full-stack URL shortening application with authentication, custom short URLs, QR code generation, and URL analytics.",
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "JWT", "QR Code"],
    features: [
      "Custom short URLs",
      "QR code generation",
      "Visit-history analytics",
      "URL expiration",
      "JWT authentication",
      "Link management",
    ],
    githubUrl: "https://github.com/your-github-username/url-shortener",
    image: "/projects/url-shortener.svg",
  },
  {
    title: "Finance & Expense Tracker",
    description:
      "A full-stack finance and expense tracking application with JWT authentication, user profile management, and responsive React interfaces.",
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    features: [
      "JWT authentication and secure user sessions",
      "User profile management",
      "Expense and finance data CRUD operations",
      "RESTful APIs built with Express.js",
      "MongoDB-backed persistent data layer",
      "Axios-based frontend-backend integration",
      "Performance-focused API and database operations",
      "Responsive React-based interfaces",
    ],
    githubUrl:
      "https://github.com/your-github-username/finance-expense-tracker",
    image: "/projects/finance-expense-tracker.svg",
  },
];

export const vlogVideos: VlogVideo[] = [
  {
    title: "Building AI Agent Workflows with LangGraph",
    platform: "YouTube",
    url: "#",
    duration: "12:40",
    description:
      "A practical breakdown of planning, tool-calling, and state management for production AI agents.",
  },
  {
    title: "FastAPI + React Full-Stack Setup in TypeScript",
    platform: "YouTube",
    url: "#",
    duration: "9:55",
    description:
      "How to structure a scalable frontend-backend workflow with clean APIs and auth-ready architecture.",
  },
  {
    title: "RAG System Design for Document Assistants",
    platform: "YouTube",
    url: "#",
    duration: "14:18",
    description:
      "From chunking to retrieval quality and answer grounding with citations and conversational memory.",
  },
];

export const vlogQuotes: VlogQuote[] = [
  {
    text: "Build systems that think clearly before they scale quickly.",
    context: "AI engineering principle",
  },
  {
    text: "Great developer experience is a product feature, not a luxury.",
    context: "Full-stack product mindset",
  },
  {
    text: "Ship small, measure deeply, improve continuously.",
    context: "Execution philosophy",
  },
];

export const capabilities = [
  "AI-powered applications",
  "Retrieval-Augmented Generation systems",
  "Intelligent AI agents",
  "REST API development",
  "Full-stack web applications",
  "Database-driven applications",
  "Automation workflows",
];

export const achievements = [
  {
    value: 400,
    suffix: "+",
    label: "LeetCode problems solved",
  },
  {
    value: 2,
    suffix: "nd",
    label: "Prize at DTU Hackathon for Smart Blood Donation Application",
  },
  {
    value: 2026,
    prefix: "ZEAL ",
    label: "Best Athlete Award",
  },
  {
    value: 1,
    suffix: "x",
    label: "Recognized as Best Bowler in Cricket",
  },
];
