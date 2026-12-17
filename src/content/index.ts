export const profile = {
  email: "Anwesha.birati@gmail.com",
  github: "https://github.com/Anwesha2006",
  linkedin: "https://www.linkedin.com/in/anwesha-baidya-b6a563348/",
  education:
    "B.Tech Computer Science & Engineering, Narula Institute of Technology, Kolkata · Expected May 2028",
  courses:
    "Data Structures & Algorithms, Object-Oriented Programming, AI/ML Development, Operating Systems",
};
export const skills = {
  Languages:
    "Python, C/C++, JavaScript, TypeScript, HTML5, CSS3, SQL (PostgreSQL)",
  "AI/ML & agents": "LangChain, LangGraph, pandas, NumPy",
  Frameworks:
    "Flask, FastAPI, Streamlit, React.js, Node.js, Express.js, Next.js, Tailwind CSS",
  "Developer tools":
    "Git, GitHub, Postman, MongoDB, VS Code, npm, Docker, CI/CD",
};
export const achievements: [number, string, string, string][] = [
  [
    2026,
    "TCS Hackathon",
    "2nd runner-up",
    "Cybersecurity track, among 200 participants",
  ],
  [
    2026,
    "Daksh — Heritage Institute of Technology",
    "1st place",
    "Annual techno-management fest",
  ],
  [
    2026,
    "EnCode — IIT Guwahati",
    "Top 10 finalist",
    "500+ teams, national-level innovation challenge",
  ],
  [
    2025,
    "Smart India Hackathon",
    "Qualified for national level",
    "1,500+ teams, Smart Curriculum & Attendance App solution",
  ],
  [
    2025,
    "IEEE Ideon",
    "3rd place",
    "Technical event organized by IEEE CIS and CS Student Chapter",
  ],
];
export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string;
  extra?: string;
  demo?: string;
  problem: string;
  overview: string;
  facts: string[];
  proposal: string;
};
export const projects: Project[] = [
  {
    slug: "promptshield",
    title: "PromptShield",
    summary:
      "Security middleware for LLM applications, designed to intercept requests, detect prompt injection and mask sensitive data.",
    stack: "Node.js / Express / MongoDB / Ollama",
    extra: "Next.js / JavaScript / Tailwind CSS",
    problem:
      "An application can send an API key or personal information to a language model along with a legitimate question. A prompt can also contain instructions that try to redirect the model.",
    overview:
      "PromptShield sits between an application and an LLM as a reverse proxy. It intercepts requests so the application can apply security policies at that boundary.",
    facts: [
      "The proxy supports prompt injection detection, API key and PII masking, and reversible tokenization.",
      "A Chrome extension and Next.js dashboard provide threat monitoring, security analytics and policy management.",
    ],
    proposal:
      "Compare detection against a baseline on labeled synthetic prompts. Document corpus size and splits, examine false alarms and missed attacks in a confusion matrix, and measure added latency.",
  },
  {
    slug: "mindpulse",
    title: "MindPulse",
    summary:
      "A conversational mood check-in agent that extracts themes and potential risk indicators and surfaces trends over time.",
    stack: "Python / FastAPI / LangChain / TypeScript / SQLite",
    demo: "https://mind-pulse-kappa.vercel.app/",
    problem:
      "A single check-in captures a moment. Finding recurring themes across weeks of free-form conversation takes more than rereading the latest entry.",
    overview:
      "MindPulse uses periodic conversations to log mood and state. A Groq-powered LLM pipeline extracts information from each check-in for review over time.",
    facts: [
      "The pipeline identifies mood, themes and potential risk indicators. These indicators are non-diagnostic.",
      "The agent surfaces trends across logged check-ins.",
    ],
    proposal:
      "Use labeled synthetic check-ins to test whether paraphrases yield consistent themes. Review disagreements separately for ambiguous entries.",
  },
  {
    slug: "escrowgig",
    title: "EscrowGig",
    summary:
      "Decentralized freelance escrow on Stellar Testnet, using Soroban smart contracts for milestone-based payments.",
    stack: "React / Rust / Soroban / WASM",
    extra: "JavaScript / Vite",
    demo: "https://es-crow-gig-opjw.vercel.app/",
    problem:
      "Freelance projects often span several deliverables. How can a client and freelancer connect payments to individual milestones?",
    overview:
      "EscrowGig connects a React and Vite frontend to Stellar Testnet. Soroban smart contracts written in Rust handle milestone-based escrow.",
    facts: [
      "The frontend integrates Freighter Wallet for interaction with Stellar Testnet.",
      "Deployment uses GitHub Actions and Vercel.",
    ],
    proposal:
      "Test how the contract handles unauthorized requests and interrupted transactions on Testnet. Compare the resulting contract state with what the frontend displays.",
  },
];
