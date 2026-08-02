export const WORKSPACES = [
  { id: 'personal', name: 'Personal Workspace', badge: 'Free Tier', icon: '👤' },
  { id: 'enterprise', name: 'Enterprise Production', badge: 'Enterprise Plan', icon: '🏢' },
  { id: 'ai-labs', name: 'AI Engineering Labs', badge: 'Pro Plan', icon: '🧪' },
  { id: 'staging', name: 'Staging Environment', badge: 'Dev Tier', icon: '⚡' },
];

export const TEMPLATES = [
  {
    id: 'saas-suite',
    title: 'Full-Stack Next.js 15 SaaS Suite',
    description: 'Complete multi-tenant SaaS platform with Next.js 15, Stripe billing, Tailwind glassmorphism, and auth guards.',
    category: 'Full Stack',
    icon: '🚀',
    prompt: 'Build a production-grade multi-tenant Next.js 15 SaaS platform with Stripe integration, user dashboard, authentication, and subscriptions.'
  },
  {
    id: 'hipaa-health',
    title: 'HIPAA-Compliant Healthcare Portal',
    description: 'Telehealth portal featuring encrypted patient records, real-time vital metrics, and secure audit logging.',
    category: 'Healthcare',
    icon: '🏥',
    prompt: 'Build a HIPAA-compliant telehealth web application with patient record encryption, vital signs telemetry dashboard, and role-based access.'
  },
  {
    id: 'fintech-microservice',
    title: 'FinTech Payment Microservices API',
    description: 'High-throughput payment gateway service with fraud detection, ledger balancing, and Webhook integrations.',
    category: 'FinTech',
    icon: '💳',
    prompt: 'Design and build a high-throughput FinTech microservices payment gateway with transaction ledger, fraud detection checks, and Webhooks.'
  },
  {
    id: 'ecommerce-engine',
    title: 'E-Commerce Platform & Analytics',
    description: 'Storefront with instant AI product recommendations, inventory sync, and real-time sales telemetry.',
    category: 'E-Commerce',
    icon: '🛍️',
    prompt: 'Build a modern e-commerce storefront with real-time inventory management, cart state, AI product recommendations, and sales analytics.'
  }
];

export class WorkspaceService {
  static getNotifications() {
    return [
      {
        id: '1',
        title: 'Multi-Agent Pipeline Complete',
        message: 'Project "Next.js SaaS Suite" executed with 94% evaluation score.',
        time: '5m ago',
        read: false,
        type: 'success'
      },
      {
        id: '2',
        title: 'Security Audit Warning Resolved',
        message: 'Security Engineer auto-patched API rate-limiting rules.',
        time: '20m ago',
        read: false,
        type: 'security'
      },
      {
        id: '3',
        title: 'Deployment Ready',
        message: 'Docker container configuration validated for production deployment.',
        time: '1h ago',
        read: true,
        type: 'system'
      }
    ];
  }

  static getAuditLogs() {
    return [
      { id: 'a1', action: 'PROJECT_CREATED', actor: 'Anik Das (Owner)', target: 'Next.js 15 SaaS Suite', timestamp: '2026-07-29T14:30:00Z', status: 'SUCCESS' },
      { id: 'a2', action: 'SECURITY_AUDIT_PASSED', actor: 'Security Agent', target: 'API Route Guards', timestamp: '2026-07-29T14:32:00Z', status: 'SUCCESS' },
      { id: 'a3', action: 'EVALUATION_SCORED', actor: 'Evaluation Service', target: 'Quality Score: 94/100', timestamp: '2026-07-29T14:35:00Z', status: 'SUCCESS' },
      { id: 'a4', action: 'VERSION_TAGGED', actor: 'DevOps Agent', target: 'v1.0.0-release', timestamp: '2026-07-29T14:38:00Z', status: 'SUCCESS' }
    ];
  }

  static getVersionHistory() {
    return [
      { version: 'v1.2.0', title: 'Enterprise Evaluation & Telemetry Upgrade', date: 'Just now', author: 'AI Fleet', current: true },
      { version: 'v1.1.0', title: 'Orchestrator Service & Retry Client', date: '30m ago', author: 'Architect Agent' },
      { version: 'v1.0.0', title: 'Initial Multi-Agent Blueprint Creation', date: '1h ago', author: 'Planner Agent' }
    ];
  }
}
