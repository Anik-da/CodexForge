'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
  ArrowRight,
  MessageSquare,
  Zap,
  Cpu
} from 'lucide-react';
import { AGENTS } from '@/lib/constants/agents';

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

export function AgentNetworkGraph({ project }) {
  const [selectedAgentId, setSelectedAgentId] = useState(null);

  const getAgentStatus = (agentId) => {
    if (project?.agentResults?.[agentId]) return 'completed';
    if (project?.currentAgent === AGENTS.find(a => a.id === agentId)?.name) return 'running';
    return 'pending';
  };

  const getAgentResult = (agentId) => project?.agentResults?.[agentId];
  const interAgentMessages = project?.interAgentMessages || [];

  return (
    <Card className="bg-white/5 backdrop-blur-sm border-white/10 overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-white text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              10-Agent Fleet & Hugging Face Model Network
            </CardTitle>
            <CardDescription className="text-xs text-gray-400 mt-1">
              Visual agent dependency network powered by 10 specialized Hugging Face AI models
            </CardDescription>
          </div>
          <Badge variant="outline" className="border-blue-500/40 text-blue-400">
            {interAgentMessages.length} Messages Exchanged
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        {/* Network Nodes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 relative py-2">
          {AGENTS.map((agent) => {
            const status = getAgentStatus(agent.id);
            const result = getAgentResult(agent.id);
            const isSelected = selectedAgentId === agent.id;
            const IconComponent = ICON_MAP[agent.icon] || Sparkles;

            return (
              <motion.div
                key={agent.id}
                whileHover={{ scale: 1.03 }}
                onClick={() => setSelectedAgentId(isSelected ? null : agent.id)}
                className={`cursor-pointer p-3 rounded-lg border transition-all ${
                  status === 'completed'
                    ? 'bg-green-500/10 border-green-500/30'
                    : status === 'running'
                    ? 'bg-blue-500/15 border-blue-500/50 ring-2 ring-blue-500/40'
                    : 'bg-white/5 border-white/10 opacity-70'
                } ${isSelected ? 'ring-2 ring-purple-500 bg-purple-500/10' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-1.5 rounded-lg bg-black/40 border border-white/10">
                    <IconComponent className={`w-4 h-4 ${agent.color || 'text-blue-400'}`} />
                  </div>
                  {status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  ) : status === 'running' ? (
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                  ) : (
                    <span className="text-[10px] text-gray-500 font-mono">WAIT</span>
                  )}
                </div>

                <div className="text-xs font-bold text-white truncate">{agent.name}</div>
                <div className="text-[10px] text-gray-400 truncate mb-1.5">{agent.role}</div>

                {/* Hugging Face AI Model Badge */}
                <div className="inline-flex items-center gap-1 text-[9px] bg-black/60 border border-white/10 text-amber-300 font-mono px-1.5 py-0.5 rounded truncate max-w-full">
                  <Cpu className="w-2.5 h-2.5 shrink-0 text-amber-400" />
                  <span className="truncate">{agent.model}</span>
                </div>

                {result?.confidence && (
                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className="text-gray-400">Confidence</span>
                    <span className="text-green-400 font-bold">{result.confidence}%</span>
                  </div>
                )}

                {agent.dependencies.length > 0 && (
                  <div className="mt-1.5 text-[9px] text-gray-500 flex items-center gap-1">
                    <ArrowRight className="w-2.5 h-2.5" />
                    <span>Dep: {agent.dependencies.join(', ')}</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Inter-Agent Messages Feed */}
        {interAgentMessages.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="text-xs font-semibold text-gray-300 mb-2 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
              Live Inter-Agent Message Channel (Hugging Face Telemetry)
            </div>
            <div className="space-y-1.5 max-h-32 overflow-y-auto pr-2">
              {interAgentMessages.map((msg, idx) => (
                <div key={idx} className="text-[11px] bg-white/5 rounded px-2.5 py-1.5 flex items-center justify-between text-gray-300">
                  <div className="flex items-center gap-2 truncate">
                    <span className="font-semibold text-blue-400">{msg.fromName}:</span>
                    <span className="truncate">{msg.message}</span>
                  </div>
                  <span className="text-[9px] text-gray-500 shrink-0 ml-2 font-mono">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
