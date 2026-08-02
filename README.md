# CodexForge

> **Autonomous AI Engineering Platform** - Built for the ChatGPT Codex Hackathon

![CodexForge Banner](https://img.shields.io/badge/Built%20for-ChatGPT%20Codex%20Hackathon-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Firebase](https://img.shields.io/badge/Firebase-11-orange)
![License](https://img.shields.io/badge/license-MIT-green)

## 🚀 Overview

CodexForge transforms your ideas into production-ready applications through autonomous AI collaboration. Watch a multi-agent software team plan, design, build, test, review, evaluate, and deploy your application - all from a single natural language prompt.

**Live Demo:** [https://codex-forge.web.app](https://codex-forge.web.app)

## ✨ Features

### 🧠 Multi-Agent System
10 specialized AI agents work together seamlessly:
- **Planner Agent** - Creates detailed project plans and milestones
- **Architect Agent** - Designs system architecture and tech stack
- **Frontend Engineer** - Builds UI components and user flows
- **Backend Engineer** - Creates APIs and business logic
- **Database Engineer** - Designs schemas and data models
- **QA Engineer** - Tests and validates functionality
- **Security Engineer** - Performs security audits
- **DevOps Engineer** - Sets up deployment and CI/CD
- **Documentation Engineer** - Creates comprehensive docs
- **Reviewer Agent** - Conducts final code review

### 📊 Building Evals
Automatic evaluation system scores your project on:
- Code Quality
- Security
- Test Coverage
- Performance
- Maintainability
- Documentation
- **Overall Readiness Score**

### 🎨 Premium UX
- Dark theme with glassmorphism effects
- Real-time pipeline visualization
- Live agent status updates
- Smooth animations and transitions
- Mobile-responsive design
- Professional SaaS polish

### 🔥 Real-time Pipeline
- Watch agents work in real-time
- Live logs and progress tracking
- Visual execution flow
- Agent-by-agent status updates

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **Framer Motion** - Smooth animations

### Backend
- **Next.js API Routes** - Serverless functions
- **Firebase Firestore** - Real-time NoSQL database
- **Firebase Auth** - Authentication (Email + Google)
- **Firebase Storage** - File storage

### AI & ML (Multi-Agent Inference Engine)
- **OpenRouter APIs (Primary)**:
  - `inclusionai/ling-3.0-flash:free` — High-speed flagship code synthesis
  - `nvidia/nemotron-3-ultra-550b-a55b:free` — Deep-reasoning systems engineer
- **Hugging Face Chat Router v1 (Fallback)**:
  - `meta-llama/Llama-3.3-70B-Instruct` — Quality audit & core architecture
  - `meta-llama/Llama-3.1-8B-Instruct` — Unit testing & code evaluations
  - `deepseek-ai/DeepSeek-Coder-V2-Instruct` — Sandbox validation
  - `codellama/CodeLlama-70b-Instruct-hf` — DevOps & infrastructure scripts
  - `bigcode/starcoder2-15b` — Documentation & README files

## 💻 Installation

### Prerequisites
- Node.js 18+
- Firebase account and project
- MongoDB Atlas cluster (optional, for persistent project logs)
- Hugging Face API token / OpenRouter API Key

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Anik-da/CodexForge.git
cd CodexForge
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env.local` file:
```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# AI Configuration (Env Fallbacks)
NEXT_PUBLIC_OPENROUTER_API_KEY=your_openrouter_api_key
NEXT_PUBLIC_HUGGINGFACE_TOKEN=your_huggingface_token

# MongoDB Configuration (optional)
MONGODB_URI=your_mongodb_atlas_connection_string
```

4. **Set up Firebase**
- Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
- Enable **Authentication** (Email/Password and Google)
- Create a **Firestore Database**
- Copy your config credentials to `.env.local`

5. **Configure Firestore Security Rules**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{projectId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

6. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Usage

1. **Sign Up / Sign In**
   - Create an account or sign in with Google

2. **Create a Project**
   - Click "Create New Project"
   - Enter a description in English or Indic languages (Hindi, Bengali, Tamil, Telugu, Marathi)
   - Optionally upload a wireframe screenshot for multimodal vision parsing
   - Click "Start Building"

3. **Watch the Magic**
   - See 10 AI agents collaborate in real-time
   - Monitor progress through the visual pipeline and terminal console

4. **Review Results**
   - Run the generated sandboxed application preview
   - Inspect agent output files and quality evaluation metrics

## 🏗️ Project Structure

```
/
├── app/                  # Next.js App Router Pages & API Routes
│   ├── api/
│   │   └── projects/     # MongoDB log & sync routes
│   ├── auth/             # Authentication interface
│   ├── dashboard/        # Main workspaces dashboard
│   ├── project/          # Active multi-agent pipeline view
│   ├── layout.js
│   └── page.js           # Interactive landing page
├── components/           # UI Components
│   ├── ui/               # shadcn base styles
│   └── enterprise/       # settings, headers, palletes, sync modals
├── lib/                  # Services & Utilities
│   ├── firebase/         # Firebase Client SDK initializer
│   └── services/         # Orchestrator, AI, MongoDB, and Eval service layers
├── public/               # Static assets & icons
├── tailwind.config.js    # Design tokens and styles
└── package.json
```

## 🧑‍💻 Development

### Adding a New Agent

1. Add agent definition to `/lib/agents/orchestrator.js`:
```javascript
{ 
  id: 'new-agent', 
  name: 'New Agent', 
  role: 'Description', 
  icon: '🤖', 
  color: 'from-blue-500 to-cyan-500' 
}
```

2. Add agent prompt in `executeAgent()` function

### Customizing Evaluation

Edit `/lib/evaluation.js` to adjust scoring criteria and weights.

## 🚀 Deployment

### Firebase Hosting

1. **Build the app**
```bash
yarn build
```

2. **Deploy to Firebase**
```bash
firebase deploy
```

### Vercel

1. **Connect your GitHub repo**
2. **Configure environment variables**
3. **Deploy**

## 🎯 Hackathon Themes

CodexForge directly addresses three key themes:

1. **🤖 Agentic Coding**
   - 10 specialized AI agents collaborate autonomously
   - Each agent has a specific role and expertise
   - Agents build on each other's outputs

2. **🎨 UX for Agentic Applications**
   - Premium dark UI with glassmorphism
   - Real-time pipeline visualization
   - Live agent status and logs
   - Smooth animations and transitions

3. **📊 Building Evals**
   - Comprehensive evaluation system
   - 6 key metrics scored automatically
   - Actionable recommendations
   - Overall readiness assessment

## 📚 Documentation

- [API Reference](./docs/API.md)
- [Agent System](./docs/AGENTS.md)
- [Evaluation System](./docs/EVALUATION.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 👥 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## 📝 License

MIT License - see [LICENSE](./LICENSE) for details.

## 🚀 Roadmap

- [ ] Add more specialized agents (Mobile, DevRel, etc.)
- [ ] Support for multiple AI models (OpenAI, Anthropic)
- [ ] Code export and GitHub integration
- [ ] Team collaboration features
- [ ] Advanced deployment options
- [ ] Code execution sandbox
- [ ] Visual architecture diagrams

## ❤️ Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- AI powered by [Hugging Face](https://huggingface.co/)
- Database by [Firebase](https://firebase.google.com/)

## 💬 Contact

- GitHub: [@Anik-da](https://github.com/Anik-da)
- Repository: [CodexForge](https://github.com/Anik-da/CodexForge)

---

Built with ❤️ for the ChatGPT Codex Hackathon 2025
