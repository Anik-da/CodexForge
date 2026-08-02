'use client';

import { useState } from 'react';
import { Trophy, Sparkles, CheckCircle2, ChevronDown, ChevronUp, Bot, Monitor, Layers, ShieldAlert, Sparkle, Image, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function HackathonPitchBanner() {
  const [showDetails, setShowDetails] = useState(false);

  const hackathonTracks = [
    {
      id: 'agentic-coding',
      number: '1',
      title: 'Agentic Coding',
      badge: 'Covered ✓',
      icon: <Bot className="w-4 h-4 text-blue-400" />,
      desc: '10 specialized autonomous engineering agents (Architect, Generator, Security Auditor, QA Test Engineer, DevOps) that write, test, and ship full-stack code.'
    },
    {
      id: 'agentic-ux',
      number: '2',
      title: 'UX for Agentic Applications',
      badge: 'Covered ✓',
      icon: <Monitor className="w-4 h-4 text-purple-400" />,
      desc: 'Multi-agent supervisor dashboards, live terminal execution logs, code diff explorer, and interactive sandboxed HTML5 app preview.'
    },
    {
      id: 'multimodal',
      number: '3',
      title: 'Multimodal Intelligence',
      badge: 'Covered ✓',
      icon: <Image className="w-4 h-4 text-amber-400" />,
      desc: 'Voice-to-App dictation, wireframe screenshot & architecture diagram vision processing, and image-to-code generation.'
    },
    {
      id: 'domain-agents',
      number: '4',
      title: 'Domain Agents',
      badge: 'Covered ✓',
      icon: <Layers className="w-4 h-4 text-teal-400" />,
      desc: 'Vertical-tailored autonomous code generation for Education (College Attendance), Healthcare (Hospital Care), FinTech, E-Commerce, and Task Management.'
    },
    {
      id: 'building-evals',
      number: '5',
      title: 'Building Evals',
      badge: 'Covered ✓',
      icon: <ShieldAlert className="w-4 h-4 text-emerald-400" />,
      desc: 'Automated 8-metric quality scoring (0-100), OWASP security vulnerability verification, test suite execution coverage, and API latency benchmarks.'
    },
    {
      id: 'indic-languages',
      number: '7',
      title: 'Vernacular / Indic Languages',
      badge: 'Covered ✓',
      icon: <Globe className="w-4 h-4 text-indigo-400" />,
      desc: 'Solve for India: Voice-to-app dictation & prompt generation in Hindi (हिन्दी), Bengali (বাংলা), Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी) & English.'
    },
    {
      id: 'vibe-coding',
      number: '9',
      title: 'Vibe Coding / Creative',
      badge: 'Covered ✓',
      icon: <Sparkle className="w-4 h-4 text-pink-400" />,
      desc: 'Instant prompt-to-live-application generation. Type any plain text prompt and get an interactive, runnable web app immediately.'
    }
  ];

  return (
    <div className="bg-gradient-to-r from-blue-950/80 via-purple-950/80 to-slate-900 border border-blue-500/30 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-2xl space-y-4">
      {/* Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shrink-0 shadow-lg shadow-yellow-500/20 text-black">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold text-white tracking-wide">Codex AI Hackathon Track Compliance</h2>
              <Badge className="bg-emerald-500/20 border-emerald-500/50 text-emerald-300 text-[10px]">
                ALL 7 HACKATHON TRACKS COVERED ✓
              </Badge>
            </div>
            <p className="text-xs text-gray-300 mt-0.5">
              Includes Multimodal Vision, Voice-to-App, Indic Languages (Hindi/Bengali/Tamil), Agentic Coding & Evals!
            </p>
          </div>
        </div>

        <Button
          onClick={() => setShowDetails(!showDetails)}
          variant="outline"
          size="sm"
          className="bg-white/5 border-white/10 hover:bg-white/10 text-xs text-gray-200 hover:text-white shrink-0 self-start sm:self-center"
        >
          {showDetails ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
          {showDetails ? 'Hide Track Matrix' : 'View All 7 Track Breakdown'}
        </Button>
      </div>

      {/* Collapsible Track Breakdown Grid */}
      {showDetails && (
        <div className="pt-2 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-in">
          {hackathonTracks.map((track) => (
            <div key={track.id} className="bg-black/50 border border-white/10 rounded-xl p-3.5 space-y-1.5 hover:border-blue-500/40 transition">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {track.icon}
                  <span className="text-xs font-bold text-white">{track.number}. {track.title}</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-semibold">
                  {track.badge}
                </span>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed">{track.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
