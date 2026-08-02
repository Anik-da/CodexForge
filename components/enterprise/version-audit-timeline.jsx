'use client';

import { WorkspaceService } from '@/lib/services/workspace.service';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, ShieldCheck, Tag, Clock } from 'lucide-react';

export function VersionAuditTimeline({ project }) {
  const versions = WorkspaceService.getVersionHistory();
  const auditLogs = WorkspaceService.getAuditLogs();

  return (
    <Card className="bg-white/5 backdrop-blur-sm border-white/10">
      <CardHeader className="pb-3">
        <CardTitle className="text-white text-lg flex items-center gap-2">
          <History className="w-5 h-5 text-purple-400" />
          Version History & Compliance Audit Log
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 pt-2">
        {/* Version Releases */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-blue-400" />
            Project Tagged Releases
          </h4>
          <div className="space-y-2">
            {versions.map((ver, idx) => (
              <div key={idx} className="p-3 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={`text-xs ${ver.current ? 'border-green-500/50 text-green-400 bg-green-500/10' : 'border-white/20 text-gray-300'}`}>
                    {ver.version}
                  </Badge>
                  <div>
                    <div className="font-semibold text-white">{ver.title}</div>
                    <div className="text-[10px] text-gray-400">By {ver.author}</div>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">{ver.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log Events */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
            Security & Execution Audit Log
          </h4>
          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-2.5 bg-black/40 border border-white/5 rounded-lg flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-blue-400 font-bold">[{log.action}]</span>
                  <span className="text-gray-300 truncate">{log.target}</span>
                </div>
                <span className="text-[10px] text-gray-500 shrink-0 ml-2">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
