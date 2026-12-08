// ─────────────────────────────────────────────────────────────
//  All portfolio content lives in this one file.
//  Edit text, links and projects here; the components read from it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Hamza Ayub Khan',
  firstName: 'Hamza',
  role: 'AI Full Stack Developer',
  location: 'Mumbai, India',
  timeZone: 'Asia/Kolkata',
  email: 'hamzaayubkhan001@gmail.com',
  // Set to null to hide the phone number from the site.
  phone: '+91-7007215702',
  // Files in /public. The .webp is used where supported, the .jpg elsewhere.
  photo: { webp: 'hamza.webp', jpg: 'hamza.jpg', alt: 'Portrait of Hamza Ayub Khan' },
  resume: 'Hamza_Ayub_Khan_Resume.pdf',
  status: 'Open to Software Developer roles',
  socials: {
    github: 'https://github.com/Hamza-khan02',
    linkedin: 'https://www.linkedin.com/in/hamza-ayub-khan-4040b625b/',
  },
}

// Hero headline. Words inside *asterisks* are set in italic.
export const headline = 'Full-stack developer building *AI-powered* products and the automation behind them.'

export const intro =
  "I'm Hamza, an AI Full Stack Developer at Positive Quadrant Technologies. I build web platforms with Next.js, Node.js and FastAPI, and Python desktop tools that take slow, manual work off people's hands."

export const about = {
  lead: 'I like work where software quietly takes over a slow, manual job.',
  paragraphs: [
    'At Positive Quadrant I build that kind of software every day: an ERP that fills itself in, a product catalogue you can search with a sentence in Hindi, and sales orders generated straight from a PO PDF. Each tool ships as a single EXE with tests and versioned releases, so the team can rely on it.',
    'On the web I work across the stack with Next.js, React, Node.js and FastAPI on PostgreSQL, MySQL or MongoDB. I care about the parts users never see: payment webhooks that are verified, bookings that cannot collide, and data protected by row-level security.',
    "I graduated in Computer Science in 2026 and I'm looking for a Software Developer role where I can ship real products and keep learning from a strong team.",
  ],
}

export const experience = [
  {
    role: 'AI Full Stack Developer',
    company: 'Positive Quadrant Technologies LLP',
    location: 'Mumbai, India',
    period: 'Oct 2026 — Present',
    points: [
      'Built an offline AI image search app (CLIP, FAISS) that finds catalogue photos from English or Hindi text, or from a photo.',
      'Built 10+ Python desktop tools (PySide6, UI Automation) that automate data entry in a jewellery ERP (Gemisoft).',
      'Automated quotations, sales orders and packing lists from PO PDFs (OCR) and Excel files, with validation checks.',
      'Shipped each tool as a single EXE (PyInstaller) with unit tests and versioned releases, deployed to team users.',
    ],
    tech: ['Python', 'PySide6', 'CLIP', 'FAISS', 'OCR', 'UI Automation', 'PyInstaller', 'Pytest'],
  },
]

// Featured projects get a full case-study row; the rest go in the index list below.
// links.github / links.live are optional. private: true notes that the repo is private.
export const featuredProjects = [
  {
    title: 'Indoor Academy',
    kind: 'Full-stack web platform',
    period: 'Aug — Nov 2026',
    summary:
      'Management platform for a cricket academy with two branches: students, coaches, batches, attendance, fees and tournaments, plus online booking of nets, turf and bowling machines.',
    highlights: [
      'Online booking that uses database transactions to prevent double bookings.',
      'Razorpay payments (UPI, cards, net banking) with webhook signature verification and refunds.',
      'Role-based access for 4 user roles, JWT authentication with bcrypt, and an installable PWA.',
    ],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Razorpay', 'JWT', 'PWA'],
    links: { github: 'https://github.com/Hamza-khan02/indoor-academy' },
  },
  {
    title: 'TripMate AI',
    kind: 'Collaborative travel planning',
    period: 'Oct 2026 — Present',
    inProgress: true,
    private: true,
    summary:
      'A monorepo travel platform for planning trips with friends: a Next.js frontend and a FastAPI REST API on Supabase PostgreSQL.',
    highlights: [
      'Collaborative trip planning with invite links, shared multi-currency expenses, maps and weather alerts.',
      'User data secured with Supabase Auth and row-level security.',
      'GitHub Actions CI runs linting, type checks and tests on every change.',
    ],
    tech: ['Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'Supabase', 'GitHub Actions'],
    links: {},
  },
  {
    title: 'MY JARVIS',
    kind: 'AI voice assistant for Windows',
    period: 'Jul 2026',
    private: true,
    summary:
      'A voice assistant that understands Hindi, Hinglish and English, acts on the PC through LLM tool calling and speaks its replies.',
    highlights: [
      'Controls the PC through LLM tool calling, from plain spoken requests in three languages.',
      'Integrates 5 AI providers (Claude, OpenAI, Gemini, Groq, Ollama) with automatic failover.',
      'Screen vision lets it read what is on the screen before it acts.',
    ],
    tech: ['Python', 'PySide6', 'OpenAI', 'Claude', 'Gemini', 'Groq', 'Ollama'],
    links: {},
  },
]

export const moreProjects = [
  {
    title: 'PRISM',
    summary:
      'Tender data platform: React 19 console, Express 5 API with a job queue, SQL Server and a Python extraction runtime. Matched the original engine on all 630 sample records.',
    tech: ['React', 'Express', 'SQL Server', 'Python'],
    links: { github: 'https://github.com/Hamza-khan02/Digimarket-Tender' },
  },
  {
    title: 'TenderIQ',
    summary:
      'Chat app that turns tender notices (HTML, PDF, ZIP) into a schema-validated 72-field JSON record, with OCR and an evidence check on every AI value.',
    tech: ['React', 'FastAPI', 'Claude', 'LiteLLM'],
    links: { github: 'https://github.com/Hamza-khan02/TenderIQ' },
  },
  {
    title: 'TradingView MCP Server',
    summary:
      'MCP server that lets Claude Desktop control TradingView Desktop over the Chrome DevTools Protocol: symbols, OHLCV export, indicators, alerts.',
    tech: ['TypeScript', 'Node.js', 'MCP', 'Vitest'],
    links: { github: 'https://github.com/Hamza-khan02/tradingview' },
  },
  {
    title: 'MailPilot',
    summary:
      "Windows app that sends scheduled emails from users' own Gmail and Outlook accounts through the Gmail API and Microsoft Graph (OAuth 2.0).",
    tech: ['Python', 'Gmail API', 'MS Graph'],
    private: true,
    links: { live: 'https://hamza-khan02.github.io/mailpilot/' },
  },
  {
    title: 'Quirex',
    summary: 'Real-estate web app: admins list properties, users browse and buy. JWT auth, image uploads, API and browser tests.',
    tech: ['React', 'Express', 'MongoDB'],
    links: { github: 'https://github.com/Hamza-khan02/quirex' },
  },
  {
    title: 'CODEMOTION',
    summary: 'Creative-coding experiment that rebuilds a photo from thousands of true-colour squares.',
    tech: ['TypeScript'],
    links: { github: 'https://github.com/Hamza-khan02/codemotion', live: 'https://codemotion-six.vercel.app' },
  },
]

export const skills = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C++'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS', 'Responsive design', 'PWA'] },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'WebSockets / Socket.io', 'JWT & OAuth 2.0', 'Razorpay'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Supabase', 'Prisma', 'SQLAlchemy'],
  },
  {
    title: 'AI & ML',
    items: ['Claude, OpenAI & Gemini APIs', 'LLM tool calling', 'PyTorch', 'Hugging Face', 'CLIP', 'FAISS'],
  },
  {
    title: 'Automation',
    items: ['PySide6', 'UI Automation', 'pywin32', 'OCR', 'Excel & PDF automation', 'PyInstaller'],
  },
  {
    title: 'Tooling',
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Postman', 'Vitest', 'Pytest'],
  },
  {
    title: 'Foundations',
    items: ['Data structures & algorithms', 'DBMS', 'OOP', 'Operating systems', 'Computer networks'],
  },
]

export const education = [
  {
    school: 'Shri Ramswaroop Memorial University',
    degree: 'B.Tech, Computer Science and Engineering',
    location: 'Lucknow',
    period: '2022 — 2026',
    score: 'CGPA 8.08',
  },
  {
    school: 'Gopal Public School',
    degree: 'Intermediate, CBSE',
    location: 'Sultanpur',
    period: '2020 — 2021',
  },
]

export const certifications = [
  { title: 'Front-End Developer', issuer: 'Cognifyz' },
  { title: 'JavaScript: Basic to Advanced', issuer: 'L&T Edutech' },
  { title: 'Cyber Job Simulation', issuer: 'Deloitte' },
]

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
