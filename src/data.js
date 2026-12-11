// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Akshat Tyagi',
  role: 'Backend and AI engineer',
  building: ['RAG pipelines', 'multi-agent systems', 'full-stack SaaS', 'LLM guardrails'],
  intro:
    "I'm a final-year B.Tech student in Electronics and Communication Engineering at LNMIIT Jaipur. I build LLM systems that keep working when models don't: retrieval pipelines, agent orchestration and the backends around them.",
  email: '23uec510@lnmiit.ac.in',
  links: {
    GitHub: 'https://github.com/Tyagi-Akshat/',
    LinkedIn: 'https://www.linkedin.com/in/akshat-tyagi-37756b347/',
    LeetCode: 'https://leetcode.com/u/AkshatTyagi10/',
    Codeforces: 'https://codeforces.com/profile/akshattyagi10',
    CodeChef: 'https://www.codechef.com/users/labor_lice_26',
  },
}

// value is animated as a count-up when it's a number
export const stats = [
  { value: 1000, suffix: '+', label: 'problems solved across platforms' },
  { value: 3, prefix: 'Top ', suffix: '%', label: 'of global coders on LeetCode' },
  { text: 'Knight', label: 'on LeetCode, Pupil on Codeforces' },
  { value: 3, suffix: ' star', label: 'rating on CodeChef' },
]

export const pipeline = [
  { title: 'Your question', sub: 'user query' },
  { title: 'Guardrails', sub: 'input validation' },
  { title: 'Retriever', sub: 'pgvector search' },
  { title: 'Llama on Groq', sub: 'generation' },
  { title: 'Fact check', sub: 'grounding guard' },
  { title: 'Ragas', sub: 'quality scores' },
]

export const experience = [
  {
    org: 'Divya Laxmi Pvt Ltd.',
    role: 'Backend Intern',
    when: 'Jun – Jul 2026',
    where: 'Remote',
    points: [
      'Built a RAG backend for the company website: vector embeddings in PostgreSQL for retrieval, Groq-hosted Llama models for generation.',
      'Added input validation and hallucination-detection guardrails that filter unsafe or ungrounded queries before and after generation.',
      'Set up an evaluation pipeline with Ragas to benchmark retrieval and answer quality, and used its scores to tune the system.',
    ],
  },
  {
    org: 'LNMIIT',
    role: 'Teaching Assistant, AI & ML course',
    when: 'Aug – Dec 2025',
    where: 'Jaipur',
    points: ['Ran lab sessions, cleared students’ doubts and evaluated assignments for the course instructor.'],
  },
  {
    org: 'The LNM Institute of Information Technology',
    role: 'B.Tech, Electronics and Communication Engineering',
    when: 'Aug 2023 – May 2027',
    where: 'Jaipur',
    points: ['CGPA 7.83.'],
  },
]

export const projects = [
  {
    title: 'AI Travel Planning System',
    when: 'Jul – Aug 2026',
    github: 'https://github.com/Tyagi-Akshat/trip-planner-agent',
    summary: 'Plans a whole trip from one conversation, with four AI agents working together.',
    numbers: [['4', 'autonomous agents'], ['70B', 'Llama 3.3 on Groq'], ['1', 'chat to a full itinerary']],
    stack: ['LangGraph', 'LangChain', 'Groq', 'PostgreSQL', 'Docker', 'Streamlit'],
    points: [
      'Orchestrates four agents with LangGraph: Flight, Hotel, Itinerary and Final Response.',
      'Groq-hosted Llama 3.3 70B handles low-latency reasoning and tool calls against live flight and hotel search APIs.',
      'PostgreSQL in Docker stores agent memory and conversation state, so planning stays context-aware across turns.',
      'A Streamlit interface lets users build a personalised itinerary in a single conversation.',
    ],
  },
  {
    title: 'AI-Powered Website Builder',
    when: 'May – Jun 2026',
    github: 'https://github.com/Tyagi-Akshat/AI-Website-Builder',
    summary: 'A full-stack SaaS that generates and edits websites from prompts, and stays up when models go down.',
    numbers: [['8', 'LLMs in the fallback cascade'], ['27', 'REST endpoints'], ['12', 'React 19 pages']],
    stack: ['MongoDB', 'Express', 'React 19', 'Node.js', 'JWT', 'Stripe', 'LLM APIs'],
    points: [
      'Generation cascades across 2 providers and 8 models with 3-retry backoff, per-provider token budgets, a 120 s timeout and an offline fallback.',
      'A four-state outcome engine (saved, kept-previous, template, incomplete) validates output and charges credits only on success, so a broken edit never overwrites a working site.',
      '27 REST endpoints across 5 route modules over 3 MongoDB collections, with a 12-page React 19 frontend.',
      'JWT auth with bcrypt, 6-digit email OTP and password reset, plus usage-based credits sold through 3 Stripe packages with idempotent payment checks.',
    ],
  },
  {
    title: 'AI-Powered Mock Interview Platform',
    when: 'Apr – May 2026',
    github: 'https://github.com/Tyagi-Akshat/interview-ai',
    summary: 'Turns a resume and a job description into a full interview prep report.',
    numbers: [['0–100', 'resume match score'], ['8', 'REST endpoints'], ['6', 'structured report fields']],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Gemini API', 'Zod', 'JWT'],
    points: [
      'Upload a resume PDF and a job description to get a match score, technical and behavioural questions, skill gaps and a day-by-day prep plan.',
      'Zod schemas converted to JSON Schema force Gemini into structured output, so replies parse straight into MongoDB with no manual cleanup.',
      'Layered backend: routes, controllers, services, models and middleware across auth and interview modules.',
    ],
  },
]

export const skills = {
  Languages: ['Python', 'C++', 'JavaScript', 'SQL'],
  'AI / LLM': ['LangChain', 'LangGraph', 'RAG', 'Vector embeddings', 'Ragas', 'Groq', 'Gemini API', 'NumPy', 'Pandas'],
  Backend: ['FastAPI', 'Node.js', 'Express.js', 'React', 'Next.js'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
  Tools: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman'],
  Fundamentals: ['DSA', 'OOP', 'DBMS', 'Operating systems', 'Computer networks', 'REST APIs'],
}

export const beyond = [
  { title: 'Cricket Coordinator', where: 'LNMIIT', when: 'Feb 2025 – Jul 2026', text: 'Managed the 20+ player college team: practice sessions, inter-college tournaments and logistics.' },
  { title: 'Creative Team Head', where: 'Desportivos, LNMIIT', when: 'Apr 2024 – Jul 2026', text: 'Led branding, promotions and multimedia content for the institute’s annual sports festival.' },
  { title: 'Competitive programmer', where: 'Codeforces, LeetCode, CodeChef', when: 'Ongoing', text: 'Pupil on Codeforces, Knight on LeetCode and 3 star on CodeChef, with 1000+ problems solved.' },
]
