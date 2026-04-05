// Portfolio data for Harsh Nitesh Dodiya


import {
  X,
  Home,
  User,
  FolderOpen,
  Mail,
  FileText,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/blog", label: "Blog", icon: FileText },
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
  linkedin: "https://www.linkedin.com/in/harsh-dodiya-76882b196/",
  github: "https://github.com/happy-harsh?tab=repositories"
};

export const experience = [
  {
    id: 1,
    company: "IIC Labs",
    role: "SDE - Frontend",
    period: "July 2025 - Present",
    location: "Mumbai",
    description: "Building and optimizing frontend applications with React & AngularJS. Writing clean code and shipping features.",
    responsibilities: [
      "Collaborating with backend teams to integrate APIs and ensure seamless functionality",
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
    description: "Shipped 5+ products from zero to one. Real estate, CRM, fintech—built it all. Cut costs by ₹15K/month, boosted efficiency for 50+ users daily.",
    responsibilities: [
      "Developed a dynamic real estate platform from scratch, streamlining property listings and broker network management",
      "Led front-end architecture for a custom CRM system with Next.js and Tailwind CSS, integrating REST APIs and third-party payment gateways (Cashfree, PayU)",
      "Reduced operational costs by Rs.15,000/month through efficient CRM implementation",
      "Engineered a lender marketplace portal with Next.js, Express.js, and MySQL, enabling automated loan applicant filtering",
      "Increased daily banker efficiency, serving 50+ users through automated filtering system",
      "Redesigned authentication system from password-based to mobile OTP-based, improving security and user experience",
      "Built a live stock screener with React, Flask, and Redis, reducing data refresh time from 10 minutes to under 1 minute",
      "Improved trading insights and increased stakeholder profits by 20% through real-time data delivery",
      "Developed responsive websites for the organization and its products, ensuring engaging user experience",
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
    cgpa: "9.34 CGPA",
    description: "Graduated with excellent academic performance, focusing on electronics, telecommunications, and software development.",
  },
  {
    id: 2,
    degree: "Bachelor of Science in Computer Science",
    institution: "Royal College",
    period: "Sep. 2017 – March 2019",
    location: "Mumbai, India",
    percentage: "82.31%",
    description: "Built a strong foundation in computer science fundamentals including programming, data structures, and algorithms.",
  },
  {
    id: 3,
    degree: "Sophomore",
    institution: "Christ High School",
    period: "Until May 2017",
    location: "Mumbai, India",
    percentage: "90.40%",
    description: "Completed secondary education with distinction in Science and Mathematics.",
  },
];

export const accomplishments = [
  {
    id: 1,
    title: "Employee of the Month",
    organization: "Internovo Ventures Pvt. Ltd.",
    year: "January 2025",
    description: "Recognized for outstanding contributions to full-stack development and the delivery of critical projects.",
  },
  {
    id: 2,
    title: "1st Place - VNPS Project Showcase",
    organization: "VCET",
    year: "2023",
    description: "Won first prize in the project showcase competition for an innovative technical solution.",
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
    description: "Selected as a finalist in the prestigious research convention for an innovative project.",
  },
  {
    id: 5,
    title: "Finalist - Smart India Hackathon 2022",
    organization: "Software Edition",
    year: "2022",
    description: "Reached the finals in India's premier hackathon, competing with thousands of participants nationwide.",
  },
  {
    id: 6,
    title: "Treasurer IEEE",
    organization: "VCET",
    year: "2021-2023",
    description: "Served as Treasurer for the IEEE student branch, managing events and financial operations.",
  },
];


export const testimonials = [

  {
    id: 1,
    name: "Ms. Simran Chandiramani",
    role: "Founder",
    company: "Webee Language Institute",
    avatar: "SC",
    content: "Working with Harsh was incredibly smooth. I simply told him what I wanted, and he handled everything—from design and development to deployment—in a very short timeline. I'm very happy with the work. Thank you!",
    rating: 5,
    project: "Indihomes"
  },
    {
    id: 2,
    name: "Mr. Nitesh Dodiya",
    role: "Founder",
    company: "Cinevenger",
    avatar: "ND",
    content: "Harsh takes ownership of his work and is very responsible. I really liked the design.",
    rating: 5,
    project: "Money2Me"
  },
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

