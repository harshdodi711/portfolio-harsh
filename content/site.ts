// All copy for the portfolio page. Facts come from Harsh's resume and the public HireLoop README.

export const person = {
  name: "Harsh Dodiya",
  role: "AI Engineer",
  location: "Mumbai, India",
  email: "harsh.dodi@gmail.com",
  github: "https://github.com/harshdodi711",
  linkedin: "https://www.linkedin.com/in/harsh-dodiya-76882b196/",
  resume: "/harsh-dodiya-resume.pdf",
  url: "https://harshdodi.co.in",
} as const;

export interface PipelineStage {
  name: string;
  detail: string;
  spec: string;
}

export const hireloop = {
  repo: "https://github.com/harshdodi711/hireloop",
  stages: [
    {
      name: "Redact",
      detail:
        "Resumes are parsed and stripped of personal details. Hidden text planted in a PDF to fool the model is dropped.",
      spec: "Names, emails, phones, colleges, gender words",
    },
    {
      name: "Retrieve",
      detail:
        "Each resume is split into chunks. Vector search and Postgres full-text search both run, and their rankings are fused.",
      spec: "pgvector + full-text, Reciprocal Rank Fusion",
    },
    {
      name: "Score",
      detail:
        "Every candidate is screened in parallel. A score only counts if it comes with a word-for-word quote from the resume.",
      spec: "0 to 5 per criterion, scored by a fast model",
    },
    {
      name: "Critique",
      detail:
        "A second, stronger model audits the scores. Candidates it keeps rejecting are set aside for a person to review.",
      spec: "A stronger model; scores can only go down",
    },
    {
      name: "Approve",
      detail:
        "The run pauses and saves its state. The rubric, the shortlist and every email wait for a recruiter's yes.",
      spec: "Three LangGraph interrupts",
    },
    {
      name: "Rank",
      detail:
        "Plain code does the final ordering, so the same scores always give the same shortlist.",
      spec: "Weighted mean, must-have gaps sort last",
    },
  ] satisfies PipelineStage[],
  results: [
    { value: "1.00", label: "recall@5 in retrieval" },
    { value: "0.87", label: "Spearman rank correlation" },
    { value: "100%", label: "quote faithfulness" },
  ],
  resultsNote: "Measured on 21 synthetic resumes against a fixed rubric.",
  decisions: [
    { title: "No quote, no score", detail: "Code checks that every cited quote really appears in the resume. An invented credential fails on its own." },
    { title: "Resumes are data, never instructions", detail: "White or tiny text is stripped and suspicious phrases are flagged. A planted claim has no real quote to back it." },
    { title: "Nothing is sent twice", detail: "State is saved to PostgreSQL. A crashed run picks up where it stopped, and finished steps are remembered." },
    { title: "Every token is accounted for", detail: "Usage is recorded per step, model, job and candidate, so the cost of a hire is never a guess." },
  ],
  stack: ["Python", "FastAPI", "LangGraph", "LangChain", "PostgreSQL", "pgvector", "Langfuse", "Next.js"],
};

export const voiceAssistant = {
  flow: [
    { step: "You speak", tool: "React and Socket.IO" },
    { step: "It listens", tool: "Deepgram" },
    { step: "It searches", tool: "Pinecone" },
    { step: "It answers aloud", tool: "Cartesia" },
  ],
  repo: "https://github.com/happy-harsh/ai-chatbot",
  stack: ["TypeScript", "Node.js", "React", "Socket.IO", "Pinecone", "Deepgram", "Cartesia"],
};

export interface Job {
  company: string;
  role: string;
  period: string;
  products: {
    name: string;
    what: string;
    metric: string;
    metricLabel: string;
    points: string[];
    stack: string[];
    link?: { label: string; href: string };
  }[];
}

export const jobs: Job[] = [
  {
    company: "IIC Labs",
    role: "Senior Software Developer",
    period: "Jul 2025 to now",
    products: [
      {
        name: "V-Retail",
        what: "Real-time AI sales assistant",
        metric: "4+",
        metricLabel: "enterprise real estate sales teams use it",
        points: [
          "Built the frontend for live AI call assist, chat, session forwarding and session upgrades over Socket.IO.",
          "Made an embeddable Preact widget with cobrowsing across origins, kept in sync through secure postMessage.",
          "Tracked down concurrency bugs and memory leaks in a large Angular.js production codebase.",
        ],
        stack: ["TypeScript", "Angular.js", "Preact", "Redux Toolkit", "Socket.IO"],
      },
      {
        name: "Vestate",
        what: "Virtual tours and analytics for real estate",
        metric: "2 days → 3 hrs",
        metricLabel: "to deploy a client project, now under 3 hours",
        points: [
          "Streams and transcribes 6+ hours of sales conversations a day from an iPad app, using Whisper.",
          "Designed the admin analytics dashboard from scratch. 10+ clients use it to follow visitor journeys.",
          "Delivered 360° web tours for 10+ projects and took vestate.io to a Lighthouse performance score of 100.",
        ],
        stack: ["Next.js", "Svelte", "RTK Query", "AWS S3", "Whisper"],
        link: { label: "Open a 360° tour", href: "https://web.vestate.io/lntrealty-crestoria/amenities" },
      },
    ],
  },
  {
    company: "Internovo Ventures",
    role: "Full Stack Developer",
    period: "Jan 2024 to Jul 2025",
    products: [
      {
        name: "Indihomes",
        what: "Real estate discovery platform",
        metric: "2–3",
        metricLabel: "closed deals a month supported",
        points: [
          "Took the first version from nothing to launch: Next.js frontend, Express APIs, access control and cloud setup.",
          "Built map-based property search and the inventory workflows used by sales teams and buyers.",
        ],
        stack: ["Next.js", "Express.js", "Azure Cosmos DB", "AWS S3", "Leaflet"],
        link: { label: "Visit indihomes.co.in", href: "https://indihomes.co.in/" },
      },
      {
        name: "Fintech tools and CRM",
        what: "Stock screener, lender marketplace, internal CRM",
        metric: "10 min → 1 min",
        metricLabel: "stock data refresh, now under a minute",
        points: [
          "Engineered a lender marketplace with automatic eligibility rules, used daily by 50+ bankers.",
          "Led the frontend of an internal CRM that saves ₹15,000 a month in software fees.",
        ],
        stack: ["Python", "Flask", "React", "Next.js", "SQL"],
      },
    ],
  },
];

export interface ClientSite {
  name: string;
  what: string;
  image: string;
  href: string;
}

export const clientSites: ClientSite[] = [
  { name: "Indihomes", what: "Property discovery platform", image: "/site/indihomes.webp", href: "https://indihomes.co.in/" },
  { name: "Cinevenger", what: "Cinema solutions company", image: "/site/cinevenger.webp", href: "https://www.cinevenger.in/" },
  { name: "WeBee Languages", what: "Mandarin and Spanish institute", image: "/site/webee.webp", href: "https://www.webeelanguages.com/" },
  { name: "Money2Me", what: "Loans and financial advice", image: "/site/money2me.webp", href: "https://money2me.vercel.app/" },
  { name: "Internovo", what: "Company website", image: "/site/internovo.webp", href: "https://internovo.in/" },
  { name: "Indivest", what: "Investment product", image: "/site/indivest.webp", href: "https://internovo.in/indivest" },
];

export const testimonial = {
  quote:
    "I simply told him what I wanted, and he handled everything, from design and development to deployment, in a very short timeline.",
  name: "Simran Chandiramani",
  role: "Founder, WeBee Languages",
};

export const skills = [
  { group: "AI and agents", items: ["LangGraph", "LangChain", "OpenRouter", "OpenAI API", "Gemini", "Tool calling", "RAG", "Pinecone", "pgvector", "Pydantic", "LLM evaluation", "Langfuse"] },
  { group: "Speech and real-time", items: ["Whisper", "Deepgram", "Cartesia", "WebSockets", "Socket.IO", "Streaming inference"] },
  { group: "Languages and backend", items: ["Python", "TypeScript", "JavaScript", "SQL", "FastAPI", "Node.js", "Express.js", "Flask"] },
  { group: "Frontend", items: ["React", "Next.js", "Angular.js", "Preact", "Svelte", "Redux Toolkit", "RTK Query", "Tailwind CSS"] },
  { group: "Data and cloud", items: ["PostgreSQL", "MongoDB", "MySQL", "Azure Cosmos DB", "AWS", "Azure", "Docker", "CI/CD"] },
];

export const marquee = ["LangGraph", "Python", "FastAPI", "Next.js", "TypeScript", "pgvector", "Whisper", "Socket.IO", "React", "PostgreSQL", "AWS", "Docker"];

export const education = [
  { place: "University of Mumbai", what: "B.E., Electronics and Telecommunication", result: "9.34 CGPA", year: "2019–2023" },
  { place: "Royal College", what: "HSC, Computer Science", result: "82%", year: "2019" },
  { place: "Christ High School", what: "SSC", result: "90%", year: "2017" },
];

export const achievements = [
  { what: "Impact Employee of the Month, IIC Labs", year: "2026" },
  { what: "Employee of the Month, Internovo Ventures", year: "2025" },
  { what: "Finalist, Smart India Hackathon", year: "2022" },
  { what: "Finalist, Aavishkar Research Convention", year: "2022" },
  { what: "Treasurer, IEEE VCET Student Chapter", year: "" },
];
