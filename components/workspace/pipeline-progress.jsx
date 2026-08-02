'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, RefreshCw } from 'lucide-react';

export function PipelineProgress({ project, completedAgents, totalAgents = 10 }) {
  const agentResults = project?.agentResults || {};
  const completedCount = Object.keys(agentResults).length;
  const isFinished = project?.status === 'completed' || completedCount >= totalAgents;

  const activeIndex = project?.currentAgentIndex !== undefined ? project.currentAgentIndex : completedCount;
  const currentProgressCount = isFinished ? totalAgents : Math.max(completedCount, activeIndex);
  
  const completed = completedAgents !== undefined ? completedAgents : currentProgressCount;
  const calculatedProgress = isFinished 
    ? 100 
    : Math.min(99, Math.max(5, Math.round(((completed + 0.5) / totalAgents) * 100)));

  const statusText = isFinished
    ? 'All 10 Agents Executed (100% Verified)'
    : (project?.currentAgent ? `Executing: ${project.currentAgent}...` : 'Running Pipeline...');

  return (
    <Card className="bg-white/5 backdrop-blur-sm border-white/10">
      <CardHeader className="py-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white text-sm font-bold flex items-center gap-2">
            {isFinished ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />
            )}
            Pipeline Execution Progress
          </CardTitle>
          <div className="flex items-center gap-3">
            <span className="text-xs text-blue-400 font-mono font-semibold">{statusText}</span>
            <span className="text-xs font-mono font-bold text-white">
              {completed} / {totalAgents} agents ({calculatedProgress}%)
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Progress value={calculatedProgress} className="h-2 bg-white/10" />
      </CardContent>
    </Card>
  );
}
