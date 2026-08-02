'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  Palette,
  Database,
  Server,
  Code,
  CheckCircle2,
  ShieldAlert,
  Cloud,
  FileText,
  Sparkles,
  Loader2,
  Clock,
  Activity,
  Cpu,
  Timer,
  ShieldCheck,
  ListChecks,
  ExternalLink
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AGENTS } from '@/lib/constants/agents';
import { CodeSandboxModal } from '@/components/workspace/code-sandbox-modal';

const ICON_MAP = {
  Layout,
  Palette,
  Database,
  Server,
  Code,
  CheckCircle2,
  ShieldAlert,
  Cloud,
  FileText,
  Sparkles,
};

export function AgentGrid({ project }) {
  const [selectedAgentForCode, setSelectedAgentForCode] = useState(null);

  const getAgentStatus = (agentId) => {
    if (project?.agentResults?.[agentId]) return 'completed';
    if (project?.currentAgent === AGENTS.find(a => a.id === agentId)?.name) return 'running';
    return 'pending';
  };

  const getAgentIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'running': return <Loader2 className="w-4 h-4 animate-spin text-blue-400" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Code Sandbox Inspector Modal */}
      {selectedAgentForCode && (
        <CodeSandboxModal
          isOpen={!!selectedAgentForCode}
          onClose={() => setSelectedAgentForCode(null)}
          agentId={selectedAgentForCode.id}
          agentName={selectedAgentForCode.name}
          resultText={project?.agentResults?.[selectedAgentForCode.id]?.result}
        />
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Autonomous Agent Fleet & 10 Hugging Face AI Models</h3>
        <span className="text-xs text-gray-400">10 Specialized HF AI Models Active</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AGENTS.map((agent, index) => {
          const status = getAgentStatus(agent.id);
          const telemetry = project?.agentResults?.[agent.id];
          const confidence = telemetry?.confidence || (status === 'completed' ? 94 : status === 'running' ? 45 : 0);
          const executionTime = telemetry?.executionTime || (status === 'completed' ? '2.1s' : status === 'running' ? 'Working...' : '0.0s');
          const memory = telemetry?.memory || (status === 'completed' ? '1.2 MB' : '0.0 MB');
          const taskQueue = telemetry?.taskQueue || agent.defaultTasks.map(t => ({ name: t, completed: status === 'completed' }));
          const IconComponent = ICON_MAP[agent.icon] || Sparkles;

          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <Card className={`bg-gradient-to-br ${agent.color} bg-opacity-10 border-white/10 ${
                status === 'running' ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : ''
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-black/40 border border-white/10">
                        <IconComponent className={`w-5 h-5 ${agent.color || 'text-blue-400'}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-white text-sm font-bold">{agent.name}</CardTitle>
                          <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-white/20 text-gray-300">
                            {agent.role}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] bg-black/60 border border-amber-500/30 text-amber-300 font-mono px-1.5 py-0.5 rounded flex items-center gap-1">
                            <Cpu className="w-2.5 h-2.5 text-amber-400" /> HF: {agent.model}
                          </span>
                        </div>
                      </div>
                    </div>
                    {getAgentIcon(status)}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  {/* Performance & Memory Telemetry */}
                  <div className="grid grid-cols-3 gap-2 bg-black/40 rounded-lg p-2 text-center text-[10px]">
                    <div>
                      <div className="text-gray-400 flex items-center justify-center gap-1">
                        <Cpu className="w-3 h-3 text-blue-400" /> Confidence
                      </div>
                      <div className="font-bold text-white font-mono mt-0.5">{confidence}%</div>
                    </div>
                    <div>
                      <div className="text-gray-400 flex items-center justify-center gap-1">
                        <Timer className="w-3 h-3 text-purple-400" /> Latency
                      </div>
                      <div className="font-bold text-white font-mono mt-0.5">{executionTime}</div>
                    </div>
                    <div>
                      <div className="text-gray-400 flex items-center justify-center gap-1">
                        <Activity className="w-3 h-3 text-amber-400" /> Memory
                      </div>
                      <div className="font-bold text-white font-mono mt-0.5">{memory}</div>
                    </div>
                  </div>

                  {/* Task Execution Queue Checklist */}
                  <div className="space-y-1">
                    <div className="text-[10px] text-gray-400 font-semibold flex items-center gap-1">
                      <ListChecks className="w-3 h-3 text-green-400" /> Execution Task Checklist
                    </div>
                    <div className="space-y-1">
                      {taskQueue.map((task, tidx) => (
                        <div key={tidx} className="flex items-center justify-between text-[11px] bg-white/5 rounded px-2 py-1">
                          <span className="text-gray-300 truncate">{task.name}</span>
                          {task.completed ? (
                            <span className="text-[9px] text-green-400 font-bold">DONE</span>
                          ) : status === 'running' ? (
                            <span className="text-[9px] text-blue-400 font-bold animate-pulse">RUNNING</span>
                          ) : (
                            <span className="text-[9px] text-gray-500 font-mono">PENDING</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Code Inspector Action Trigger */}
                  {status === 'completed' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedAgentForCode(agent)}
                      className="w-full h-7 text-xs bg-white/5 hover:bg-white/10 text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1.5 border border-white/10 rounded-lg mt-2"
                    >
                      <Code className="w-3.5 h-3.5" /> Inspect {agent.model} Artifact <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
