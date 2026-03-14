// Portfolio data for Harsh Nitesh Dodiya


import {
  X,
  Home,
  User,
  FolderOpen,
  Mail,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: FolderOpen },
];

export const personalInfo = {
  name: "Harsh Nitesh Dodiya",
  title: "Full Stack Developer",
  yearsOfExperience: 2,
  email: "harsh.dodi@gmail.com",
  phone: "+91 7506549896",
  location: "Mumbai, India",
  bio: "I build things that work. Currently crafting clean code at IIC Labs. Always building.",
  profileImage: "/me.png",
};

export const socialLinks = {
  linkedin: "https://linkedin.com/in/harshdodiya",
  github: "https://github.com/harshdodiya",
  twitter: "https://twitter.com/harshdodiya",
};

export const experience = [
  {
    id: 1,
    company: "IIC Labs",
    role: "SDE - Frontend",
    period: "July 2025 - Present",
    location: "Mumbai",
    description: "Building and optimizing frontend apps with React & AngularJS. Writing clean code, shipping features.",
    responsibilities: [
      "Collaborating with backend teams to integrate APIs for features and ensure seamless functionality",
      "Developing, refactoring, and optimizing code written in React and AngularJS, improving application performance and maintainability",
      "Applying best coding practices, debugging, and resolving technical issues",
      "Working in an agile environment with continuous integration and deployment",
    ],
    technologies: ["React.js", "AngularJS", "JavaScript", "TypeScript", "Git", "REST APIs"],
  },
  {
    id: 2,
    company: "Internovo Ventures Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "Jan 2024 – July 2025",
    location: "Mumbai",
    description: "Shipped 5+ products from zero to one. Real estate, CRM, fintech—built it all. Cut costs by ₹15K/month, boosted efficiency by 50 users daily.",
    responsibilities: [
      "Developed a dynamic real estate platform from scratch, streamlining property listings and broker network management",
      "Led front-end architecture for a custom CRM system with Next.js and Tailwind CSS, integrating REST APIs and third-party payment gateways (Cashfree, PayU)",
      "Reduced operational costs by Rs.15,000/month through efficient CRM implementation",
      "Engineered a lender marketplace portal with Next.js, Express.js, and MySQL, enabling automated loan applicant filtering",
      "Increased daily banker efficiency by 50 users through automated filtering system",
      "Redesigned authentication system from password-based to mobile OTP-based, improving security and user experience",
      "Built a live stock screener with React, Flask, and Redis, reducing data refresh time from 10 minutes to under 1 minute",
      "Improved trading insights and increased stakeholder profits by 20% through real-time data delivery",
      "Developed responsive websites for the organization and products, ensuring engaging user experience",
    ],
    technologies: ["Next.js", "React.js", "Node.js", "Express.js", "Flask", "MySQL", "Redis", "Tailwind CSS", "TypeScript", "REST APIs", "Cashfree", "PayU"],
  },
];

export const skills = {
  frontend: [
    { name: "React.js", level: 90, icon: "Atom" },
    { name: "Next.js", level: 85, icon: "Triangle" },
    { name: "TypeScript", level: 82, icon: "Code2" },
    { name: "AngularJS", level: 78, icon: "Triangle" },
    { name: "JavaScript", level: 90, icon: "FileCode" },
    { name: "HTML/CSS", level: 92, icon: "Globe" },
    { name: "Tailwind CSS", level: 88, icon: "Palette" },
    { name: "Redux Toolkit", level: 80, icon: "Zap" },
  ],
  backend: [
    { name: "Node.js", level: 85, icon: "Server" },
    { name: "Express.js", level: 82, icon: "Zap" },
    { name: "Python", level: 75, icon: "FileCode" },
    { name: "Flask", level: 70, icon: "Server" },
    { name: "REST APIs", level: 90, icon: "Plug" },
    { name: "Java", level: 65, icon: "FileCode" },
    { name: "C++", level: 70, icon: "FileCode" },
  ],
  database: [
    { name: "MySQL", level: 85, icon: "Database" },
    { name: "MongoDB", level: 80, icon: "Database" },
    { name: "PostgreSQL", level: 78, icon: "Database" },
    { name: "Redis", level: 75, icon: "Database" },
    { name: "Azure Cosmos DB", level: 70, icon: "Database" },
    { name: "Firestore", level: 72, icon: "Database" },
  ],
  devops: [
    { name: "Git", level: 88, icon: "GitBranch" },
    { name: "Docker", level: 75, icon: "Box" },
    { name: "AWS EC2", level: 72, icon: "Cloud" },
    { name: "Linux", level: 78, icon: "Terminal" },
    { name: "Nginx", level: 70, icon: "Globe" },
    { name: "PM2", level: 75, icon: "Server" },
  ],
  tools: [
    { name: "Postman", level: 90, icon: "Send" },
    { name: "Figma", level: 75, icon: "PenTool" },
    { name: "VS Code", level: 95, icon: "Code" },
    { name: "Zoho CRM", level: 80, icon: "Users" },
    { name: "ClickUp", level: 82, icon: "CheckSquare" },
  ],
};

export const education = [
  {
    id: 1,
    degree: "Bachelor of Electronics and Telecommunication Engineering",
    institution: "University of Mumbai",
    period: "Aug. 2019 – May 2023",
    location: "Mumbai, India",
    cpga: "9.34 C.P.G.A",
    description: "Graduated with excellent academic performance. Focused on electronics, telecommunications, and software development.",
  },
  {
    id: 2,
    degree: "Bachelor of Science in Computer Science",
    institution: "Royal College",
    period: "Sep. 2017 – March 2019",
    location: "Mumbai, India",
    percentage: "82.31%",
    description: "Built strong foundation in computer science fundamentals including programming, data structures, and algorithms.",
  },
  {
    id: 3,
    degree: "Sophomore",
    institution: "Christ High School",
    period: "Until May 2017",
    location: "Mumbai, India",
    percentage: "90.40%",
    description: "Completed secondary education with distinction in science and mathematics.",
  },
];

export const accomplishments = [
  {
    id: 1,
    title: "Employee of the Month",
    organization: "Internovo Ventures Pvt. Ltd.",
    year: "January 2025",
    description: "Recognized for outstanding contributions to full-stack development and delivery of critical projects.",
  },
  {
    id: 2,
    title: "1st Place - VNPS Project Showcase",
    organization: "VCET",
    year: "2023",
    description: "Won first prize in project showcase competition for innovative technical solution.",
  },
  {
    id: 3,
    title: "1st Place - Oscillation Technical Paper Presentation",
    organization: "VCET",
    year: "2023",
    description: "Awarded first place for technical paper presentation on emerging technologies.",
  },
  {
    id: 4,
    title: "Finalist - 17th Aavishkar Research Convention",
    organization: "Mumbai University",
    year: "2022",
    description: "Selected as finalist in prestigious research convention for innovative project.",
  },
  {
    id: 5,
    title: "Finalist - Smart India Hackathon 2022",
    organization: "Software Edition",
    year: "2022",
    description: "Reached finals in India's premier hackathon competing with thousands of participants nationwide.",
  },
  {
    id: 6,
    title: "Treasurer IEEE",
    organization: "VCET",
    year: "2021-2023",
    description: "Served as Treasurer for IEEE student branch, managing events and financial operations.",
  },
];

export const projects = [
  {
    id: 1,
    title: "Indihomes",
    description: "Real estate platform. Built from scratch. Streamlined listings, broker network, advanced filtering.",
    image: "/client/indihomes.png",
    technologies: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "MySQL", "REST APIs"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "client",
    highlights: [
      "Streamlined property listings management",
      "Broker network management system",
      "Advanced filtering and search",
    ],
  },

  {
    id: 2,
    title: "Money2Me",
    description: "Lender marketplace. Automated loan filtering. Banker efficiency up by 50 users daily.",
    image: "/client/money2me.png",
    technologies: ["Next.js", "Express.js", "MySQL", "Redis", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "client",
  },

  {
    id: 3,
    title: "BR Steel",
    description: "CRM + inventory for steel manufacturing. Real-time tracking of production, orders, deliveries.",
    image: "/client/br_steel.png",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "client",
  },

  {
    id: 4,
    title: "WeBee",
    description: "Modern digital presence for businesses. Responsive, smooth, clean.",
    image: "/client/webee.png",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "client",
  },

  {
    id: 5,
    title: "Cinevenger",
    description: "Movie discovery + reviews. Integrated APIs. Social features.",
    image: "/client/cinevenger.png",
    technologies: ["React.js", "Next.js", "TMDB API", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "client",
  },

  {
    id: 6,
    title: "IndiVest",
    description: "Fintech for investment tracking. Real-time market data. Portfolio management.",
    image: "/client/indivest_woman.png",
    technologies: ["React.js", "Flask", "Redis", "REST APIs", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    type: "client",
  },

  {
    id: 7,
    title: "Internovo",
    description: "Custom CRM. Payment gateways. Business process automation. Saved ₹15K/month.",
    image: "/client/internovo.png",
    technologies: ["Next.js", "Node.js", "MySQL", "Cashfree", "PayU", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    type: "client",
  },

  {
    id: 8,
    title: "Portfolio Website",
    description: "You're looking at it. Next.js, TypeScript, smooth animations.",
    image: "/personal/crypto.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    type: "personal",
  },


];

export const freelanceServices = {
  stats: {
    years: "2+",
    projects: "10+",
    clients: "5+",
    satisfaction: "100%",
  },
  services: [
    {
      title: "Full Stack Web Development",
      description: "Building complete web applications with React, Next.js, Node.js, and databases tailored to your business needs.",
      icon: "💻",
    },
    {
      title: "Frontend Development",
      description: "Creating responsive, performant user interfaces with React.js, Next.js, and modern CSS frameworks.",
      icon: "🎨",
    },
    {
      title: "Backend Development",
      description: "Developing scalable APIs and server-side applications with Node.js, Express, Flask, and databases.",
      icon: "⚙️",
    },
    {
      title: "Database Design",
      description: "Designing efficient database schemas with MySQL, MongoDB, PostgreSQL, and Redis for optimal performance.",
      icon: "🗄️",
    },
    {
      title: "API Integration",
      description: "Integrating third-party APIs including payment gateways, CRMs, and cloud services seamlessly.",
      icon: "🔗",
    },
    {
      title: "Performance Optimization",
      description: "Optimizing web applications for speed, scalability, and better user experience.",
      icon: "⚡",
    },
  ],
};

export const bucketList = [
  { id: 1, text: "Start a Startup", completed: false },
  { id: 2, text: "Launch a successful SaaS product", completed: false },
  { id: 3, text: "Speak at a major tech conference", completed: false },
  { id: 4, text: "Write a technical book or comprehensive blog series", completed: false },
  { id: 5, text: "Get fit ", completed: false },
  { id: 6, text: "Start a tech YouTube channel", completed: false },
];

export const blogPosts = [
  {
    id: 1,
    title: "Building Real-Time Stock Screeners: Lessons Learned",
    excerpt: "How I built a live stock screener that reduced data refresh time from 10 minutes to under 1 minute using React, Flask, and Redis.",
    date: "2025-01-15",
    readTime: "6 min read",
    category: "Performance",
    slug: "building-realtime-stock-screeners",
  },
  {
    id: 2,
    title: "Optimizing Next.js Applications for Production",
    excerpt: "Best practices and techniques I've learned while building production-ready Next.js applications with high performance standards.",
    date: "2024-12-20",
    readTime: "8 min read",
    category: "Next.js",
    slug: "optimizing-nextjs-production",
  },
  {
    id: 3,
    title: "Payment Gateway Integration: Cashfree & PayU",
    excerpt: "A comprehensive guide to integrating payment gateways in web applications with secure transaction handling.",
    date: "2024-11-28",
    readTime: "7 min read",
    category: "Backend",
    slug: "payment-gateway-integration",
  },
  {
    id: 4,
    title: "From Password to OTP: Redesigning Authentication",
    excerpt: "How we improved security and user experience by transitioning from password-based to mobile OTP authentication.",
    date: "2024-11-10",
    readTime: "5 min read",
    category: "Security",
    slug: "otp-authentication-redesign",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "CEO",
    company: "Internovo Ventures",
    avatar: "RS",
    content: "Harsh delivered exceptional work on our CRM system. His attention to detail and technical expertise reduced our operational costs by ₹15,000/month. The automated workflows he implemented have significantly improved our team's productivity. Highly recommended for any full-stack development work.",
    rating: 5,
    project: "Internovo"
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Product Manager",
    company: "Indihomes Real Estate",
    avatar: "PP",
    content: "Working with Harsh was a great experience. He built our real estate platform from scratch and delivered ahead of schedule. The platform has streamlined our entire property listing process and broker network management. The advanced filtering system has improved our lead conversion by 40%.",
    rating: 5,
    project: "Indihomes"
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Founder",
    company: "Money2Me FinTech",
    avatar: "AK",
    content: "The lender marketplace portal Harsh developed exceeded our expectations. The automated filtering system increased our team's efficiency by 50 users daily. We can now process loan applications 3x faster. His understanding of business requirements and technical execution is outstanding.",
    rating: 5,
    project: "Money2Me"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "CTO",
    company: "StockAnalytics Pro",
    avatar: "SR",
    content: "Harsh's live stock screener reduced our data refresh time from 10 minutes to under 1 minute. This dramatic improvement helped our clients make better trading decisions and increased our profits by 20%. The scalable architecture he built handles thousands of concurrent users seamlessly.",
    rating: 5,
    project: "IndiVest"
  }
];

export const contactInfo = {
  email: "harsh.dodi@gmail.com",
  phone: "+91 7506549896",
  availability: "Open for opportunities. Let's talk.",
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/in/harshdodiya", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com/harshdodiya", icon: "github" },
    { name: "Twitter", url: "https://twitter.com/harshdodiya", icon: "twitter" },
  ],
  location: "Mumbai, India",
};

// Navigation sections for smooth scrolling
export const navSections = [
  { id: "hero", label: "Home" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
