export interface PersonalInfo {
  name: string
  title: string
  role: string
  email: string
  github: string
  linkedin: string
  leetcode: string
  codechef: string
  description: string
  heroTechStack: string[]
}

export const personalInfo: PersonalInfo = {
  name: "Basa Sindhu Latha",
  title: "Software Engineer",
  role: "Backend Developer & Systems Engineer",
  email: "basasindhu04@gmail.com",
  github: "https://github.com/basasindhu04/",
  linkedin: "https://www.linkedin.com/in/sindhulatha-basa/",
  leetcode: "https://leetcode.com/u/Sindhu_04/",
  codechef: "https://www.codechef.com/users/basasindhu_04",
  description: "CSE student passionate about Java, Data Structures & Algorithms, and backend development. I enjoy building scalable applications, solving complex problems, and continuously learning modern technologies.",
  heroTechStack: ["Java", "Spring Boot", "MySQL", "React", "Node.js", "MongoDB", "DSA"],
}

export const typingTexts = [
  "Software Engineer",
  "Backend Developer",
  "DSA & Java Programmer",
  "Problem Solver",
]

export const about = `I'm a Computer Science undergraduate specializing in backend engineering, with strong foundations in data structures, system design, and distributed systems. I build high-performance APIs and scalable architectures that power modern applications.`

export const skills = {
  languages: ["Java", "Python", "C++", "TypeScript", "JavaScript"],
  backend: ["Node.js", "Express.js", "REST APIs", "GraphQL", "FastAPI"],
  coreCS: ["DSA", "OS", "DBMS", "Computer Networks", "OOP"],
  systems: ["Distributed Systems", "Caching", "Rate Limiting", "Fault Tolerance", "Load Balancing"],
  databases: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "DynamoDB"],
  tools: ["Docker", "Git", "Linux", "CI/CD", "AWS", "Kubernetes"],
}

export interface Project {
  id: string
  title: string
  description: string
  impact: string
  techStack: string[]
  tags: string[]
  github: string
  demo?: string
  category: "featured" | "systems" | "ai" | "fullstack" | "web3" | "other"
  featured?: boolean
}

export const projects: Project[] = [
  // Featured Projects
  {
    id: "api-gateway",
    title: "API Gateway with Redis",
    description: "High-performance API gateway with intelligent caching, rate limiting, and circuit breaker patterns for microservices architecture.",
    impact: "Handles 1000+ concurrent requests with 30% failure reduction",
    techStack: ["Node.js", "Redis", "Docker", "TypeScript"],
    tags: ["Distributed Systems", "High Availability", "Caching"],
    github: "https://github.com/basasindhu04/api-gateway",
    demo: "https://api-gateway-demo.vercel.app",
    category: "featured",
    featured: true,
  },
  {
    id: "saas-platform",
    title: "Multi-Tenant SaaS Platform",
    description: "Enterprise-grade SaaS platform with complete tenant isolation, role-based access control, and scalable architecture.",
    impact: "Supports 10+ organizations with isolated data",
    techStack: ["Next.js", "PostgreSQL", "Prisma", "Redis"],
    tags: ["Multi-Tenancy", "RBAC", "Enterprise"],
    github: "https://github.com/basasindhu04/saas-platform",
    category: "featured",
    featured: true,
  },
  {
    id: "payment-gateway",
    title: "Payment Gateway System",
    description: "Secure payment processing system with multiple provider integrations, fraud detection, and real-time transaction monitoring.",
    impact: "Processes transactions with 99.9% uptime",
    techStack: ["Node.js", "Stripe", "PostgreSQL", "Redis"],
    tags: ["Fintech", "Security", "Real-Time"],
    github: "https://github.com/basasindhu04/payment-gateway",
    category: "featured",
    featured: true,
  },
  {
    id: "notification-aws",
    title: "Event-driven Notification System",
    description: "Scalable notification service using AWS SNS/SQS for multi-channel delivery including email, SMS, and push notifications.",
    impact: "Delivers millions of notifications with guaranteed delivery",
    techStack: ["AWS SNS", "AWS SQS", "Lambda", "DynamoDB"],
    tags: ["Event-Driven", "AWS", "Scalable"],
    github: "https://github.com/basasindhu04/notification-service",
    category: "featured",
    featured: true,
  },
  // Systems & Backend
  {
    id: "redis-leaderboard",
    title: "Redis Leaderboard System",
    description: "Real-time leaderboard with sorted sets for gaming platforms, supporting millions of users with sub-millisecond updates.",
    impact: "Sub-millisecond ranking updates for 1M+ users",
    techStack: ["Redis", "Node.js", "WebSocket"],
    tags: ["Real-Time", "Gaming", "Performance"],
    github: "https://github.com/basasindhu04/redis-leaderboard",
    category: "systems",
  },
  {
    id: "data-export-engine",
    title: "Data Export Engine",
    description: "Async data export system with job queuing, progress tracking, and support for multiple formats (CSV, Excel, PDF).",
    impact: "Exports 100K+ records without blocking",
    techStack: ["Bull Queue", "Redis", "Node.js", "S3"],
    tags: ["Async Processing", "Queues", "Data"],
    github: "https://github.com/basasindhu04/data-export",
    category: "systems",
  },
  {
    id: "spreadsheet-engine",
    title: "Collaborative Spreadsheet",
    description: "Real-time collaborative spreadsheet with conflict resolution, formula engine, and cell dependency tracking.",
    impact: "Supports 50+ concurrent editors",
    techStack: ["WebSocket", "CRDT", "React", "Node.js"],
    tags: ["Real-Time", "Collaboration", "CRDT"],
    github: "https://github.com/basasindhu04/spreadsheet",
    category: "systems",
  },
  // AI Projects
  {
    id: "prompt-router",
    title: "AI Prompt Router",
    description: "Intelligent routing system that analyzes prompts and routes them to the optimal LLM based on complexity and cost.",
    impact: "40% cost reduction with maintained quality",
    techStack: ["Python", "FastAPI", "OpenAI", "Claude"],
    tags: ["LLM", "AI", "Optimization"],
    github: "https://github.com/basasindhu04/prompt-router",
    category: "ai",
  },
  {
    id: "conversational-forms",
    title: "Conversational Form Builder",
    description: "AI-powered form builder that creates natural conversation flows for surveys and data collection.",
    impact: "2x higher completion rates",
    techStack: ["React", "OpenAI", "Node.js", "MongoDB"],
    tags: ["LLM", "UX", "Conversational AI"],
    github: "https://github.com/basasindhu04/conv-forms",
    category: "ai",
  },
  {
    id: "ollama-chatbot",
    title: "Local AI Chatbot",
    description: "Privacy-first chatbot using Ollama for local LLM inference with custom knowledge base integration.",
    impact: "Zero data leaves user's machine",
    techStack: ["Ollama", "LangChain", "React", "Python"],
    tags: ["Privacy", "Local LLM", "RAG"],
    github: "https://github.com/basasindhu04/ollama-chat",
    category: "ai",
  },
  {
    id: "document-qa",
    title: "Document Q&A System",
    description: "RAG-based system for querying documents using vector embeddings and semantic search.",
    impact: "95% accurate answers from documents",
    techStack: ["Pinecone", "OpenAI", "FastAPI", "React"],
    tags: ["RAG", "Vector DB", "Semantic Search"],
    github: "https://github.com/basasindhu04/doc-qa",
    category: "ai",
  },
  // Full Stack
  {
    id: "docs-site",
    title: "Next.js Documentation Site",
    description: "Modern documentation platform with MDX support, full-text search, and version management.",
    impact: "Powers technical documentation for 5+ projects",
    techStack: ["Next.js", "MDX", "Algolia", "Tailwind"],
    tags: ["Documentation", "MDX", "Search"],
    github: "https://github.com/basasindhu04/docs-site",
    demo: "https://docs-demo.vercel.app",
    category: "fullstack",
  },
  {
    id: "realtime-whiteboard",
    title: "Real-time Whiteboard",
    description: "Collaborative whiteboard with drawing tools, shapes, and real-time synchronization across devices.",
    impact: "Used by 100+ teams for brainstorming",
    techStack: ["React", "Canvas API", "Socket.io", "Redis"],
    tags: ["Real-Time", "Canvas", "Collaboration"],
    github: "https://github.com/basasindhu04/whiteboard",
    demo: "https://whiteboard-demo.vercel.app",
    category: "fullstack",
  },
  // Web3
  {
    id: "dex-amm",
    title: "Decentralized Exchange (AMM)",
    description: "Automated market maker DEX with liquidity pools, swap functionality, and yield farming features.",
    impact: "$100K+ TVL in testnet",
    techStack: ["Solidity", "Hardhat", "React", "ethers.js"],
    tags: ["DeFi", "AMM", "Smart Contracts"],
    github: "https://github.com/basasindhu04/dex-amm",
    category: "web3",
  },
  {
    id: "nft-launchpad",
    title: "NFT Launchpad",
    description: "Platform for launching NFT collections with whitelist management, reveal mechanics, and royalty distribution.",
    impact: "Launched 5+ NFT collections",
    techStack: ["Solidity", "IPFS", "React", "Next.js"],
    tags: ["NFT", "Web3", "Marketplace"],
    github: "https://github.com/basasindhu04/nft-launchpad",
    category: "web3",
  },
  {
    id: "dao-governance",
    title: "DAO Governance System",
    description: "On-chain governance with proposal creation, voting, and automatic execution of approved proposals.",
    impact: "Governs 500+ token holders",
    techStack: ["Solidity", "OpenZeppelin", "The Graph", "React"],
    tags: ["DAO", "Governance", "Voting"],
    github: "https://github.com/basasindhu04/dao-governance",
    category: "web3",
  },
  // Other
  {
    id: "csv-parser",
    title: "High-Performance CSV Parser",
    description: "Streaming CSV parser optimized for large files with custom delimiter support and type inference.",
    impact: "Parses 1GB files in under 10 seconds",
    techStack: ["Rust", "Node.js", "WASM"],
    tags: ["Performance", "Parser", "CLI"],
    github: "https://github.com/basasindhu04/csv-parser",
    category: "other",
  },
  {
    id: "columnar-format",
    title: "Columnar Storage Format",
    description: "Custom columnar data format for analytics workloads with compression and predicate pushdown.",
    impact: "10x faster analytical queries",
    techStack: ["C++", "Python", "Arrow"],
    tags: ["Data Engineering", "Storage", "Analytics"],
    github: "https://github.com/basasindhu04/columnar-format",
    category: "other",
  },
]

export const experience = [
  {
    title: "Backend Engineering Intern",
    company: "Tech Startup",
    period: "Jun 2025 - Present",
    description: "Building scalable microservices and optimizing database performance.",
    achievements: [
      "Reduced API latency by 40% through caching strategies",
      "Implemented event-driven architecture for real-time features",
      "Mentored junior developers on best practices",
    ],
  },
  {
    title: "Software Development Intern",
    company: "Company Name",
    period: "Jan 2025 - May 2025",
    description: "Worked on full-stack development and API integrations.",
    achievements: [
      "Developed RESTful APIs serving 10K+ daily requests",
      "Integrated third-party payment and notification services",
      "Collaborated with cross-functional teams on product features",
    ],
  },
  {
    title: "Open Source Contributor",
    company: "Various Projects",
    period: "2024 - Present",
    description: "Contributing to open-source backend frameworks and tools.",
    achievements: [
      "Contributed to popular Node.js libraries",
      "Fixed critical bugs in distributed systems tools",
      "Improved documentation for developer experience",
    ],
  },
]

export const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Aditya University",
    period: "2024 - Present",
    grade: "CGPA: 8.90",
  },
  {
    degree: "Diploma in Computer Science",
    institution: "International School of Technology and Sciences",
    period: "2021 - 2024",
    grade: "90.92%",
  },
  {
    degree: "High School",
    institution: "A.M.G. Residential High School",
    period: "2021",
    grade: "100%",
  },
]

export const achievements = [
  { label: "DSA Problems Solved", value: 580, suffix: "+" },
  { label: "Projects Completed", value: 25, suffix: "+" },
  { label: "GitHub Contributions", value: 450, suffix: "+" },
  { label: "Internships", value: 2, suffix: "" },
]

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]
