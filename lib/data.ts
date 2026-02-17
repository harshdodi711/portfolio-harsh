// Portfolio data for Harsh Dodiya

export const personalInfo = {
  name: "Harsh Dodiya",
  title: "Senior Frontend Developer",
  yearsOfExperience: 10,
  email: "harsh.dodiya@example.com",
  location: "India",
  bio: "Passionate Senior Frontend Developer with 10+ years of experience crafting exceptional user experiences. I specialize in building scalable, performant web applications using React, Next.js, and TypeScript. Currently focused on creating innovative solutions at AdGlobal360 while pursuing freelance opportunities.",
};

export const socialLinks = {
  linkedin: "https://linkedin.com/in/harshdodiya",
  github: "https://github.com/harshdodiya",
  twitter: "https://twitter.com/harshdodiya",
};

export const experience = [
  {
    id: 1,
    company: "AdGlobal360",
    role: "Senior Frontend Developer",
    period: "2021 - Present",
    location: "Remote",
    description: "Leading frontend development for digital marketing solutions, architecting scalable React applications, and mentoring junior developers.",
    responsibilities: [
      "Architected and built scalable frontend applications using React, Next.js, and TypeScript",
      "Led a team of 5 developers, implementing best practices and code review processes",
      "Improved application performance by 40% through optimization techniques",
      "Integrated modern state management solutions (Redux, Zustand)",
      "Collaborated with design and backend teams to deliver seamless user experiences",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "Git"],
  },
  {
    id: 2,
    company: "Freelance",
    role: "Frontend Developer & Consultant",
    period: "2019 - Present",
    location: "Remote",
    description: "Helping startups and businesses build their web presence with modern frontend technologies.",
    responsibilities: [
      "Developed custom web applications for 15+ clients across various industries",
      "Provided technical consulting on frontend architecture and best practices",
      "Built responsive, accessible websites optimized for performance",
      "Implemented pixel-perfect UI/UX designs from Figma prototypes",
    ],
    technologies: ["React", "Vue.js", "Next.js", "Node.js", "WordPress", "Shopify"],
  },
  {
    id: 3,
    company: "NexeNovat Technologies",
    role: "Frontend Developer",
    period: "2017 - 2021",
    location: "India",
    description: "Full-stack frontend development for enterprise clients and startups.",
    responsibilities: [
      "Developed and maintained multiple client projects using React and Angular",
      "Created reusable component libraries for internal use",
      "Implemented RESTful API integrations and state management solutions",
      "Worked closely with UX designers to implement responsive designs",
    ],
    technologies: ["React", "Angular", "JavaScript", "HTML/CSS", "SASS", "Webpack"],
  },
  {
    id: 4,
    company: "Master Software",
    role: "Junior Frontend Developer",
    period: "2015 - 2017",
    location: "India",
    description: "Started my journey in web development, building websites and web applications.",
    responsibilities: [
      "Developed responsive websites using HTML, CSS, and JavaScript",
      "Learned and implemented jQuery for interactive features",
      "Collaborated with senior developers on various client projects",
      "Gained experience in version control with Git",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "Git"],
  },
];

export const skills = {
  frontend: [
    { name: "React", level: 95, icon: "Atom" },
    { name: "Next.js", level: 90, icon: "Triangle" },
    { name: "TypeScript", level: 88, icon: "Code2" },
    { name: "Vue.js", level: 82, icon: "Triangle" },
    { name: "JavaScript", level: 95, icon: "FileCode" },
    { name: "Tailwind CSS", level: 92, icon: "Palette" },
    { name: "HTML/CSS", level: 95, icon: "Globe" },
  ],
  backend: [
    { name: "Node.js", level: 75, icon: "Server" },
    { name: "Express", level: 70, icon: "Zap" },
    { name: "REST APIs", level: 85, icon: "Plug" },
    { name: "GraphQL", level: 65, icon: "Hexagon" },
  ],
  tools: [
    { name: "Git", level: 90, icon: "GitBranch" },
    { name: "Webpack", level: 75, icon: "Package" },
    { name: "Vite", level: 85, icon: "Zap" },
    { name: "Figma", level: 70, icon: "PenTool" },
    { name: "VS Code", level: 95, icon: "Code" },
  ],
  design: [
    { name: "Responsive Design", level: 90, icon: "Smartphone" },
    { name: "UI/UX", level: 80, icon: "Sparkles" },
    { name: "Accessibility", level: 85, icon: "CheckCircle" },
  ],
};

export const education = [
  {
    id: 1,
    degree: "Bachelor of Computer Engineering",
    institution: "Gujarat Technological University",
    period: "2011 - 2015",
    location: "Gujarat, India",
    description: "Graduated with First Class honors. Focused on software development, algorithms, and web technologies.",
  },
];

export const accomplishments = [
  {
    id: 1,
    title: "Employee of the Year 2023",
    organization: "AdGlobal360",
    year: "2023",
    description: "Recognized for outstanding contributions to frontend architecture and team leadership.",
  },
  {
    id: 2,
    title: "Open Source Contributor",
    organization: "GitHub Community",
    year: "2022",
    description: "Contributed to multiple React and Next.js open-source projects with 500+ combined stars.",
  },
  {
    id: 3,
    title: "Tech Speaker",
    organization: "React Meetup Gujarat",
    year: "2023",
    description: "Delivered talks on React performance optimization and modern frontend practices.",
  },
  {
    id: 4,
    title: "Mentor of the Quarter",
    organization: "NexeNovat Technologies",
    year: "2020",
    description: "Mentored 15+ junior developers, helping them grow into senior roles.",
  },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard for e-commerce platforms with real-time analytics, inventory management, and order tracking features.",
    image: "/images/projects/dashboard.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Zustand"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Social Media App",
    description: "A modern social media platform with real-time messaging, post sharing, and user profiles. Built with focus on performance and scalability.",
    image: "/images/projects/social.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Portfolio Template",
    description: "A minimal and elegant portfolio template for developers. Features dark mode, responsive design, and smooth animations.",
    image: "/images/projects/portfolio.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Task Management Tool",
    description: "A collaborative task management application with drag-and-drop boards, team collaboration, and progress tracking.",
    image: "/images/projects/taskapp.jpg",
    technologies: ["React", "TypeScript", "Redux", "Firebase", "DnD Kit"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Weather Forecast App",
    description: "A beautiful weather application with location-based forecasts, interactive maps, and severe weather alerts.",
    image: "/images/projects/weather.jpg",
    technologies: ["Vue.js", "Tailwind CSS", "OpenWeather API", "Pinia"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Blog CMS",
    description: "A headless CMS for blogging with markdown support, SEO optimization, and an intuitive admin interface.",
    image: "/images/projects/blog.jpg",
    technologies: ["Next.js", "MDX", "Prisma", "PostgreSQL", "NextAuth"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export const freelanceServices = {
  stats: {
    years: "5+",
    projects: "50+",
    clients: "30+",
    satisfaction: "98%",
  },
  services: [
    {
      title: "Custom Web Development",
      description: "Building custom web applications tailored to your business needs with modern technologies.",
      icon: "💻",
    },
    {
      title: "React/Next.js Development",
      description: "Specialized expertise in React ecosystem for building performant, scalable applications.",
      icon: "⚛️",
    },
    {
      title: "UI/UX Implementation",
      description: "Pixel-perfect implementation of designs with focus on accessibility and user experience.",
      icon: "🎨",
    },
    {
      title: "Performance Optimization",
      description: "Analyzing and optimizing web applications for better performance and SEO rankings.",
      icon: "⚡",
    },
    {
      title: "Technical Consulting",
      description: "Providing expert advice on frontend architecture, technology choices, and best practices.",
      icon: "📋",
    },
    {
      title: "Code Review & Refactoring",
      description: "Reviewing existing codebases and refactoring for improved maintainability and performance.",
      icon: "🔍",
    },
  ],
};

export const bucketList = [
  { id: 1, text: "Build an open-source project with 1000+ stars", completed: true },
  { id: 2, text: "Speak at a major tech conference", completed: true },
  { id: 3, text: "Contribute to React core or a major library", completed: false },
  { id: 4, text: "Launch a successful SaaS product", completed: false },
  { id: 5, text: "Write a technical book", completed: false },
  { id: 6, text: "Mentor 100+ developers", completed: true },
  { id: 7, text: "Build a full-stack app entirely in TypeScript", completed: true },
  { id: 8, text: "Live and work from a different country for a month", completed: false },
  { id: 9, text: "Create a YouTube channel for developers", completed: false },
  { id: 10, text: "Master Rust or Go for backend development", completed: false },
  { id: 11, text: "Contribute to Web standards or specifications", completed: false },
  { id: 12, text: "Build a game that gets featured", completed: false },
];

export const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications: Best Practices",
    excerpt: "Learn the key principles and patterns for building React apps that scale gracefully as your team and codebase grow.",
    date: "2024-12-15",
    readTime: "8 min read",
    category: "React",
    slug: "building-scalable-react-applications",
  },
  {
    id: 2,
    title: "Next.js 15 Features You Should Know",
    excerpt: "An in-depth look at the latest features in Next.js 15 and how they can improve your development workflow.",
    date: "2024-11-28",
    readTime: "6 min read",
    category: "Next.js",
    slug: "nextjs-15-features",
  },
  {
    id: 3,
    title: "Mastering TypeScript Generic Types",
    excerpt: "A comprehensive guide to understanding and using TypeScript generics to write more flexible and reusable code.",
    date: "2024-11-10",
    readTime: "10 min read",
    category: "TypeScript",
    slug: "mastering-typescript-generics",
  },
  {
    id: 4,
    title: "The Future of Frontend Development in 2025",
    excerpt: "Exploring emerging trends, technologies, and practices that will shape the future of frontend development.",
    date: "2024-10-25",
    readTime: "7 min read",
    category: "Industry",
    slug: "future-of-frontend-2025",
  },
];

export const contactInfo = {
  email: "harsh.dodiya@example.com",
  availability: "Open to freelance opportunities and full-time roles",
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/in/harshdodiya", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com/harshdodiya", icon: "github" },
    { name: "Twitter", url: "https://twitter.com/harshdodiya", icon: "twitter" },
  ],
};

// Navigation sections for smooth scrolling
export const navSections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "freelance", label: "Freelance" },
  { id: "bucket-list", label: "Bucket List" },
  { id: "blogs", label: "Blogs" },
  { id: "contact", label: "Contact" },
];
