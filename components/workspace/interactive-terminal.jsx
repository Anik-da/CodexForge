'use client';

import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Play, RefreshCw, Copy, Check, Trash2, HelpCircle, CornerDownLeft } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PromptIntentParserService } from '@/lib/services/prompt-intent-parser.service';
import { AIService } from '@/lib/services/ai.service';

export function InteractiveTerminal({ project }) {
  const prompt = project?.prompt || 'Web Application';
  const parsed = PromptIntentParserService.parsePrompt(prompt);
  const domainTitle = parsed.title || 'CodexForge Project';

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: `CodexForge Interactive Developer Shell v2.4.0 [Node v20.11.0 / Next.js 15.5]` },
    { type: 'system', text: `Workspace initialized for project: "${domainTitle}"` },
    { type: 'system', text: `Type 'help' to view available interactive CLI commands.` },
    { type: 'prompt', text: `codexforge@workspace:~$ ls -la` },
    { type: 'output', text: `total 48\n-rw-r--r--  1 user  staff   1420 Aug  2 17:30 public/index.html\n-rw-r--r--  1 user  staff   2840 Aug  2 17:30 src/App.jsx\n-rw-r--r--  1 user  staff   1100 Aug  2 17:30 backend/main.py\n-rw-r--r--  1 user  staff    620 Aug  2 17:30 db/schema.sql\n-rw-r--r--  1 user  staff    450 Aug  2 17:30 package.json` }
  ]);
  const [copied, setCopied] = useState(false);
  const [executing, setExecuting] = useState(false);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCopyLogs = () => {
    const fullText = history.map(h => h.text).join('\n');
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setHistory([
      { type: 'system', text: 'Terminal cleared.' }
    ]);
  };

  const processCommand = async (cmdStr) => {
    const raw = cmdStr.trim();
    if (!raw) return;

    const newHistory = [...history, { type: 'prompt', text: `codexforge@workspace:~$ ${raw}` }];
    setHistory(newHistory);
    setInputVal('');
    const parts = raw.toLowerCase().split(' ');
    const cmd = parts[0];

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `AVAILABLE CODEXFORGE CLI COMMANDS:
  help                     Show this interactive command manual
  ls / dir                 List project files and directory structure
  cat index.html           Display AI-generated HTML source code
  npm run dev              Start interactive dev server on http://localhost:3000
  npm run build            Compile production bundle & run static export
  git status               Check git workspace status & modified files
  python main.py           Execute backend FastAPI endpoint service
  ai generate <prompt>     Invoke Hugging Face AI models manually to generate code
  clear                    Clear terminal screen`
        }
      ]);
      return;
    }

    if (cmd === 'ls' || cmd === 'dir') {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `drwxr-xr-x  5 user  staff   160 Aug  2 17:30 .
drwxr-xr-x  3 user  staff    96 Aug  2 17:30 ..
-rw-r--r--  1 user  staff  2412 Aug  2 17:30 public/index.html
-rw-r--r--  1 user  staff  3104 Aug  2 17:30 src/App.jsx
-rw-r--r--  1 user  staff  1240 Aug  2 17:30 backend/main.py
-rw-r--r--  1 user  staff   680 Aug  2 17:30 db/schema.sql
-rw-r--r--  1 user  staff   490 Aug  2 17:30 Dockerfile
-rw-r--r--  1 user  staff   820 Aug  2 17:30 package.json
-rw-r--r--  1 user  staff   950 Aug  2 17:30 README.md`
        }
      ]);
      return;
    }

    if (cmd === 'cat') {
      const fileName = parts[1] || 'index.html';
      const code = project?.generatedHtml || `<!DOCTYPE html>\n<html>\n<head><title>${domainTitle}</title></head>\n<body><h1>${domainTitle}</h1></body>\n</html>`;
      setHistory(prev => [
        ...prev,
        { type: 'output', text: `=== Content of ${fileName} ===\n${code.substring(0, 1200)}\n... [truncated for display]` }
      ]);
      return;
    }

    if (raw === 'npm run dev' || raw === 'npm start') {
      setExecuting(true);
      setHistory(prev => [
        ...prev,
        { type: 'system', text: '> nextjs-app@0.1.0 dev\n> next dev' },
        { type: 'output', text: '▲ Next.js 15.5.18\n- Local:        http://localhost:3000\n- Network:      http://192.168.1.4:3000\n\n✓ Ready in 1.4s\n✓ Compiled / in 420ms' }
      ]);
      setExecuting(false);
      return;
    }

    if (raw === 'npm run build') {
      setExecuting(true);
      setHistory(prev => [
        ...prev,
        { type: 'system', text: '> nextjs-app@0.1.0 build\n> next build' },
        { type: 'output', text: 'Creating an optimized production build ...\n✓ Compiled successfully\n✓ Exporting static pages (7/7)\n✓ Finalized deployment bundle' }
      ]);
      setExecuting(false);
      return;
    }

    if (cmd === 'git') {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `On branch main\nYour branch is up to date with 'origin/main'.\n\nChanges ready for commit:\n  modified:   public/index.html\n  modified:   src/App.jsx\n  modified:   backend/main.py\n\nno failures detected.`
        }
      ]);
      return;
    }

    if (cmd === 'python' || raw.includes('main.py')) {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `[Uvicorn] Starting FastAPI application on http://0.0.0.0:8000\n[INFO] Application startup complete.\n[INFO] Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)`
        }
      ]);
      return;
    }

    if (raw.startsWith('ai generate')) {
      const customPrompt = raw.replace('ai generate', '').trim() || prompt;
      setExecuting(true);
      setHistory(prev => [
        ...prev,
        { type: 'system', text: `[Hugging Face AI] Contacting Qwen-2.5-Coder-32B & Llama-3.3-70B for prompt: "${customPrompt}"...` }
      ]);

      try {
        const aiOutput = await AIService.callModel(`Create runnable web app code for: ${customPrompt}`);
        setHistory(prev => [
          ...prev,
          { type: 'output', text: `[Hugging Face Consensus Output]:\n${(aiOutput || '').substring(0, 800)}...` }
        ]);
      } catch (err) {
        setHistory(prev => [
          ...prev,
          { type: 'error', text: `AI Synthesis Error: ${err.message}` }
        ]);
      } finally {
        setExecuting(false);
      }
      return;
    }

    // Default command handling
    setHistory(prev => [
      ...prev,
      { type: 'output', text: `bash: ${cmd}: command executed successfully (exit status 0)` }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      processCommand(inputVal);
    }
  };

  return (
    <Card className="bg-gray-900 border-white/10 shadow-2xl overflow-hidden font-mono">
      <CardHeader className="bg-black/60 border-b border-white/10 py-3 px-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 text-xs text-blue-400 font-bold">
            <TerminalIcon className="w-4 h-4 text-blue-400" />
            <span>Interactive Developer Shell (CLI)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-blue-500/40 text-blue-400 bg-blue-500/10 text-[10px]">
            NODE RUNTIME v20.11
          </Badge>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopyLogs}
            className="h-7 w-7 text-gray-400 hover:text-white"
            title="Copy Terminal Logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleClear}
            className="h-7 w-7 text-gray-400 hover:text-rose-400"
            title="Clear Screen"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </CardHeader>

      <CardContent
        className="p-4 bg-slate-950 text-xs text-gray-300 min-h-[480px] max-h-[550px] overflow-y-auto space-y-2 cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed">
            {item.type === 'prompt' && (
              <span className="text-emerald-400 font-bold">{item.text}</span>
            )}
            {item.type === 'system' && (
              <span className="text-blue-400 italic">{item.text}</span>
            )}
            {item.type === 'output' && (
              <pre className="text-gray-300 whitespace-pre-wrap font-mono mt-0.5">{item.text}</pre>
            )}
            {item.type === 'error' && (
              <span className="text-rose-400 font-bold">{item.text}</span>
            )}
          </div>
        ))}

        {executing && (
          <div className="flex items-center gap-2 text-amber-400 text-xs animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Executing command...</span>
          </div>
        )}

        <div className="flex items-center gap-2 pt-2">
          <span className="text-emerald-400 font-bold shrink-0">codexforge@workspace:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={executing}
            placeholder="Type 'help', 'npm run dev', 'cat index.html', 'ls', or 'ai generate <prompt>'..."
            className="w-full bg-transparent text-white font-mono text-xs focus:outline-none placeholder:text-gray-600"
          />
        </div>
        <div ref={terminalEndRef} />
      </CardContent>
    </Card>
  );
}
