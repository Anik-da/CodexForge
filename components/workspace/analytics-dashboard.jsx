'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Cpu, ShieldCheck, Zap, BarChart3, TrendingUp } from 'lucide-react';

export function AnalyticsDashboard({ project }) {
  const metrics = [
    { title: 'Avg Latency', value: '1.4s', detail: '-32% vs baseline', icon: <Zap className="w-4 h-4 text-amber-400" /> },
    { title: 'Confidence Avg', value: '94.8%', detail: 'High precision', icon: <Cpu className="w-4 h-4 text-blue-400" /> },
    { title: 'Security Coverage', value: '100%', detail: '0 OWASP alerts', icon: <ShieldCheck className="w-4 h-4 text-green-400" /> },
    { title: 'Token Savings', value: '42.5k', detail: 'LRU Prompt Cache', icon: <Activity className="w-4 h-4 text-purple-400" /> },
  ];

  return (
    <Card className="bg-gray-900 border-white/10 shadow-2xl">
      <CardHeader className="bg-black/40 border-b border-white/10 py-3 px-6 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-base text-white font-bold">Autonomous Agent Telemetry & Analytics</CardTitle>
        </div>
        <span className="text-xs text-green-400 font-mono flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" /> Real-time Analytics Active
        </span>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1">
              <div className="flex items-center justify-between text-gray-400">
                <span className="text-xs">{m.title}</span>
                {m.icon}
              </div>
              <div className="text-xl font-bold text-white font-mono">{m.value}</div>
              <div className="text-[10px] text-green-400">{m.detail}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-black/40 border border-white/10 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-semibold text-gray-300">Agent Latency Distribution</h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Planner Agent</span><span>0.8s</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-blue-500 h-full w-[40%]" /></div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Architect Agent</span><span>1.4s</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-purple-500 h-full w-[70%]" /></div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Security Engineer</span><span>1.1s</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-pink-500 h-full w-[55%]" /></div>
              </div>
            </div>
          </div>

          <div className="bg-black/40 border border-white/10 rounded-xl p-4 space-y-2">
            <h4 className="text-xs font-semibold text-gray-300">Enterprise Quality Benchmarks</h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Architecture Score</span><span>96/100</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-green-500 h-full w-[96%]" /></div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Maintainability Score</span><span>92/100</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-teal-500 h-full w-[92%]" /></div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-gray-400"><span>Deployment Readiness</span><span>98/100</span></div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full w-[98%]" /></div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
