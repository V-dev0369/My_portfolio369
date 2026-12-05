export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  status: string;
  statusTone: 'indigo' | 'purple' | 'emerald' | 'amber';
  technologies: string[];
  isPrivateRepo: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshots?: ProjectScreenshot[];
  problemStatement: string;
  proposedSolution: string;
  architecture: {
    layers: { label: string; detail: string }[];
  };
  features: { label: string; state: 'Implemented' | 'In Progress' | 'Planned' }[];
  contribution: string;
  visualType: 'findit' | 'aris' | 'spendguard' | 'hospitality' | 'remoteok' | 'novaai';
}

export interface SkillItem {
  name: string;
  qualifier?: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'brain' | 'layers' | 'cpu';
  items: SkillItem[];
}

export interface LabExperiment {
  id: string;
  title: string;
  tag: 'Research Interest' | 'Active Experiment' | 'Hardware Exploration';
  summary: string;
  focusAreas: string[];
  iconName: 'network' | 'sparkles' | 'bot' | 'cpu' | 'workflow';
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Competition' | 'Certification' | 'Academic' | 'Award' | 'Internship';
  issuer: string;
  date?: string;
  description: string;
  credentialUrl?: string;
}

/**
 * PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update the placeholder values below before public deployment:
 * 1. `contact.email`: Replace "varad.patil.contact@example.com" with your real email
 *    and set `contact.isEmailPlaceholder` to `false`.
 * 2. `profile.resumeUrl`: Place your resume PDF in `public/resume.pdf`, set
 *    `resumeUrl: "/resume.pdf"`, and set `isResumePlaceholder` to `false`.
 * 3. `achievements`: Add verified achievements when available; while empty,
 *    the Achievements section stays hidden automatically.
 */
export const portfolioConfig = {
  profile: {
    name: 'VARAD PATIL',
    displayName: 'Varad Patil',
    identity: 'Python Developer | AI Enthusiast | Automation & Intelligent Systems',
    tagline: 'Exploring Intelligence. Engineering Possibilities. Building the Future.',
    shortIntro:
      "I'm an engineering student passionate about Python development, artificial intelligence, automation, and emerging technologies. I enjoy transforming innovative ideas into practical software solutions and experimenting with intelligent systems.",
    heroLabel: "HELLO, I'M VARAD PATIL",
    heroHeading: 'Building Intelligent Solutions Through Code.',
    heroDescription:
      'Python Developer, AI Enthusiast and Technology Explorer passionate about creating intelligent applications, automation systems, and innovative software solutions.',
    heroTags: [
      'Python Developer',
      'AI Enthusiast',
      'Basic Prompt Engineering',
      'Automation Explorer',
      'C++ Learner',
    ],
    // PLACEHOLDER: Add your resume PDF at `public/resume.pdf` and set `isResumePlaceholder: false`
    resumeUrl: '',
    isResumePlaceholder: true,
  },

  contact: {
    heading: "Have an Idea? Let's Build Something.",
    description:
      "I'm always interested in exploring innovative ideas, collaborating on interesting projects, and connecting with people passionate about technology.",
    githubUrl: 'https://github.com/V-dev0369',
    linkedinUrl: 'https://www.linkedin.com/in/varad-patil369/',
    email: 'vsure4554@gmail.com',
    isEmailPlaceholder: false,
  },

  about: {
    heading: 'Beyond the Code.',
    paragraphs: [
      "I'm Varad Patil, a Computer Science Engineering student and technology enthusiast passionate about software development, artificial intelligence, automation, and emerging technologies.",
      'My primary programming interest is Python development. I enjoy experimenting with AI tools, developing intelligent applications, exploring AI-assisted development, and learning how different technologies can work together.',
      "I'm also learning C++, exploring embedded systems through Arduino, and investigating concepts related to Artificial General Intelligence (AGI).",
      'I believe in learning through experimentation, building practical projects, and continuously improving my technical capabilities.',
    ],
    highlights: [
      {
        label: 'Education',
        value: 'FY CSE — TKIET',
        detail: 'Tatyasaheb Kore Institute of Engineering and Technology',
      },
      {
        label: 'Primary Focus',
        value: 'Python & Intelligent Systems',
        detail: 'Automation workflows, AI-assisted apps, and practical tooling',
      },
      {
        label: 'Philosophy',
        value: 'Learn by Building',
        detail: 'Hands-on experimentation from software logic to hardware prototypes',
      },
      {
        label: 'Aspirations',
        value: 'AI & Systems Engineering',
        detail: 'Bridging applied AI orchestration with reliable software architecture',
      },
    ],
  },

  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages & problem solving',
      iconName: 'code',
      items: [
        { name: 'Python', qualifier: 'Development' },
        { name: 'C++', qualifier: 'Learning' },
      ],
    },
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      subtitle: 'Applied AI & emerging intelligence',
      iconName: 'brain',
      items: [
        { name: 'Prompt Engineering', qualifier: 'Basic' },
        { name: 'AI-assisted Development' },
        { name: 'AI Workflow Experimentation' },
        { name: 'AI Orchestration', qualifier: 'Exploring' },
        { name: 'AGI Concepts', qualifier: 'Research Interest' },
      ],
    },
    {
      id: 'software',
      title: 'Software Development',
      subtitle: 'Practical applications & automation',
      iconName: 'layers',
      items: [
        { name: 'AI-assisted Website Development' },
        { name: 'Automation Development' },
        {
          name: 'API Integration',
          qualifier: 'Applied in Projects',
          note: 'Demonstrated in RemoteOK Job Notifier & FastAPI services',
        },
      ],
    },
    {
      id: 'hardware',
      title: 'Hardware & Embedded Systems',
      subtitle: 'Physical computing & prototyping',
      iconName: 'cpu',
      items: [
        { name: 'Arduino', qualifier: 'Learning and Experimentation' },
        { name: 'Electronics Prototyping' },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'findit-ai',
      number: '01',
      title: 'FINDIT-AI',
      category: 'Artificial Intelligence | Productivity',
      shortDescription:
        'An AI-powered intelligent file management system designed to simplify digital file organization and retrieval through AI-powered search.',
      status: 'Near Completion / In Development',
      statusTone: 'indigo',
      technologies: ['Python', 'AI Search', 'File Indexing', 'Automation'],
      isPrivateRepo: true,
      screenshots: [
        {
          src: '/projects/findit-ai-1.png',
          alt: 'FindIt AI desktop application showing natural language file search and local AI indexing',
          caption: 'Natural language file search with local AI query correction and folder indexing',
        },
        {
          src: '/projects/findit-ai-2.png',
          alt: 'FindIt AI quick search overlay with Speak to search and Quick search input',
          caption: 'Floating Quick Search & voice-ready overlay for rapid file retrieval',
        },
      ],
      problemStatement:
        'Local workspaces and digital folders quickly become cluttered with documents, notes, and media, making keyword-only file search slow and frustrating.',
      proposedSolution:
        'An intelligent file management system that organizes digital files and helps users locate documents through AI-powered semantic and contextual discovery.',
      architecture: {
        layers: [
          { label: 'File Scanner & Indexer', detail: 'Monitors and catalogs workspace directories' },
          { label: 'AI Discovery Engine', detail: 'Interprets natural queries for document retrieval' },
          { label: 'Organization Layer', detail: 'Simplifies categorization and file management' },
        ],
      },
      features: [
        { label: 'Intelligent file organization concepts', state: 'In Progress' },
        { label: 'AI-assisted file discovery workflow', state: 'In Progress' },
        { label: 'Simplified file management interface', state: 'In Progress' },
        { label: 'Improved information retrieval pipeline', state: 'In Progress' },
      ],
      contribution:
        'Designed the core concept, file-indexing architecture, and AI-assisted retrieval workflow as sole developer.',
      visualType: 'findit',
    },
    {
      id: 'aris',
      number: '02',
      title: 'ARIS',
      category: 'AI Assistant | Intelligent Systems',
      shortDescription:
        'An experimental personal AI assistant project exploring intelligent interactions, task automation, and AI-powered capabilities.',
      status: 'Experimental / In Development',
      statusTone: 'purple',
      technologies: ['Python', 'AI Assistants', 'Task Automation', 'Prompt Engineering'],
      isPrivateRepo: true,
      problemStatement:
        'Everyday developer and personal workflows involve repetitive context switching between tools, scripts, and information lookups.',
      proposedSolution:
        'A modular experimental personal AI assistant built to test natural interaction patterns, task automation hooks, and extensible AI-driven routines.',
      architecture: {
        layers: [
          { label: 'Interaction Layer', detail: 'Processes user intent and structured prompts' },
          { label: 'Orchestration Core', detail: 'Routes requests to automation modules' },
          { label: 'Task Modules', detail: 'Executes utility scripts and assistant actions' },
        ],
      },
      features: [
        { label: 'Conversational intent handling prototype', state: 'In Progress' },
        { label: 'Modular task automation experiments', state: 'In Progress' },
        { label: 'AI-powered capability routing', state: 'Planned' },
      ],
      contribution:
        'Initiated and architected the assistant experiment to explore how Python automation and AI orchestration can work together.',
      visualType: 'aris',
    },
    {
      id: 'spend-guard',
      number: '03',
      title: 'SPEND GUARD',
      category: 'FinTech | Mobile Application',
      shortDescription:
        'A personal finance management application designed to help users monitor expenses, understand spending behaviour, and gain intelligent financial insights.',
      status: 'In Development',
      statusTone: 'amber',
      technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
      isPrivateRepo: true,
      problemStatement:
        'Students and young earners often struggle to track daily micro-expenses and recognize impulsive spending patterns before budgets are exceeded.',
      proposedSolution:
        'A cross-platform mobile finance companion combining clean transaction tracking with behavioural spending analytics and intelligent insights.',
      architecture: {
        layers: [
          { label: 'Mobile Client', detail: 'React Native + Expo + TypeScript UI' },
          { label: 'Backend & Auth', detail: 'Supabase database and real-time sync' },
          { label: 'Insights Engine', detail: 'Categorization, alerts, and forecasting logic' },
        ],
      },
      features: [
        { label: 'Transaction management', state: 'In Progress' },
        { label: 'Spending analytics', state: 'Planned' },
        { label: 'AI-powered insights', state: 'Planned' },
        { label: 'Impulse spending alerts', state: 'Planned' },
        { label: 'Balance forecasting', state: 'Planned' },
      ],
      contribution:
        'Leading mobile application design, TypeScript component architecture, and Supabase schema integration.',
      visualType: 'spendguard',
    },
    {
      id: 'smart-hospitality',
      number: '04',
      title: 'SMART HOSPITALITY SYSTEM',
      category: 'Full-Stack Development | Automation',
      shortDescription:
        'A smart hospitality management platform designed to modernize cafe operations through QR-based table identification, digital ordering, and real-time kitchen communication.',
      status: 'Active Build',
      statusTone: 'emerald',
      technologies: ['Python', 'FastAPI', 'React', 'SQLite', 'WebSockets'],
      isPrivateRepo: true,
      liveDemoUrl: 'https://smart-hospitality-system.vercel.app/',
      screenshots: [
        {
          src: '/projects/smart-hospitality-2.png',
          alt: 'Smart Hospitality Platform digital menu and category filtering interface',
          caption: 'Customer & Worker digital ordering menu with category filters and table identification',
        },
        {
          src: '/projects/smart-hospitality-1.jpg',
          alt: 'Smart Hospitality Platform Admin Console showing Table and QR Code Management',
          caption: 'Admin Hospitality Management Console with Table & QR Code generation',
        },
      ],
      problemStatement:
        'Traditional cafe ordering relies on manual paper slips and verbal relay, causing order delays, table mix-ups, and slow kitchen coordination.',
      proposedSolution:
        'An end-to-end digital hospitality platform connecting table-side QR menus directly to a live WebSocket-powered kitchen dashboard with voice announcements.',
      architecture: {
        layers: [
          { label: 'Table QR Client', detail: 'React digital menu bound to table ID' },
          { label: 'FastAPI + WebSockets', detail: 'Real-time order dispatch and state sync' },
          { label: 'Kitchen Dashboard + SQLite', detail: 'Live order queue with voice announcements' },
        ],
      },
      features: [
        { label: 'QR-based table identification', state: 'Implemented' },
        { label: 'Digital menu and ordering', state: 'Implemented' },
        { label: 'Real-time kitchen dashboard', state: 'Implemented' },
        { label: 'WebSocket communication', state: 'Implemented' },
        { label: 'Voice-based kitchen announcements', state: 'Implemented' },
      ],
      contribution:
        'Engineered the FastAPI WebSocket backend, SQLite persistence layer, and React interfaces for both guests and kitchen staff.',
      visualType: 'hospitality',
    },
    {
      id: 'remoteok-notifier',
      number: '05',
      title: 'REMOTEOK PYTHON JOB NOTIFIER',
      category: 'Python | Automation',
      shortDescription:
        'A Python automation project designed to identify relevant RemoteOK job opportunities and deliver job notifications through Telegram.',
      status: 'Public Repository',
      statusTone: 'emerald',
      technologies: ['Python', 'RemoteOK API', 'Telegram Bot API', 'Automation'],
      isPrivateRepo: false,
      githubUrl: 'https://github.com/V-dev0369/remoteok-python-job-notifier',
      problemStatement:
        'Manually checking job boards repeatedly wastes time and risks missing newly posted remote engineering opportunities.',
      proposedSolution:
        'An automated Python script that fetches RemoteOK listings via API, filters relevant roles, and pushes instant formatted alerts to Telegram.',
      architecture: {
        layers: [
          { label: 'RemoteOK Fetcher', detail: 'Polls RemoteOK API for fresh job listings' },
          { label: 'Filter & Deduplicator', detail: 'Matches relevant keywords and avoids repeats' },
          { label: 'Telegram Notifier', detail: 'Delivers structured job alerts via Bot API' },
        ],
      },
      features: [
        { label: 'Automated RemoteOK job fetching', state: 'Implemented' },
        { label: 'Relevance filtering logic', state: 'Implemented' },
        { label: 'Telegram notification delivery', state: 'Implemented' },
      ],
      contribution:
        'Built and published the complete Python automation pipeline and Telegram bot integration.',
      visualType: 'remoteok',
    },
    {
      id: 'nova-ai',
      number: '06',
      title: 'NOVAAI',
      category: 'AI Assistant | Cross-Platform',
      shortDescription:
        'A modular AI assistant built using Python and Flutter, exploring clean separation between backend intelligence and a cross-platform client.',
      status: 'In Development',
      statusTone: 'purple',
      technologies: ['Python', 'Flutter', 'Modular Architecture', 'AI Assistant'],
      isPrivateRepo: true,
      problemStatement:
        'Monolithic assistant prototypes are hard to extend when adding new AI capabilities, tools, or client interfaces.',
      proposedSolution:
        'A modular assistant architecture pairing a Python intelligence backend with a responsive Flutter client interface.',
      architecture: {
        layers: [
          { label: 'Flutter Client', detail: 'Cross-platform user interface for assistant interactions' },
          { label: 'Python Core', detail: 'Modular assistant logic and capability routing' },
          { label: 'Plugin Modules', detail: 'Extensible task and AI workflow handlers' },
        ],
      },
      features: [
        { label: 'Modular Python assistant backend', state: 'In Progress' },
        { label: 'Flutter cross-platform interface', state: 'In Progress' },
        { label: 'Extensible capability modules', state: 'Planned' },
      ],
      contribution:
        'Designing the modular Python backend structure and Flutter client integration.',
      visualType: 'novaai',
    },
  ] as ProjectItem[],

  innovationLab: [
    {
      id: 'ai-orchestration',
      title: 'AI Orchestration Exploration',
      tag: 'Active Experiment',
      summary:
        'Investigating how specialized AI prompts, tools, and scripts can coordinate multi-step workflows reliably.',
      focusAreas: ['Multi-step tool chaining', 'Structured outputs', 'Context routing'],
      iconName: 'network',
    },
    {
      id: 'agi-concepts',
      title: 'Artificial General Intelligence (AGI) Concepts',
      tag: 'Research Interest',
      summary:
        'Studying foundational ideas around general reasoning, memory architectures, and autonomous problem solving.',
      focusAreas: ['Reasoning loops', 'Adaptive memory', 'Agentic architectures'],
      iconName: 'sparkles',
    },
    {
      id: 'personal-ai-assistants',
      title: 'Personal AI Assistant Experiments',
      tag: 'Active Experiment',
      summary:
        'Prototyping conversational interfaces and task-execution helpers that reduce friction in daily engineering work.',
      focusAreas: ['Intent parsing', 'Local workflow triggers', 'Modular assistant design'],
      iconName: 'bot',
    },
    {
      id: 'arduino-embedded',
      title: 'Arduino and Embedded Systems',
      tag: 'Hardware Exploration',
      summary:
        'Hands-on experimentation with microcontrollers, sensors, and basic electronics prototyping alongside C++ learning.',
      focusAreas: ['Microcontroller I/O', 'Sensor prototyping', 'Embedded C++'],
      iconName: 'cpu',
    },
    {
      id: 'ai-automation',
      title: 'AI Automation Experiments',
      tag: 'Active Experiment',
      summary:
        'Combining Python scripts, APIs, and AI-assisted development to automate repetitive information and file workflows.',
      focusAreas: ['API pipelines', 'Smart notifications', 'Intelligent file tooling'],
      iconName: 'workflow',
    },
  ] satisfies LabExperiment[],

  education: [
    {
      institution: 'TKIET – Tatyasaheb Kore Institute of Engineering and Technology',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      status: 'First Year (FY CSE)',
      focus: 'Building strong foundations in programming, computational thinking, and intelligent systems.',
    },
  ],

  // Keep empty until verified achievements are supplied by the developer.
  // While empty, the Achievements section remains hidden per requirements.
  achievements: [] as AchievementItem[],
};
