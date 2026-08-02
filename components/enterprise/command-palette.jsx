'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Rocket, Sparkles, FolderPlus, Command, X } from 'lucide-react';

export function CommandPalette({ isOpen, onClose, onOpen, projects = [] }) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onOpen?.();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = projects.filter(p => p?.prompt?.toLowerCase().includes(query.toLowerCase()));

  const handleSelectProject = (id) => {
    onClose();
    router.push(`/project?id=${id}`);
  };

  const handleCreateNew = () => {
    onClose();
    router.push('/dashboard');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette Overlay"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4"
    >
      <div className="bg-gray-900 border border-white/20 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center px-4 py-3 border-b border-white/10 bg-black/40">
          <Search className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Type a command or search projects... (Cmd+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm font-medium"
          />
          <button onClick={onClose} aria-label="Close Command Palette" className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2 space-y-3">
          <div>
            <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-1">Quick Actions</div>
            <div
              onClick={handleCreateNew}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-200"
            >
              <div className="flex items-center gap-3">
                <FolderPlus className="w-4 h-4 text-blue-400" />
                <span>Create New AI Project Blueprint</span>
              </div>
              <kbd className="text-[10px] font-mono bg-white/10 text-gray-400 px-1.5 py-0.5 rounded">Cmd+N</kbd>
            </div>
            <div
              onClick={() => { onClose(); router.push('/dashboard'); }}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-200"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Explore Enterprise Templates</span>
              </div>
              <kbd className="text-[10px] font-mono bg-white/10 text-gray-400 px-1.5 py-0.5 rounded">Cmd+T</kbd>
            </div>
          </div>

          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-1">Projects ({filteredProjects.length})</div>
              {filteredProjects.map(project => (
                <div
                  key={project.id}
                  onClick={() => handleSelectProject(project.id)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-200"
                >
                  <div className="flex items-center gap-3 truncate">
                    <Rocket className="w-4 h-4 text-purple-400 shrink-0" />
                    <span className="truncate">{project.prompt}</span>
                  </div>
                  <span className="text-[10px] text-gray-500 capitalize shrink-0 ml-2">{project.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-gray-400">
          <div className="flex items-center gap-3">
            <span><kbd className="bg-white/10 px-1 rounded text-gray-300">↑↓</kbd> Navigate</span>
            <span><kbd className="bg-white/10 px-1 rounded text-gray-300">↵</kbd> Select</span>
          </div>
          <div className="flex items-center gap-1">
            <Command className="w-3 h-3 text-blue-400" />
            <span>CodexForge Enterprise v1.2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
