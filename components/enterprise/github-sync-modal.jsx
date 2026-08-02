'use client';

import { useState } from 'react';
import { Github, GitBranch, GitCommit, Check, Loader2, X, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function GithubSyncModal({ isOpen, onClose, project }) {
  const [repoName, setRepoName] = useState(project?.prompt ? project.prompt.toLowerCase().replace(/[^a-z0-9]/g, '-') : 'codex-forge-generated');
  const [isExporting, setIsExporting] = useState(false);
  const [exportedUrl, setExportedUrl] = useState(null);

  if (!isOpen) return null;

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportedUrl(`https://github.com/codex-forge-org/${repoName}`);
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GitHub Export Modal"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="bg-gray-900 border border-white/20 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Github className="w-5 h-5 text-white" />
            <h3 className="text-sm font-bold">Export Repository to GitHub</h3>
          </div>
          <button onClick={onClose} aria-label="Close modal" className="p-1 text-gray-400 hover:text-white rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {!exportedUrl ? (
            <>
              <div>
                <Label htmlFor="repo" className="text-xs text-gray-300">Repository Name</Label>
                <Input
                  id="repo"
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  className="mt-1.5 bg-white/5 border-white/10 text-white font-mono text-xs"
                />
              </div>

              <div className="bg-black/50 border border-white/10 rounded-xl p-3 space-y-2 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2 text-gray-300">
                  <GitBranch className="w-3.5 h-3.5 text-blue-400" />
                  <span>Branch: <strong>main</strong></span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <GitCommit className="w-3.5 h-3.5 text-purple-400" />
                  <span>Initial Commit: 10 Agent Artifacts</span>
                </div>
              </div>

              <Button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                {isExporting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Exporting to GitHub...</> : <><Github className="w-4 h-4 mr-2" /> Push to GitHub</>}
              </Button>
            </>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/40">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Repository Exported Successfully!</h4>
                <p className="text-xs text-gray-400 mt-1 font-mono">{exportedUrl}</p>
              </div>
              <a href={exportedUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl w-full">
                <span>View Repository on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
