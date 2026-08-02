'use client';

import { useState, useEffect } from 'react';
import { Github, GitBranch, GitCommit, Check, Loader2, X, ExternalLink, Lock, FileCode, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function GithubSyncModal({ isOpen, onClose, project }) {
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [filePath, setFilePath] = useState('index.html');
  const [token, setToken] = useState('');
  const [commitMessage, setCommitMessage] = useState('feat: update AI generated application');
  const [saveToken, setSaveToken] = useState(true);
  
  const [isExporting, setIsExporting] = useState(false);
  const [exportedUrl, setExportedUrl] = useState(null);
  const [error, setError] = useState(null);
  const [statusLogs, setStatusLogs] = useState([]);

  // Load saved preferences on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedToken = localStorage.getItem('codexforge_github_token') || '';
      const savedRepo = localStorage.getItem('codexforge_github_repo') || '';
      const savedBranch = localStorage.getItem('codexforge_github_branch') || 'main';
      const savedFilePath = localStorage.getItem('codexforge_github_filepath') || 'index.html';
      
      setToken(savedToken);
      setRepoUrl(savedRepo || (project?.prompt ? `https://github.com/Anik-da/CodexForge` : ''));
      setBranch(savedBranch);
      setFilePath(savedFilePath);
    }
  }, [isOpen, project]);

  if (!isOpen) return null;

  function parseGithubUrl(url) {
    if (!url) return null;
    const cleaned = url.replace(/\.git$/, '').trim();
    const parts = cleaned.split('/');
    if (parts.length >= 2) {
      const repo = parts.pop();
      const owner = parts.pop();
      if (owner && repo) {
        return { owner, repo };
      }
    }
    return null;
  }

  const handleExport = async () => {
    setError(null);
    setExportedUrl(null);
    
    const parsed = parseGithubUrl(repoUrl);
    if (!parsed) {
      setError("Invalid GitHub repository link. Please enter a valid URL, e.g. 'https://github.com/owner/repo' or 'owner/repo'.");
      return;
    }

    if (!token.trim()) {
      setError("GitHub Personal Access Token is required to authorize the push.");
      return;
    }

    setIsExporting(true);
    setStatusLogs(["Initializing connection to GitHub API..."]);

    const { owner, repo } = parsed;
    const htmlContent = project?.generatedHtml || `<!DOCTYPE html>
<html>
<head>
  <title>${project?.prompt || 'App'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center">
  <div class="text-center space-y-4">
    <h1 class="text-3xl font-bold">${project?.prompt || 'Autonomous Workspace'}</h1>
    <p class="text-slate-400">Successfully exported workspace snapshot.</p>
  </div>
</body>
</html>`;

    try {
      // Step 1: Check if file already exists in repository to get its SHA (for updates)
      setStatusLogs(prev => [...prev, `Checking file existence at '${filePath}' on branch '${branch}'...`]);
      const contentUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`;
      
      const checkRes = await fetch(contentUrl, {
        headers: {
          'Authorization': `token ${token.trim()}`,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      let sha = null;
      if (checkRes.status === 200) {
        const fileData = await checkRes.json();
        sha = fileData.sha;
        setStatusLogs(prev => [...prev, "✓ Existing file found. Preparing commit update..."]);
      } else if (checkRes.status === 404) {
        setStatusLogs(prev => [...prev, "✓ File not found. Creating a new file..."]);
      } else {
        const errorData = await checkRes.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to check repository contents (HTTP ${checkRes.status})`);
      }

      // Step 2: Push code to GitHub
      setStatusLogs(prev => [...prev, "Encoding application payload..."]);
      
      // Base64 encoding with Unicode support
      const utf8Bytes = new TextEncoder().encode(htmlContent);
      const base64Content = btoa(String.fromCharCode(...utf8Bytes));

      setStatusLogs(prev => [...prev, "Uploading files to repository..."]);

      const body = {
        message: commitMessage || "feat: Push AI generated app from CodexForge",
        content: base64Content,
        branch: branch
      };
      if (sha) {
        body.sha = sha;
      }

      const updateRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`, {
        method: 'PUT',
        headers: {
          'Authorization': `token ${token.trim()}`,
          'Content-Type': 'application/json',
          'Accept': 'application/vnd.github.v3+json'
        },
        body: JSON.stringify(body)
      });

      if (!updateRes.ok) {
        const errorData = await updateRes.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to write file to GitHub (HTTP ${updateRes.status})`);
      }

      setStatusLogs(prev => [...prev, "🎉 Commit created and pushed successfully!"]);
      setExportedUrl(`https://github.com/${owner}/${repo}/blob/${branch}/${filePath}`);

      // Save credentials & preferences locally
      if (typeof window !== 'undefined') {
        if (saveToken) {
          localStorage.setItem('codexforge_github_token', token.trim());
        } else {
          localStorage.removeItem('codexforge_github_token');
        }
        localStorage.setItem('codexforge_github_repo', repoUrl.trim());
        localStorage.setItem('codexforge_github_branch', branch.trim());
        localStorage.setItem('codexforge_github_filepath', filePath.trim());
      }

    } catch (err) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during export.");
      setStatusLogs(prev => [...prev, `❌ Error: ${err.message}`]);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GitHub Export Modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-gray-950 border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white my-8">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <Github className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Push Project to GitHub</h3>
              <p className="text-[10px] text-gray-400">Upload code directly to your repositories</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close modal" className="p-1.5 text-gray-400 hover:text-white rounded bg-white/5 hover:bg-white/10 border border-white/10 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-xs leading-relaxed animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3.5">
            {/* Repo Link */}
            <div>
              <Label htmlFor="repoUrl" className="text-xs text-gray-300 font-semibold">GitHub Repository Link / Slug</Label>
              <Input
                id="repoUrl"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="e.g. https://github.com/Anik-da/CodexForge or owner/repo"
                className="mt-1.5 bg-white/5 border-white/10 text-white font-mono text-xs focus:border-purple-500/50"
              />
            </div>

            {/* Branch and Path Side by Side */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="branch" className="text-xs text-gray-300 font-semibold">Target Branch</Label>
                <div className="relative mt-1.5">
                  <GitBranch className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                  <Input
                    id="branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="main"
                    className="pl-9 bg-white/5 border-white/10 text-white font-mono text-xs focus:border-purple-500/50"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="filePath" className="text-xs text-gray-300 font-semibold">Target File Name</Label>
                <div className="relative mt-1.5">
                  <FileCode className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                  <Input
                    id="filePath"
                    value={filePath}
                    onChange={(e) => setFilePath(e.target.value)}
                    placeholder="index.html"
                    className="pl-9 bg-white/5 border-white/10 text-white font-mono text-xs focus:border-purple-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Token */}
            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="token" className="text-xs text-gray-300 font-semibold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-400" /> GitHub Personal Access Token (PAT)
                </Label>
                <a
                  href="https://github.com/settings/tokens/new?scopes=repo"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1"
                >
                  Create token <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
              <Input
                id="token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_..."
                autoComplete="off"
                className="mt-1.5 bg-white/5 border-white/10 text-white font-mono text-xs focus:border-purple-500/50"
              />
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="saveToken"
                  checked={saveToken}
                  onChange={(e) => setSaveToken(e.target.checked)}
                  className="rounded border-white/10 bg-white/5 text-purple-500 focus:ring-0 w-3.5 h-3.5"
                />
                <label htmlFor="saveToken" className="text-[10px] text-gray-400 select-none cursor-pointer">
                  Save access token securely in local browser storage
                </label>
              </div>
            </div>

            {/* Commit Message */}
            <div>
              <Label htmlFor="commitMessage" className="text-xs text-gray-300 font-semibold">Commit Message</Label>
              <div className="relative mt-1.5 font-mono">
                <GitCommit className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                <Input
                  id="commitMessage"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder="feat: push live app"
                  className="pl-9 bg-white/5 border-white/10 text-white text-xs focus:border-purple-500/50"
                />
              </div>
            </div>
          </div>

          {/* Status logs */}
          {statusLogs.length > 0 && (
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-1.5 font-mono text-[10px] text-gray-400 max-h-36 overflow-y-auto">
              {statusLogs.map((log, idx) => (
                <div key={idx} className="flex gap-1.5 items-start">
                  <span className="text-purple-400 font-bold select-none">&gt;</span>
                  <span className="break-all">{log}</span>
                </div>
              ))}
            </div>
          )}

          {exportedUrl ? (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-3.5 text-center animate-in zoom-in-95 duration-200">
              <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-400">Code Pushed Successfully!</h4>
                <p className="text-[10px] text-gray-400 mt-1 font-mono break-all">{exportedUrl}</p>
              </div>
              <a
                href={exportedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg w-full transition"
              >
                <span>View File on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <Button
              onClick={handleExport}
              disabled={isExporting}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold h-10 rounded-xl"
            >
              {isExporting ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Exporting to GitHub...</>
              ) : (
                <><Github className="w-4 h-4 mr-2" /> Push Code to GitHub</>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
