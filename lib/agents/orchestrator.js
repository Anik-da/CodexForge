import { AGENTS, OrchestratorService } from '../services/orchestrator.service';

export { AGENTS };

export async function executeAgent(agentId, projectPrompt, context = {}) {
  return OrchestratorService.executeAgent(agentId, projectPrompt, context);
}

export async function orchestrateAgents(projectPrompt, onProgress) {
  const results = {};
  const context = {};

  for (const agent of AGENTS) {
    onProgress?.({ agentId: agent.id, status: 'running' });
    const result = await OrchestratorService.executeAgent(agent.id, projectPrompt, context);
    results[agent.id] = result;
    context[agent.id] = result.result;
    onProgress?.({ agentId: agent.id, status: 'completed', result });
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return results;
}
