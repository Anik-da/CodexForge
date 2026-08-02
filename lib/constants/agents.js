// Premier Flagship Hugging Face AI Models Pool
export const ENSEMBLE_MODEL_POOL = [
  'meta-llama/Meta-Llama-3-70B-Instruct',
  'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B',
  'Qwen/Qwen2.5-Coder-32B-Instruct',
  'deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct',
  'google/gemma-2-27b-it',
  'mistralai/Mixtral-8x7B-Instruct-v0.1',
  'mistralai/Mistral-7B-Instruct-v0.3',
  'microsoft/Phi-3.5-mini-instruct',
  'meta-llama/Llama-3.2-11B-Vision-Instruct',
  'meta-llama/Meta-Llama-3-8B-Instruct',
  'facebook/bart-large',
  'bigcode/starcoder',
  'Salesforce/codegen-350M-mono',
  'google/flan-t5-large',
  'HuggingFaceH4/zephyr-7b-beta'
];

export const AGENTS = [
  {
    id: 'architect',
    name: 'Software Architect',
    role: 'Architectural Blueprinting & System Design',
    model: 'meta-llama/Meta-Llama-3-70B-Instruct',
    ensembleModels: ['meta-llama/Meta-Llama-3-70B-Instruct', 'facebook/bart-large', 'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B'],
    icon: 'Layout',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    dependencies: [],
    defaultTasks: ['Analyze prompt requirements', 'Design multi-tier architecture', 'Map microservices data flow']
  },
  {
    id: 'uiux',
    name: 'UI/UX Designer',
    role: 'High-Fidelity Interface & Design System',
    model: 'google/gemma-2-27b-it',
    ensembleModels: ['google/gemma-2-27b-it', 'google/flan-t5-large', 'meta-llama/Meta-Llama-3-8B-Instruct'],
    icon: 'Palette',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    dependencies: ['architect'],
    defaultTasks: ['Design glassmorphic component hierarchy', 'Establish color tokens', 'Ensure WCAG AA accessibility']
  },
  {
    id: 'dbadmin',
    name: 'Database Administrator',
    role: 'Storage Engine & SQL DDL Architect',
    model: 'Qwen/Qwen2.5-Coder-32B-Instruct',
    ensembleModels: ['Qwen/Qwen2.5-Coder-32B-Instruct', 'Salesforce/codegen-350M-mono', 'deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct'],
    icon: 'Database',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    dependencies: ['architect'],
    defaultTasks: ['Synthesize ER relational schemas', 'Optimize indexing strategies', 'Enforce ACID transaction safety']
  },
  {
    id: 'backend',
    name: 'Backend Engineer',
    role: 'FastAPI & GraphQL Core Engine',
    model: 'deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct',
    ensembleModels: ['deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct', 'bigcode/starcoder', 'Qwen/Qwen2.5-Coder-32B-Instruct'],
    icon: 'Server',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    dependencies: ['architect'],
    defaultTasks: ['Synthesize REST endpoints', 'Integrate database drivers', 'Establish CORS & Auth guards']
  },
  {
    id: 'frontend',
    name: 'Frontend Engineer',
    role: 'Next.js 14 & Tailwind Interactive SPA',
    model: 'Qwen/Qwen2.5-Coder-32B-Instruct',
    ensembleModels: ['Qwen/Qwen2.5-Coder-32B-Instruct', 'meta-llama/Llama-3.2-11B-Vision-Instruct', 'meta-llama/Meta-Llama-3-8B-Instruct'],
    icon: 'Code',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    dependencies: ['uiux', 'backend'],
    defaultTasks: ['Implement responsive viewport layout', 'Bind state hooks', 'Optimize client-side render loops']
  },
  {
    id: 'qa',
    name: 'QA Engineer',
    role: 'Playwright & Vitest Quality Assurance',
    model: 'mistralai/Mistral-7B-Instruct-v0.3',
    ensembleModels: ['mistralai/Mistral-7B-Instruct-v0.3', 'meta-llama/Meta-Llama-3-8B-Instruct', 'google/flan-t5-large'],
    icon: 'CheckCircle2',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    dependencies: ['frontend'],
    defaultTasks: ['Draft automated verification scripts', 'Mock API responses', 'Execute regression suites']
  },
  {
    id: 'secops',
    name: 'SecOps Analyst',
    role: 'OAuth2 & SQL Injection Penetration Audit',
    model: 'meta-llama/Meta-Llama-3-70B-Instruct',
    ensembleModels: ['meta-llama/Meta-Llama-3-70B-Instruct', 'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B', 'microsoft/Phi-3.5-mini-instruct'],
    icon: 'ShieldAlert',
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    dependencies: ['backend', 'frontend'],
    defaultTasks: ['Scan codebase vulnerability vectors', 'Review OAuth handlers', 'Prevent XSS payload injection']
  },
  {
    id: 'devops',
    name: 'DevOps Architect',
    role: 'Docker Multi-Stage & Firebase Engine',
    model: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
    ensembleModels: ['mistralai/Mixtral-8x7B-Instruct-v0.1', 'microsoft/Phi-3.5-mini-instruct', 'google/flan-t5-large'],
    icon: 'Cloud',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    dependencies: ['qa', 'secops'],
    defaultTasks: ['Create multi-stage Docker configurations', 'Configure CI pipeline scripts', 'Generate production-ready assets']
  },
  {
    id: 'docwriter',
    name: 'Technical Writer',
    role: 'API Swagger Documentation & Readme Writer',
    model: 'google/gemma-2-27b-it',
    ensembleModels: ['google/gemma-2-27b-it', 'facebook/bart-large', 'google/flan-t5-large'],
    icon: 'FileText',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
    dependencies: ['architect', 'devops'],
    defaultTasks: ['Author installation guides', 'Document REST API routes', 'Design system setup instructions']
  },
  {
    id: 'productowner',
    name: 'Product Manager',
    role: 'Acceptance Verification & Final Signoff',
    model: 'meta-llama/Meta-Llama-3-70B-Instruct',
    ensembleModels: ['meta-llama/Meta-Llama-3-70B-Instruct', 'facebook/bart-large', 'deepseek-ai/DeepSeek-R1-Distill-Qwen-32B'],
    icon: 'Sparkles',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    dependencies: ['qa', 'docwriter'],
    defaultTasks: ['Verify compliance checklists', 'Measure functional latency', 'Authorize production deployment']
  }
];
