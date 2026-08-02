'use client';

import { useState } from 'react';
import { X, Bell, ShieldCheck, CheckCircle2, Cpu, Activity, Clock } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export function NotificationsDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  const mockNotifications = [
    { id: 1, title: 'System Security Audit Completed', desc: '0 high-risk OWASP vulnerabilities detected in deployment.', time: '2m ago', icon: <ShieldCheck className="w-4 h-4 text-green-400" /> },
    { id: 2, title: 'Hugging Face Inference Cached', desc: 'In-memory prompt response served with < 1.5s latency.', time: '15m ago', icon: <Cpu className="w-4 h-4 text-blue-400" /> },
    { id: 3, title: 'Project Blueprint Launched', desc: 'Healthcare SaaS Engine deployed with 96/100 readiness score.', time: '1h ago', icon: <CheckCircle2 className="w-4 h-4 text-purple-400" /> }
  ];

  const mockAuditLogs = [
    { id: 101, action: 'DEPLOY_BUILD', actor: 'Autonomous DevOps Agent', timestamp: new Date().toISOString(), status: 'SUCCESS' },
    { id: 102, action: 'SECURITY_AUDIT', actor: 'Autonomous Security Agent', timestamp: new Date(Date.now() - 300000).toISOString(), status: 'PASSED' },
    { id: 103, action: 'EVALUATION_SCORE', actor: 'Evaluation Service Engine', timestamp: new Date(Date.now() - 600000).toISOString(), status: '94/100' }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enterprise Notifications and Audit Log Drawer"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
    >
      <div className="bg-gray-900 border-l border-white/10 w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Enterprise Activity & Audit Logs</h3>
          </div>
          <button onClick={onClose} aria-label="Close Notifications Drawer" className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <Tabs defaultValue="notifications" className="w-full">
            <TabsList className="grid grid-cols-2 bg-white/5 border border-white/10 mb-4">
              <TabsTrigger value="notifications" className="text-xs">Notifications</TabsTrigger>
              <TabsTrigger value="audit" className="text-xs">Audit Trail</TabsTrigger>
            </TabsList>

            <TabsContent value="notifications" className="space-y-3">
              {mockNotifications.map(item => (
                <div key={item.id} className="bg-white/5 border border-white/10 rounded-lg p-3 hover:border-white/20 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">{item.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-white">{item.title}</h4>
                        <span className="text-[10px] text-gray-500">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="audit" className="space-y-2">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mb-2">Immutable Governance Logs</div>
              {mockAuditLogs.map(log => (
                <div key={log.id} className="bg-black/50 border border-white/10 rounded p-2.5 font-mono text-[11px] space-y-1">
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="text-blue-400 font-bold">{log.action}</span>
                    <Badge variant="outline" className="text-[9px] px-1 border-green-500/40 text-green-400">{log.status}</Badge>
                  </div>
                  <div className="text-[10px] text-gray-500 flex items-center justify-between">
                    <span>By: {log.actor}</span>
                    <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
