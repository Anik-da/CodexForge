'use client';

import { useEffect, useState, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, RefreshCw, Github, Settings, LayoutGrid, Cpu, CheckCircle, ShieldCheck, Terminal, Play, RotateCcw, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { ProjectStore } from '@/lib/services/project-store';
import { OrchestratorService } from '@/lib/services/orchestrator.service';
import { PipelineProgress } from '@/components/workspace/pipeline-progress';
import { AgentGrid } from '@/components/workspace/agent-grid';
import { LiveLogsContainer } from '@/components/workspace/live-logs-container';
import { EvaluationCard } from '@/components/workspace/evaluation-card';
import { GithubSyncModal } from '@/components/enterprise/github-sync-modal';
import { LiveAppPreview } from '@/components/workspace/live-app-preview';
import { SettingsModal } from '@/components/enterprise/settings-modal';
import { AgentNetworkGraph } from '@/components/workspace/agent-network-graph';
import { VersionAuditTimeline } from '@/components/enterprise/version-audit-timeline';
import { AnalyticsDashboard } from '@/components/workspace/analytics-dashboard';
import { ProjectCodeExplorer } from '@/components/workspace/project-code-explorer';
import { InteractiveTerminal } from '@/components/workspace/interactive-terminal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const executedPipelinesSet = new Set();

function ProjectWorkspaceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawId = searchParams.get('id');
  const projectId = rawId ? decodeURIComponent(rawId).trim().replace(/\s+/g, '_') : null;

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rebuilding, setRebuilding] = useState(false);
  const [isGithubOpen, setIsGithubOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [workspaceTab, setWorkspaceTab] = useState('preview');
  const pipelineStartedRef = useRef(false);

  // Always scroll to top when project loads/switches
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [projectId]);

  // Subscribe to project updates from ProjectStore
  useEffect(() => {
    if (!mounted) return;

    if (!projectId) {
      const existingProjects = ProjectStore.getProjects();
      if (existingProjects && existingProjects.length > 0) {
        setProject(existingProjects[0]);
        setLoading(false);
      } else {
        const newId = ProjectStore.createProject({
          prompt: 'Autonomous AI Web Application Workspace',
          status: 'initializing'
        });
        setProject(ProjectStore.getProject(newId));
        setLoading(false);
      }
      return;
    }

    pipelineStartedRef.current = false;

    const unsubscribe = ProjectStore.onProject(projectId, (projectData) => {
      if (projectData) {
        setProject(projectData);
        setLoading(false);
      }
    });

    const existing = ProjectStore.getProject(projectId);
    if (existing) {
      setProject(existing);
      setLoading(false);
    } else {
      const newProject = {
        id: projectId,
        prompt: 'Autonomous AI Engineering Application',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'initializing',
        agentResults: {},
        logs: [],
        evaluation: null
      };
      ProjectStore.updateProject(projectId, newProject);
      setProject(newProject);
      setLoading(false);
    }

    return () => unsubscribe();
  }, [mounted, projectId]);

  // Auto-start pipeline if initializing or stuck without logs (guaranteed once execution)
  useEffect(() => {
    if (!projectId || !project) return;

    if (executedPipelinesSet.has(projectId)) return;

    if (project.status === 'initializing' || (project.status === 'running' && (!project.logs || project.logs.length === 0))) {
      executedPipelinesSet.add(projectId);
      OrchestratorService.runPipeline(projectId, project.prompt || 'Generated Application');
    }
  }, [projectId, project?.status]);

  const handleRebuildProject = async () => {
    if (!projectId || rebuilding || OrchestratorService.isRunning(projectId)) return;

    try {
      setRebuilding(true);
      setWorkspaceTab('preview');
      pipelineStartedRef.current = true;
      await OrchestratorService.rebuildProject(projectId, project?.prompt);
    } catch (err) {
      console.error('Rebuild failed:', err);
    } finally {
      setRebuilding(false);
    }
  };

  const handleRefineEnsemble = async () => {
    if (!projectId || rebuilding || OrchestratorService.isRunning(projectId)) return;

    try {
      setRebuilding(true);
      setWorkspaceTab('preview');
      pipelineStartedRef.current = true;
      await OrchestratorService.refineWithEnsemble(projectId, project?.prompt);
    } catch (err) {
      console.error('Refine failed:', err);
    } finally {
      setRebuilding(false);
    }
  };

  const handleDeleteCurrentProject = () => {
    if (confirm(`Are you sure you want to delete "${project?.prompt || 'this project'}"?`)) {
      ProjectStore.deleteProject(projectId);
      router.push('/dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
          <p className="text-gray-400 text-sm font-mono">Loading Autonomous Workspace...</p>
        </div>
      </div>
    );
  }

  const pipelineBusy = rebuilding || project?.status === 'initializing' || project?.status === 'running';

  return (
    <div className="min-h-screen max-w-full overflow-x-hidden bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white font-sans">
      {/* Header Toolbar */}
      <div className="bg-black/40 border-b border-white/10 backdrop-blur-md sticky top-0 z-40 px-6 py-4 max-w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/dashboard" className="text-gray-400 hover:text-white flex items-center gap-1 text-sm transition shrink-0">
              <ArrowLeft className="w-4 h-4" /> Dashboard
            </Link>
            <h1 className="text-lg font-semibold text-white truncate max-w-md">{project?.prompt}</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              onClick={() => setWorkspaceTab('preview')}
              className="h-8 text-xs bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Live App Preview
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefineEnsemble}
              disabled={pipelineBusy}
              className="h-8 text-xs border-purple-500/40 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 transition font-semibold"
              title="Refine Output using 15+ Multi-AI Models Ensemble"
            >
              {rebuilding ? (
                <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin text-purple-400" /> Refining...</>
              ) : (
                <><Sparkles className="w-3.5 h-3.5 mr-1.5 text-purple-400" /> Multi-AI Ensemble Refine</>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRebuildProject}
              disabled={pipelineBusy}
              className="h-8 text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200 transition font-semibold"
              title="Recreate Project with AI Agents"
            >
              {rebuilding ? (
                <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin text-amber-400" /> Rebuilding...</>
              ) : (
                <><RotateCcw className="w-3.5 h-3.5 mr-1.5 text-amber-400" /> Recreate Project</>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsGithubOpen(true)} className="h-8 text-xs border-white/10 text-gray-300 hover:text-white">
              <Github className="w-3.5 h-3.5 mr-1.5" /> Push to GitHub
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDeleteCurrentProject}
              className="h-8 text-xs border-rose-500/30 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition"
              title="Delete Project"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete Project
            </Button>
            <Badge variant="outline" className={`capitalize font-mono h-8 px-3 font-bold ${project?.status === 'completed' ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10' : 'border-amber-500/40 text-amber-400 bg-amber-500/10'}`}>
              {project?.status === 'completed' ? 'Completed (100%)' : (project?.status || 'Running')}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Top Progress bar */}
        <PipelineProgress project={project} />

        {/* View Selection Tabs */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 max-w-full overflow-hidden">
          <Tabs value={workspaceTab} onValueChange={setWorkspaceTab} className="w-full max-w-full overflow-x-auto">
            <TabsList className="bg-black/40 border border-white/10 flex flex-wrap sm:flex-nowrap h-auto p-1 gap-1">
              <TabsTrigger value="agents" className="text-xs flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-purple-400" /> Multi-Agent Fleet
              </TabsTrigger>
              <TabsTrigger value="preview" className="text-xs flex items-center gap-2">
                <Play className="w-3.5 h-3.5 text-emerald-400" /> Live Interactive App Preview
              </TabsTrigger>
              <TabsTrigger value="code" className="text-xs flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-blue-400" /> Code & File Explorer
              </TabsTrigger>
              <TabsTrigger value="cli" className="text-xs flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Interactive CLI Terminal
              </TabsTrigger>
              <TabsTrigger value="telemetry" className="text-xs flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-yellow-400" /> Agent Telemetry & Analytics
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Structured 2-Column Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Content Column (Left 2/3) */}
          <div className="lg:col-span-2 space-y-6">
            {workspaceTab === 'agents' && (
              <>
                <AgentNetworkGraph project={project} />
                <AgentGrid project={project} />
                {project?.evaluation && <EvaluationCard evaluation={project.evaluation} />}
              </>
            )}

            {workspaceTab === 'preview' && (
              <>
                <LiveAppPreview project={project} />
                {project?.evaluation && <EvaluationCard evaluation={project.evaluation} />}
              </>
            )}

            {workspaceTab === 'code' && (
              <ProjectCodeExplorer project={project} />
            )}

            {workspaceTab === 'cli' && (
              <InteractiveTerminal project={project} />
            )}

            {workspaceTab === 'telemetry' && (
              <AnalyticsDashboard project={project} />
            )}
          </div>

          {/* Right Side Panel (1/3) - Live Logs & Audit Timeline */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <LiveLogsContainer logs={project?.logs || []} />
            <VersionAuditTimeline project={project} />
          </div>
        </div>
      </main>

      {/* Modals */}
      <GithubSyncModal
        isOpen={isGithubOpen}
        onClose={() => setIsGithubOpen(false)}
        project={project}
      />
    </div>
  );
}

export default function ProjectPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center text-white text-sm">
        Loading Workspace...
      </div>
    }>
      <ProjectWorkspaceContent />
    </Suspense>
  );
}
