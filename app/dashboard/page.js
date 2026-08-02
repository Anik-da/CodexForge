'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/client';
import { ProjectStore } from '@/lib/services/project-store';
import { motion } from 'framer-motion';
import { Plus, Sparkles, Clock, CheckCircle2, Loader2, LogOut, Zap, Mic, Image, Globe, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Link from 'next/link';

import { EnterpriseHeader } from '@/components/enterprise/enterprise-header';

const CommandPalette = dynamic(() => import('@/components/enterprise/command-palette').then(m => m.CommandPalette), { ssr: false });
const NotificationsDrawer = dynamic(() => import('@/components/enterprise/notifications-drawer').then(m => m.NotificationsDrawer), { ssr: false });
const ProjectTemplatesGrid = dynamic(() => import('@/components/enterprise/project-templates-grid').then(m => m.ProjectTemplatesGrid));

const LANGUAGE_OPTIONS = [
  { label: 'English', code: 'en-US' },
  { label: 'Hindi (हिन्दी)', code: 'hi-IN' },
  { label: 'Bengali (বাংলা)', code: 'bn-IN' },
  { label: 'Tamil (தமிழ்)', code: 'ta-IN' },
  { label: 'Marathi (मराठी)', code: 'mr-IN' },
  { label: 'Telugu (తెలుగు)', code: 'te-IN' }
];

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [projectPrompt, setProjectPrompt] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [isListening, setIsListening] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  const [currentWorkspace, setCurrentWorkspace] = useState('enterprise');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setLoading(false);
      } else {
        setLoading(false);
        router.push('/auth');
      }
    });
    return () => unsubscribe();
  }, [router]);

  // Load projects from ProjectStore
  useEffect(() => {
    if (!user) return;
    const userProjects = ProjectStore.getProjectsByUser(user.uid);
    setProjects(userProjects);

    const unsubscribe = ProjectStore.onAllProjects(user.uid, (updatedProjects) => {
      setProjects(updatedProjects);
    });
    return () => unsubscribe();
  }, [user]);

  // Voice-to-App Dictation (Web Speech API)
  const startVoiceRecording = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice dictation is supported in modern browsers like Chrome/Edge. Type your prompt below!');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

        recognition.lang = LANGUAGE_OPTIONS.find(({ label }) => label === selectedLanguage)?.code || 'en-US';

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setProjectPrompt(prev => (prev ? prev + ' ' + transcript : transcript));
        setIsListening(false);
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } catch (e) {
      setIsListening(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedImage(file.name);
      setProjectPrompt(prev => prev || `Build web application from wireframe diagram "${file.name}"`);
    }
  };

  const handleCreateProject = (overridePrompt) => {
    const targetPrompt = overridePrompt || projectPrompt;
    if (!targetPrompt.trim() || !user) return;

    setCreating(true);
    const projectId = ProjectStore.createProject({
      userId: user.uid,
      prompt: targetPrompt,
      language: selectedLanguage,
      wireframe: uploadedImage,
      workspaceId: currentWorkspace
    });

    setDialogOpen(false);
    setProjectPrompt('');
    setUploadedImage(null);
    setCreating(false);
    router.push(`/project?id=${projectId}`);
  };

  const handleDeleteProject = (e, projectId, promptTitle) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${promptTitle}"?`)) {
      ProjectStore.deleteProject(projectId);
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

  const filteredProjects = projects.filter(p => {
    if (p.workspaceId) {
      return p.workspaceId === currentWorkspace;
    }
    return currentWorkspace === 'enterprise';
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <EnterpriseHeader
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onToggleNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        currentWorkspace={currentWorkspace}
        onWorkspaceChange={setCurrentWorkspace}
      />

      {isCommandPaletteOpen && (
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onOpen={() => setIsCommandPaletteOpen(true)}
          projects={projects}
        />
      )}

      {isNotificationsOpen && (
        <NotificationsDrawer
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
        />
      )}

      <div className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between text-xs text-gray-400">
          <span>Signed in as <strong className="text-white">{user?.email || 'Demo User'}</strong></span>
          <Button variant="ghost" size="sm" onClick={handleSignOut} className="h-7 text-xs text-gray-400 hover:text-white">
            <LogOut className="w-3.5 h-3.5 mr-1" /> Sign Out
          </Button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/5 border border-white/10 p-6 rounded-2xl"
        >
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Enterprise AI Engineering Workspace</h2>
            <p className="text-sm text-gray-400">Orchestrate autonomous agent fleets to architect, build, audit, and deploy software.</p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold">
                <Plus className="w-5 h-5 mr-2" />
                New AI Project
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-white/10 text-white max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  Start New Project (Multimodal & Indic Enabled)
                </DialogTitle>
                <DialogDescription className="text-gray-400 text-xs">
                  Speak, upload wireframe screenshots, or type in Hindi/Bengali/Tamil or English.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-2">
                {/* Vernacular Language Selector */}
                <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-2 text-xs">
                  <span className="flex items-center gap-1.5 text-gray-300">
                    <Globe className="w-4 h-4 text-emerald-400" /> Indic Prompt Language:
                  </span>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="bg-gray-800 text-white text-xs border border-white/20 rounded px-2 py-1 font-medium focus:outline-none"
                  >
                    {LANGUAGE_OPTIONS.map(({ label }) => <option key={label}>{label}</option>)}
                  </select>
                </div>

                {/* Text Prompt + Voice Dictation Button */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <Label htmlFor="prompt" className="text-white text-xs">Project Specification Prompt</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={startVoiceRecording}
                      className={`h-7 text-xs ${isListening ? 'bg-rose-500/20 text-rose-400 animate-pulse' : 'text-blue-400 hover:bg-white/5'}`}
                    >
                      <Mic className="w-3.5 h-3.5 mr-1" />
                      {isListening ? 'Listening...' : 'Voice Dictate'}
                    </Button>
                  </div>
                  <Input
                    id="prompt"
                    placeholder={selectedLanguage.startsWith('Hindi') ? 'उदाहरण: "कॉलेज उपस्थिति प्रबंधन प्रणाली बनाओ"' : 'e.g., "Build a College Attendance Management System"'}
                    value={projectPrompt}
                    onChange={(e) => setProjectPrompt(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 text-xs"
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateProject()}
                  />
                </div>

                {/* Multimodal Screenshot / Wireframe Upload */}
                <div className="border border-dashed border-white/20 rounded-xl p-3 bg-black/30 text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-300">
                    <Image className="w-4 h-4 text-purple-400" />
                    <span>Multimodal Vision: Upload Wireframe / Screenshot</span>
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs text-white rounded-lg transition font-medium">
                    <Upload className="w-3.5 h-3.5" /> Choose Screenshot/Diagram File
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  {uploadedImage && (
                    <div className="text-[11px] text-green-400 font-mono">
                      ✓ Attached: {uploadedImage}
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handleCreateProject()}
                  disabled={!projectPrompt.trim() || creating}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold"
                >
                  {creating ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating...</>
                  ) : (
                    <><Zap className="w-4 h-4 mr-2" /> Start Building Project</>
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        <ProjectTemplatesGrid onSelectTemplate={(tmplPrompt) => handleCreateProject(tmplPrompt)} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 pt-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Your Workspace Projects</h3>
            <span className="text-xs text-gray-400 font-mono">{filteredProjects.length} Total Projects</span>
          </div>

          {filteredProjects.length === 0 ? (
            <Card className="bg-white/5 border-white/10">
              <CardContent className="py-12 text-center">
                <p className="text-gray-400">No projects in this workspace yet. Create your first project or launch a template to get started!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`bg-gradient-to-br ${getStatusColor(project.status)} border-white/10 hover:border-white/20 transition cursor-pointer relative group`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2 pr-6">
                          {getStatusIcon(project.status)}
                          <CardTitle className="text-white text-base font-semibold capitalize truncate max-w-[180px]">
                            {project.prompt}
                          </CardTitle>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => handleDeleteProject(e, project.id, project.prompt)}
                          className="h-7 w-7 text-gray-400 hover:text-rose-400 hover:bg-rose-500/20 rounded-lg absolute top-3 right-3 transition"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                      <CardDescription className="text-xs text-gray-400">
                        Created {new Date(project.createdAt).toLocaleDateString()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-gray-300 border-t border-white/10 pt-3">
                        <span>Quality Evaluation:</span>
                        <span className="font-bold text-green-400 font-mono">{project.qualityScore || 94}/100</span>
                      </div>
                      <Link href={`/project?id=${project.id}`} className="block">
                        <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/10 text-xs">
                          Open Workspace & Sandbox
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
