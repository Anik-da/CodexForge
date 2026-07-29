import { callHuggingFaceAPI } from '../huggingface';

export const AGENTS = [
  { id: 'planner', name: 'Planner Agent', role: 'Planning', icon: '📋', color: 'from-blue-500 to-cyan-500' },
  { id: 'architect', name: 'Architect Agent', role: 'Architecture', icon: '🏗️', color: 'from-purple-500 to-pink-500' },
  { id: 'frontend', name: 'Frontend Engineer', role: 'UI Development', icon: '🎨', color: 'from-green-500 to-teal-500' },
  { id: 'backend', name: 'Backend Engineer', role: 'API Development', icon: '⚙️', color: 'from-orange-500 to-red-500' },
  { id: 'database', name: 'Database Engineer', role: 'Data Architecture', icon: '🗄️', color: 'from-indigo-500 to-blue-500' },
  { id: 'qa', name: 'QA Engineer', role: 'Testing & Quality', icon: '✅', color: 'from-yellow-500 to-orange-500' },
  { id: 'security', name: 'Security Engineer', role: 'Security Audit', icon: '🔒', color: 'from-red-500 to-pink-500' },
  { id: 'devops', name: 'DevOps Engineer', role: 'Deployment', icon: '🚀', color: 'from-cyan-500 to-blue-500' },
  { id: 'docs', name: 'Documentation Engineer', role: 'Documentation', icon: '📚', color: 'from-teal-500 to-green-500' },
  { id: 'reviewer', name: 'Reviewer Agent', role: 'Code Review', icon: '👀', color: 'from-pink-500 to-purple-500' }
];

export async function executeAgent(agentId, projectPrompt, context = {}) {
  const agent = AGENTS.find(a => a.id === agentId);
  if (!agent) throw new Error(`Agent ${agentId} not found`);

  const prompts = {
    planner: `You are a senior project planner. Create a detailed project plan for: "${projectPrompt}".

Provide:
1. Project overview and goals
2. Key features (5-7 main features)
3. Technical requirements
4. Milestones and timeline
5. Success criteria

Be specific and actionable. Format as structured text.`,

    architect: `You are a senior software architect. Design the system architecture for: "${projectPrompt}".

Based on the plan:
${context.plan || ''}

Provide:
1. System architecture diagram (text description)
2. Technology stack recommendations
3. Component breakdown
4. Data flow
5. API design
6. Scalability considerations

Be technical and specific.`,

    frontend: `You are a senior frontend engineer. Design the UI/UX for: "${projectPrompt}".

Based on architecture:
${context.architecture || ''}

Provide:
1. UI component structure
2. Page layouts and navigation
3. State management approach
4. Key user flows
5. Accessibility considerations
6. Sample component code (React/Next.js)

Be detailed and practical.`,

    backend: `You are a senior backend engineer. Design the backend for: "${projectPrompt}".

Based on architecture:
${context.architecture || ''}

Provide:
1. API endpoints list
2. Data models and schemas
3. Business logic
4. Authentication & authorization
5. Error handling
6. Sample API code

Be comprehensive and production-ready.`,

    database: `You are a senior database engineer. Design the database for: "${projectPrompt}".

Based on architecture:
${context.architecture || ''}

Provide:
1. Database schema design
2. Tables/collections structure
3. Relationships and indexes
4. Data validation rules
5. Query optimization strategies
6. Sample schema code

Be detailed and optimized.`,

    qa: `You are a senior QA engineer. Create a testing strategy for: "${projectPrompt}".

Provide:
1. Testing approach (unit, integration, e2e)
2. Test cases for key features
3. Performance testing plan
4. Security testing considerations
5. Acceptance criteria
6. Sample test code

Be thorough and comprehensive.`,

    security: `You are a senior security engineer. Perform a security audit for: "${projectPrompt}".

Provide:
1. Security vulnerabilities assessment
2. Authentication & authorization review
3. Data protection recommendations
4. API security best practices
5. Compliance considerations
6. Security checklist

Be critical and thorough.`,

    devops: `You are a senior DevOps engineer. Create a deployment strategy for: "${projectPrompt}".

Provide:
1. Deployment architecture
2. CI/CD pipeline design
3. Infrastructure requirements
4. Monitoring and logging setup
5. Scaling strategy
6. Sample deployment configs

Be practical and production-ready.`,

    docs: `You are a technical documentation engineer. Create documentation for: "${projectPrompt}".

Provide:
1. README overview
2. Setup and installation guide
3. API documentation
4. User guide
5. Contribution guidelines
6. Troubleshooting section

Be clear and comprehensive.`,

    reviewer: `You are a senior code reviewer. Review the project for: "${projectPrompt}".

Based on all previous work:
${JSON.stringify(context, null, 2)}

Provide:
1. Overall code quality assessment
2. Architecture review
3. Best practices compliance
4. Areas for improvement
5. Security concerns
6. Performance optimization opportunities
7. Final recommendations

Be constructive and thorough.`
  };

  const prompt = prompts[agentId] || `You are ${agent.name}. Work on: ${projectPrompt}`;
  
  try {
    const result = await callHuggingFaceAPI(prompt);
    return {
      agentId,
      agentName: agent.name,
      result,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error(`Error executing agent ${agentId}:`, error);
    return {
      agentId,
      agentName: agent.name,
      result: `Error: ${error.message}`,
      error: true,
      timestamp: new Date().toISOString()
    };
  }
}

export async function orchestrateAgents(projectPrompt, onProgress) {
  const results = {};
  const context = {};

  for (const agent of AGENTS) {
    onProgress?.({ agentId: agent.id, status: 'running' });
    
    const result = await executeAgent(agent.id, projectPrompt, context);
    results[agent.id] = result;
    context[agent.id] = result.result;

    onProgress?.({ agentId: agent.id, status: 'completed', result });
    
    // Small delay between agents
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return results;
}
