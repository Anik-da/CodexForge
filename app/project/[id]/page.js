'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/client';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Play, CheckCircle2, Clock, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { AGENTS } from '@/lib/agents/orchestrator';

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const logsEndRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        router.push('/auth');
      }
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!params?.id) return;

    const unsubscribe = onSnapshot(
      doc(db, 'projects', params.id),
      (doc) => {
        if (doc.exists()) {
          setProject({ id: doc.id, ...doc.data() });
          setLoading(false);
        } else {
          router.push('/dashboard');
        }
      },
      (error) => {
        console.error('Error fetching project:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [params?.id, router]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [project?.logs]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  const getAgentStatus = (agentId) => {
    if (project?.agentResults?.[agentId]) return 'completed';
    if (project?.currentAgent === agentId) return 'running';
    return 'pending';
  };

  const getAgentIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'running': return <Loader2 className="w-4 h-4 animate-spin text-blue-400" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const completedAgents = Object.keys(project?.agentResults || {}).length;
  const totalAgents = AGENTS.length;
  const progress = (completedAgents / totalAgents) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-xl font-semibold text-white truncate max-w-md">{project?.prompt}</h1>
          </div>
          <Badge variant="outline" className="border-white/20 text-white capitalize">
            {project?.status}
          </Badge>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline visualization */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress */}
          <Card className="bg-white/5 backdrop-blur-sm border-white/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Pipeline Progress</CardTitle>
                <span className="text-sm text-gray-400">
                  {completedAgents} / {totalAgents} agents
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Agents grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AGENTS.map((agent, index) => {
              const status = getAgentStatus(agent.id);
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`bg-gradient-to-br ${agent.color} bg-opacity-10 border-white/10 ${
                    status === 'running' ? 'ring-2 ring-blue-500' : ''
                  }`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`text-3xl`}>{agent.icon}</div>
                          <div>
                            <CardTitle className="text-white text-sm">{agent.name}</CardTitle>
                            <CardDescription className="text-xs">{agent.role}</CardDescription>
                          </div>
                        </div>
                        {getAgentIcon(status)}
                      </div>
                    </CardHeader>
                    {status === 'completed' && project?.agentResults?.[agent.id] && (
                      <CardContent className="pt-0">
                        <ScrollArea className="h-24">
                          <p className="text-xs text-gray-400 line-clamp-4">
                            {typeof project.agentResults[agent.id].result === 'string'
                              ? project.agentResults[agent.id].result.substring(0, 200)
                              : 'Completed'}
                          </p>
                        </ScrollArea>
                      </CardContent>
                    )}
                    {status === 'running' && (
                      <CardContent className="pt-0">
                        <div className="flex items-center gap-2 text-sm text-blue-400">
                          <Activity className="w-4 h-4 animate-pulse" />
                          <span>Working...</span>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Evaluation */}
          {project?.evaluation && (
            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Evaluation Results</CardTitle>
                <CardDescription>Automated quality assessment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(project.evaluation.scores).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">{value}</div>
                      <div className="text-xs text-gray-400 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-white">Overall Score</span>
                    <span className="text-2xl font-bold text-white">{project.evaluation.overall}</span>
                  </div>
                  <Progress value={project.evaluation.overall} className="h-2" />
                </div>
                {project.evaluation.recommendations?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Recommendations</h4>
                    <ul className="space-y-1">
                      {project.evaluation.recommendations.map((rec, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-1">•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - Logs and Details */}
        <div className="space-y-6">
          <Card className="bg-white/5 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-lg">Live Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] pr-4">
                <div className="space-y-2 font-mono text-xs">
                  {project?.logs?.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-gray-400"
                    >
                      <span className="text-blue-400">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                      <span className="text-gray-500">{log.agent}:</span>{' '}
                      {log.message}
                    </motion.div>
                  ))}
                  {(!project?.logs || project?.logs.length === 0) && (
                    <div className="text-gray-500">Waiting for logs...</div>
                  )}
                  <div ref={logsEndRef} />
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
