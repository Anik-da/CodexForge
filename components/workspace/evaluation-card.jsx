'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShieldCheck, Cpu, Rocket, Code2, LayoutGrid, Eye, FileText, CheckCircle2, AlertTriangle, Info, Sparkles } from 'lucide-react';

const METRIC_CONFIGS = [
  { key: 'codeQuality', label: 'Code Quality', icon: Code2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { key: 'security', label: 'Security Score', icon: ShieldCheck, color: 'text-red-400', bg: 'bg-red-500/10' },
  { key: 'performance', label: 'Performance Score', icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { key: 'architecture', label: 'Architecture Score', icon: LayoutGrid, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  { key: 'accessibility', label: 'Accessibility Score', icon: Eye, color: 'text-teal-400', bg: 'bg-teal-500/10' },
  { key: 'maintainability', label: 'Maintainability', icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10' },
  { key: 'documentation', label: 'Documentation Score', icon: FileText, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { key: 'deploymentReadiness', label: 'Deployment Readiness', icon: Rocket, color: 'text-pink-400', bg: 'bg-pink-500/10' },
];

export function EvaluationCard({ evaluation }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedMetricKey, setSelectedMetricKey] = useState(null);

  if (!evaluation) return null;

  const scores = evaluation.scores || {};
  const overall = evaluation.overall || 88;
  const recommendations = Array.isArray(evaluation.recommendations) ? evaluation.recommendations : [];

  const filteredRecs = filterCategory === 'all'
    ? recommendations
    : recommendations.filter(r => r && (r.category === filterCategory || r.type === filterCategory));

  const getBadgeColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 text-red-400 bg-red-500/10';
      case 'medium': return 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10';
      default: return 'border-blue-500/50 text-blue-400 bg-blue-500/10';
    }
  };

  return (
    <Card className="bg-white/5 backdrop-blur-sm border-white/10 overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-white text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              Automated Evaluation & Readiness Dashboard
            </CardTitle>
            <CardDescription className="text-xs text-gray-400 mt-1">
              Real-time quality assessment across 8 production-grade engineering metrics
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-green-500/40 text-green-400 bg-green-500/10 px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
              {overall >= 90 ? 'PRODUCTION READY' : 'STAGING READY'} ({overall}/100)
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-2">
        {/* Overall Deployment Readiness Bar */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white flex items-center gap-2">
              <Rocket className="w-4 h-4 text-pink-400" />
              Overall Deployment Readiness
            </span>
            <span className="text-2xl font-extrabold text-white font-mono">{overall}<span className="text-xs text-gray-400">/100</span></span>
          </div>
          <Progress value={overall} className="h-2.5 bg-white/10" />
        </div>

        {/* 8 Production Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {METRIC_CONFIGS.map((config) => {
            const val = scores[config.key] || 85;
            const Icon = config.icon;
            const isSelected = selectedMetricKey === config.key;

            return (
              <div
                key={config.key}
                onClick={() => setSelectedMetricKey(isSelected ? null : config.key)}
                className={`cursor-pointer p-3 rounded-lg border transition-all ${config.bg} ${
                  isSelected ? 'ring-2 ring-blue-400 border-transparent' : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-4 h-4 ${config.color}`} />
                  <span className={`text-lg font-bold font-mono ${val >= 90 ? 'text-green-400' : 'text-blue-400'}`}>
                    {val}%
                  </span>
                </div>
                <div className="text-xs font-semibold text-white truncate">{config.label}</div>
                <Progress value={val} className="h-1 mt-2 bg-black/40" />
              </div>
            );
          })}
        </div>

        {/* Actionable Recommendations & Filters */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              Prioritized Action Recommendations
            </h4>
            <Tabs defaultValue="all" onValueChange={setFilterCategory} className="w-full sm:w-auto">
              <TabsList className="bg-black/40 border border-white/10 h-8">
                <TabsTrigger value="all" className="text-xs py-1">All</TabsTrigger>
                <TabsTrigger value="security" className="text-xs py-1">Security</TabsTrigger>
                <TabsTrigger value="performance" className="text-xs py-1">Performance</TabsTrigger>
                <TabsTrigger value="accessibility" className="text-xs py-1">Accessibility</TabsTrigger>
                <TabsTrigger value="deploymentReadiness" className="text-xs py-1">Deployment</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="space-y-2">
            {filteredRecs.map((rec, i) => {
              const titleText = typeof rec === 'string' ? rec : (rec?.title || rec?.message || 'Recommendation Item');
              const messageText = typeof rec === 'object' && rec?.message && rec.title ? rec.message : null;
              const priority = typeof rec === 'object' ? rec?.priority : 'low';

              return (
                <div key={i} className="p-3 bg-white/5 border border-white/10 rounded-lg flex items-start justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{titleText}</span>
                      {priority && (
                        <Badge variant="outline" className={`text-[10px] px-1.5 py-0 capitalize ${getBadgeColor(priority)}`}>
                          {priority} priority
                        </Badge>
                      )}
                    </div>
                    {messageText && <p className="text-gray-400 leading-relaxed">{messageText}</p>}
                  </div>
                </div>
              );
            })}
            {filteredRecs.length === 0 && (
              <div className="text-xs text-gray-500 py-4 text-center">No recommendations for this filter category.</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
