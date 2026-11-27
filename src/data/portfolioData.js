export const PERSONAL_INFO = {
  name: 'Akshaya Gomathy P L',
  shortName: 'Akshaya Gomathy',
  greeting: "Hi, I'm Akshaya Gomathy",
  role: 'GenAI & Python Software Engineer',
  titleLine: 'GenAI & Python Software Engineer | Agentic AI | LLM Workflows | FastAPI',
  heroHeadline: 'Building Intelligent Applications with Python, Generative AI & Agentic AI.',
  heroIntro:
    'Python Software Engineer with practical production experience across FastAPI and Django REST APIs, React.js frontend integration, Selenium automation, and Agentic AI workflows powered by LangChain and RAG.',
  location: 'Thiruvananthapuram, Kerala, India',
  email: 'akshayagomathy21@gmail.com',
  phone: '+91 77360 73975',
  phoneHref: 'tel:+917736073975',
  linkedin: 'https://linkedin.com/in/akshaya-gomathy-4bb07b2b0',
  resumePdfUrl: '/Akshaya_Gomathy_P_L_Resume.pdf',
  resumeDocxUrl: '/Akshaya_Gomathy_P_L_Resume.docx',
  resumeDownloadName: 'Akshaya_Gomathy_P_L_Resume.pdf',
  availability: 'Open to Python, GenAI, Agentic AI & Full Stack Engineering roles',
};

export const ABOUT_CONTENT = {
  headline: 'Engineering reliable backends, intelligent AI agents, and measurable automation.',
  paragraphs: [
    'At Ecesis Care Private Limited, I work on real-world software engineering spanning RESTful API architecture in Python (FastAPI & Django), internal automation systems, React.js frontend components, SQL stored procedure optimization, and production application support across .NET and C#.',
    'Beyond core backend and full-stack delivery, I build Generative AI and Agentic AI workflows using LangChain, Retrieval-Augmented Generation (RAG), vector databases (FAISS & Chroma), prompt engineering, conversation memory, and multi-step tool calling.',
    'From automating 10–16 concurrent form submissions in Smart Entry—cutting manual effort by over 50%—to designing tool-calling LLM document assistants exposed over FastAPI, I focus on building scalable, practical systems that solve real operational bottlenecks.',
  ],
  pillars: [
    {
      title: 'Production Backend & APIs',
      description:
        'Designing and integrating scalable FastAPI and Django REST services, optimizing SQL stored procedures, and supporting .NET/C# production systems.',
      tag: 'FastAPI · Django · SQL',
    },
    {
      title: 'Agentic AI & LLM Workflows',
      description:
        'Architecting RAG pipelines, semantic embeddings, conversation memory, and tool-calling agents (SQL & web search) ready for API integration.',
      tag: 'LangChain · RAG · FAISS',
    },
    {
      title: 'Full-Stack & Automation',
      description:
        'Connecting React.js interfaces to Python backends and building Selenium concurrent automation and regression suites that eliminate repetitive manual QA.',
      tag: 'React.js · Selenium · Python',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'genai',
    label: 'Generative AI & Agentic AI',
    shortLabel: 'GenAI & Agents',
    accent: 'from-blue-500/20 via-violet-500/20 to-cyan-500/20',
    borderAccent: 'border-cyan-400/30',
    description:
      'Designing retrieval-augmented architectures, structured tool-calling agents, and production-oriented LLM workflows.',
    skills: [
      'LLMs',
      'LangChain',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'FAISS',
      'Chroma',
      'Tool Calling',
      'Conversation Memory',
      'Groq API',
      'OpenAI API',
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    shortLabel: 'Languages',
    accent: 'from-violet-500/20 via-blue-500/20 to-indigo-500/20',
    borderAccent: 'border-violet-400/30',
    description:
      'Polyglot engineering across Python automation & AI, C# enterprise maintenance, JavaScript UIs, and relational SQL.',
    skills: ['Python', 'C#', 'JavaScript', 'SQL', 'Java (Basic)'],
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Backend & APIs',
    accent: 'from-cyan-500/20 via-blue-500/20 to-sky-500/20',
    borderAccent: 'border-blue-400/30',
    description:
      'Building clean, high-throughput REST endpoints and integrating services with existing internal and enterprise platforms.',
    skills: ['FastAPI', 'Django', 'REST APIs', 'API Integration', '.NET Framework', 'PHP'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'Frontend',
    accent: 'from-sky-500/20 via-cyan-500/20 to-teal-500/20',
    borderAccent: 'border-sky-400/30',
    description:
      'Crafting responsive, component-driven interfaces wired directly to FastAPI and RESTful backends.',
    skills: ['React.js', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap'],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    accent: 'from-indigo-500/20 via-blue-500/20 to-cyan-500/20',
    borderAccent: 'border-indigo-400/30',
    description:
      'Relational schema design, stored procedure engineering, and query tuning for production workloads.',
    skills: ['MySQL', 'SQL Stored Procedures', 'Query Optimization'],
  },
  {
    id: 'automation',
    label: 'Automation',
    shortLabel: 'Automation & QA',
    accent: 'from-emerald-500/20 via-cyan-500/20 to-blue-500/20',
    borderAccent: 'border-emerald-400/30',
    description:
      'Concurrent browser automation, regression test suites, and systematic root-cause debugging.',
    skills: ['Selenium', 'Regression Test Automation', 'Software Testing', 'Debugging'],
  },
  {
    id: 'aiml',
    label: 'AI/ML Foundations',
    shortLabel: 'AI / ML Basics',
    accent: 'from-purple-500/20 via-violet-500/20 to-blue-500/20',
    borderAccent: 'border-purple-400/30',
    description:
      'Foundational NLP, classical machine learning concepts, and Python data analysis workflows.',
    skills: ['NLP Basics', 'Machine Learning Basics', 'Python for Data Science'],
  },
];

export const EXPERIENCE = [
  {
    id: 'ecesis-care',
    company: 'Ecesis Care Private Limited',
    role: 'Junior Software Support Engineer',
    duration: 'January 2025 – Present',
    location: 'Thiruvananthapuram, Kerala',
    summary:
      'Full-lifecycle software engineering, API development, concurrent automation, LLM workflow exploration, and production support across Python, React.js, .NET/C#, and SQL.',
    spotlight: {
      title: 'Smart Entry Concurrent Automation Engine',
      metrics: [
        { value: '10–16', label: 'Concurrent Form Submissions' },
        { value: '>50%', label: 'Reduction in Manual Effort' },
      ],
      stack: ['Python', 'Selenium', 'FastAPI'],
      description:
        'Architected and built Smart Entry—a Python automation tool combining Selenium and FastAPI REST endpoints to execute 10–16 concurrent form submissions reliably, eliminating over half of manual operational workload.',
    },
    contributions: [
      {
        category: 'API Engineering',
        text: 'Designed and developed scalable RESTful APIs using Python, FastAPI, and Django to integrate seamlessly with internal systems and company products.',
      },
      {
        category: 'Concurrent Automation',
        text: 'Developed Smart Entry automation using Selenium and FastAPI, exposing REST endpoints to automate 10–16 concurrent form submissions and reduce manual effort by over 50%.',
        featured: true,
      },
      {
        category: 'Generative AI Workflows',
        text: 'Applied LangChain and Agentic AI concepts to design LLM-based workflows and prompt-driven automation, building toward production use.',
      },
      {
        category: 'Full-Stack Integration',
        text: 'Developed and enhanced internal Python applications alongside React.js frontend components integrated with FastAPI REST APIs.',
      },
      {
        category: 'QA & Regression Automation',
        text: 'Built Selenium regression test automation suites, reducing manual QA effort and catching regressions early.',
      },
      {
        category: 'Database Optimization',
        text: 'Optimized existing and developed new SQL stored procedures for the TFS product, improving query performance and data processing efficiency.',
      },
      {
        category: 'Production Engineering',
        text: 'Supported and enhanced .NET and C# production applications (bug fixes, enhancements), applied PHP to backend tasks, and collaborated with cross-functional teams for timely issue resolution.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'agentic-ai-document-assistant',
    title: 'Agentic AI Document Assistant',
    subtitle: 'RAG + Multi-Step Tool-Calling Agent Exposed via FastAPI',
    category: 'GenAI & Agents',
    featured: true,
    badge: 'Flagship GenAI Project',
    technologies: ['Python', 'LangChain', 'Groq API', 'OpenAI API', 'FAISS', 'Chroma', 'FastAPI'],
    highlights: [
      'Retrieval-Augmented Generation (RAG) over documents',
      'Multi-step tool calling (SQL query & web search tools)',
      'Conversation memory & prompt engineering via FastAPI',
    ],
    overview:
      'An intelligent LLM-powered assistant that combines Retrieval-Augmented Generation (RAG) with autonomous tool calling to answer complex questions over private documents, structured SQL data, and live web information through a FastAPI REST interface.',
    problem:
      'Static LLM chat interfaces struggle with domain-specific documents, hallucinate without grounded context, and cannot execute multi-step workflows that require querying structured databases or retrieving fresh information.',
    solution:
      'Built a LangChain-orchestrated agent backed by embeddings and FAISS/Chroma vector stores for semantic document retrieval, paired with SQL query and web search tools, engineered prompts, and conversation memory—all served cleanly via FastAPI endpoints.',
    contribution: [
      'Implemented document chunking, embedding generation, and vector indexing with FAISS and Chroma for accurate RAG retrieval.',
      'Designed tool-calling chains integrating SQL query execution and web search tools for multi-step reasoning tasks.',
      'Engineered system prompts and conversation memory buffers to maintain multi-turn context and improve answer relevance.',
      'Wrapped the agent pipeline in a FastAPI REST API for clean integration with external applications and frontends.',
    ],
    features: [
      'Retrieval-Augmented Generation (RAG)',
      'Document question answering',
      'Embeddings and vector database (FAISS / Chroma)',
      'SQL query and web search tools',
      'Tool calling and multi-step execution',
      'Prompt engineering and conversation memory',
      'FastAPI REST API integration',
    ],
  },
  {
    id: 'smart-entry-automation',
    title: 'Smart Entry Automation',
    subtitle: 'High-Concurrency Selenium & FastAPI Automation Service',
    category: 'Automation & Backend',
    featured: true,
    badge: 'Production Impact · >50% Effort Saved',
    technologies: ['Python', 'Selenium', 'FastAPI', 'REST APIs'],
    highlights: [
      '10–16 concurrent form submissions in parallel',
      'Over 50% reduction in manual operational effort',
      'Triggered and orchestrated via FastAPI REST endpoints',
    ],
    overview:
      'A production Python automation engine built at Ecesis Care Private Limited that transforms repetitive, high-volume manual form entry into an API-driven concurrent workflow.',
    problem:
      'Manual form submissions across operational workflows were time-consuming, prone to human error, and created bottlenecks during peak processing windows.',
    solution:
      'Developed an automated Selenium execution service wrapped behind FastAPI REST endpoints, enabling controlled parallel browser sessions that reliably submit 10–16 forms concurrently.',
    contribution: [
      'Engineered the Selenium browser automation workflows in Python with resilient element handling.',
      'Designed FastAPI REST endpoints to trigger, parameterize, and coordinate automated submission runs.',
      'Scaled execution to handle 10–16 concurrent form submissions, reducing manual effort by over 50%.',
    ],
    features: [
      '10–16 concurrent form submissions',
      'FastAPI REST endpoint orchestration',
      'Automated Selenium browser workflows',
      'Over 50% reduction in manual effort',
    ],
  },
  {
    id: 'e-healthcare-blockchain',
    title: 'E-Healthcare Patient Record Management System',
    subtitle: 'Tamper-Resistant Medical Records with Role-Based Access Control',
    category: 'Security & Systems',
    featured: false,
    badge: 'Blockchain & Access Control',
    technologies: ['Blockchain', 'Role-Based Access Control', 'Data Integrity'],
    highlights: [
      'Immutable blockchain-backed patient medical records',
      'Strict role-based access control (RBAC)',
      'Prevents unauthorized modifications and ensures integrity',
    ],
    overview:
      'A blockchain-based healthcare record platform designed to protect sensitive patient data while providing authorized clinicians and stakeholders with verifiable, tamper-proof medical histories.',
    problem:
      'Centralized healthcare records are vulnerable to unauthorized alterations, fragmented access governance, and lack of transparent auditability across care providers.',
    solution:
      'Leveraged blockchain principles paired with granular role-based access controls to anchor patient records immutably and enforce strict permission boundaries for every read/write interaction.',
    contribution: [
      'Designed the blockchain-backed record storage architecture to guarantee data integrity and tamper resistance.',
      'Implemented role-based access control rules restricting sensitive patient records to verified roles.',
      'Structured workflows to prevent unauthorized record changes while keeping authorized access streamlined.',
    ],
    features: [
      'Blockchain-based patient record storage',
      'Role-based access controls (RBAC)',
      'Tamper-evident data integrity verification',
      'Protection against unauthorized modifications',
    ],
  },
  {
    id: 'exam-hall-management',
    title: 'Exam Hall Management System',
    subtitle: 'Automated Examination Scheduling & Seating Allocation Engine',
    category: 'Full Stack',
    featured: false,
    badge: 'PHP & MySQL Automation',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    highlights: [
      'Automated exam scheduling & hall allocation',
      'Eliminates manual seat-assignment conflicts',
      'Relational MySQL backing for quick lookup',
    ],
    overview:
      'A web-based academic administration system that automates exam timetable coordination and hall seating allocation using PHP and MySQL.',
    problem:
      'Manual exam hall planning across departments and student batches requires heavy administrative effort and frequently introduces seat conflicts or allocation errors.',
    solution:
      'Built an automated scheduling and allocation workflow backed by a structured MySQL database in PHP to generate conflict-free hall assignments rapidly.',
    contribution: [
      'Developed the backend allocation logic in PHP to assign students across exam halls automatically.',
      'Designed the MySQL relational schema for exams, rooms, capacities, and student mappings.',
      'Reduced administrative preparation effort and manual allocation errors.',
    ],
    features: [
      'Automated exam scheduling',
      'Automated hall & seat allocation',
      'MySQL relational record storage',
      'Reduced manual effort and allocation errors',
    ],
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    subtitle: 'Centralized Academic & Personal Record Management Platform',
    category: 'Full Stack',
    featured: false,
    badge: 'Database-Driven Application',
    technologies: ['SQL', 'Relational Database', 'Web UI'],
    highlights: [
      'Centralized student personal and academic records',
      'Database-driven CRUD & structured retrieval',
      'Significantly reduces manual paperwork',
    ],
    overview:
      'A database-driven web application built to digitize and centralize student personal profiles and academic records, replacing paper-heavy administrative workflows.',
    problem:
      'Paper-based student record keeping makes updates, verification, and historical academic tracking slow and error-prone.',
    solution:
      'Created a structured database-driven application to store, search, and maintain student personal and academic information in one centralized system.',
    contribution: [
      'Modeled the relational database structure for student personal details and academic records.',
      'Implemented record management workflows that significantly reduced manual paperwork.',
    ],
    features: [
      'Centralized personal & academic records',
      'Database-driven storage and retrieval',
      'Significant reduction in paperwork',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    institution: 'APJ Abdul Kalam Technological University',
    location: 'Thiruvananthapuram',
    period: '2020 – 2024',
    detail:
      'Core foundations in software engineering, data structures, databases, networking, and web technologies.',
  },
  {
    degree: 'Higher Secondary Education',
    institution: "St. Mary's Higher Secondary School",
    location: 'Thiruvananthapuram',
    period: '2018 – 2020',
    detail: 'Completed higher secondary schooling with a strong foundation in science and mathematics.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'LangChain with Agentic AI',
    issuer: 'Specialized GenAI Certification',
    category: 'Generative AI',
    highlight: true,
  },
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    category: 'Data & Python',
    highlight: true,
  },
  {
    title: 'Full Stack Web Development Course (Python)',
    issuer: 'Professional Training',
    category: 'Full Stack',
    highlight: false,
  },
  {
    title: 'Internship in Web Development',
    issuer: 'KELTRON',
    category: 'Web Engineering',
    highlight: false,
  },
  {
    title: 'Software Testing Workshop',
    issuer: 'NIT Calicut',
    category: 'Quality & Testing',
    highlight: false,
  },
  {
    title: 'Game Development Workshop',
    issuer: 'IIT Palakkad',
    category: 'Interactive Systems',
    highlight: false,
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Newbie of the Quarter',
    organization: 'Ecesis Care Private Limited',
    description:
      'Recognized for rapidly learning company applications and technologies, proactively supporting development and testing tasks, and consistently meeting deadlines in a production software environment.',
    tags: ['Rapid Onboarding', 'Dev & QA Ownership', 'Consistent Delivery'],
  },
  {
    title: 'Social Work Internship Volunteer',
    organization: 'Insight (Project Ganitham)',
    description:
      'Contributed as a volunteer supporting educational outreach initiatives under Project Ganitham.',
    tags: ['Community Outreach', 'Collaboration'],
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

