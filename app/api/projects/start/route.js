import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { AGENTS, executeAgent } from '@/lib/agents/orchestrator';
import { evaluateProject } from '@/lib/evaluation';

// Initialize Firebase Admin
let adminApp;
try {
  if (!getApps().length) {
    // For development, we'll use the client SDK directly
    // In production, you'd use service account credentials
  }
} catch (error) {
  console.log('Firebase admin init:', error.message);
}

export async function POST(request) {
  try {
    const { projectId, prompt } = await request.json();

    if (!projectId || !prompt) {
      return NextResponse.json(
        { error: 'Missing projectId or prompt' },
        { status: 400 }
      );
    }

    // Start the agent pipeline in the background
    // We'll use a simple approach here - in production you'd use a queue
    startAgentPipeline(projectId, prompt);

    return NextResponse.json({
      success: true,
      message: 'Project pipeline started',
      projectId
    });
  } catch (error) {
    console.error('Error starting project:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

async function startAgentPipeline(projectId, prompt) {
  // This runs asynchronously
  try {
    // We'll update Firestore directly using the client SDK approach
    // In production, you'd use admin SDK with service account
    
    const updateProject = async (data) => {
      try {
        await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/projects/update`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, ...data })
        });
      } catch (error) {
        console.error('Update error:', error);
      }
    };

    const addLog = async (agent, message) => {
      await updateProject({
        log: {
          timestamp: new Date().toISOString(),
          agent,
          message
        }
      });
    };

    await updateProject({ status: 'running' });
    await addLog('System', 'Starting multi-agent pipeline...');

    const agentResults = {};
    const context = {};

    for (const agent of AGENTS) {
      await updateProject({ currentAgent: agent.name });
      await addLog(agent.name, `Starting ${agent.role}...`);

      const result = await executeAgent(agent.id, prompt, context);
      agentResults[agent.id] = result;
      context[agent.id] = result.result;

      await updateProject({
        [`agentResults.${agent.id}`]: result
      });

      await addLog(agent.name, `Completed ${agent.role}`);

      // Small delay between agents
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Evaluate the project
    await addLog('System', 'Evaluating project quality...');
    const evaluation = evaluateProject(agentResults);

    await updateProject({
      status: 'completed',
      currentAgent: null,
      evaluation,
      completedAt: new Date().toISOString()
    });

    await addLog('System', `Pipeline completed! Overall score: ${evaluation.overall}/100`);
  } catch (error) {
    console.error('Pipeline error:', error);
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/projects/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId,
        status: 'failed',
        error: error.message
      })
    });
  }
}
