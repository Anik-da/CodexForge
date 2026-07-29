'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/client';
import { motion } from 'framer-motion';
import { Plus, Sparkles, Clock, CheckCircle2, Loader2, LogOut, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [projectPrompt, setProjectPrompt] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setLoading(false);
      } else {
        router.push('/auth');
      }
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'projects'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projectsData);
    });

    return () => unsubscribe();
  }, [user]);

  const handleCreateProject = async () => {
    if (!projectPrompt.trim() || !user) return;
    
    setCreating(true);
    try {
      const projectData = {
        userId: user.uid,
        prompt: projectPrompt,
        status: 'initializing',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        agentResults: {},
        currentAgent: null,
        evaluation: null
      };

      const docRef = await addDoc(collection(db, 'projects'), projectData);
      
      // Start the agent pipeline
      await fetch('/api/projects/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: docRef.id, prompt: projectPrompt })
      });

      setDialogOpen(false);
      setProjectPrompt('');
      router.push(`/project/${docRef.id}`);
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleSignOut = async () => {
    await auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case 'running': return <Loader2 className="w-5 h-5 animate-spin text-blue-400" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'from-green-500/20 to-teal-500/20';
      case 'running': return 'from-blue-500/20 to-purple-500/20';
      default: return 'from-gray-500/20 to-gray-600/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 cursor-pointer">
              CodexForge
            </h1>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={handleSignOut} className="border-white/10 bg-white/5 hover:bg-white/10 text-white">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-2">Welcome back!</h2>
          <p className="text-gray-400">Start a new project or continue working on existing ones</p>
        </motion.div>

        {/* Create project card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-white/20 hover:border-white/40 transition-all cursor-pointer hover:scale-[1.02] shadow-lg hover:shadow-blue-500/20">
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                      <Plus className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Create New Project</h3>
                    <p className="text-gray-400">Describe your idea and let AI agents build it</p>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-white/10 text-white">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  Start New Project
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Describe your project idea in natural language. Our AI agents will handle the rest.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="prompt" className="text-white">Project Description</Label>
                  <Input
                    id="prompt"
                    placeholder='e.g., "Build an AI Hospital Management System"'
                    value={projectPrompt}
                    onChange={(e) => setProjectPrompt(e.target.value)}
                    className="mt-2 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateProject()}
                  />
                </div>
                <Button
                  onClick={handleCreateProject}
                  disabled={!projectPrompt.trim() || creating}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {creating ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</>
                  ) : (
                    <><Zap className="w-4 h-4 mr-2" /> Start Building</>
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold text-white mb-6">Your Projects</h3>
          
          {projects.length === 0 ? (
            <Card className="bg-white/5 border-white/10">
              <CardContent className="py-12 text-center">
                <p className="text-gray-400">No projects yet. Create your first project to get started!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Link href={`/project/${project.id}`}>
                    <Card className={`h-full bg-gradient-to-br ${getStatusColor(project.status)} border-white/10 hover:border-white/30 transition-all hover:scale-105 cursor-pointer`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-white text-lg mb-2">
                              {project.prompt}
                            </CardTitle>
                            <CardDescription className="text-gray-400 text-sm">
                              {project.createdAt?.toDate?.()?.toLocaleDateString() || 'Just now'}
                            </CardDescription>
                          </div>
                          {getStatusIcon(project.status)}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400 capitalize">{project.status}</span>
                          {project.currentAgent && (
                            <span className="text-blue-400">{project.currentAgent}</span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
