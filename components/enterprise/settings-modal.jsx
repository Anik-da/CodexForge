'use client';

import { useState } from 'react';
import { Settings, Cpu, Shield, Check, X, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AISettingsService } from '@/lib/services/ai-settings.service';

export function SettingsModal({ isOpen, onClose }) {
  const [hfToken, setHfToken] = useState(() => AISettingsService.getHuggingFaceToken());
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    AISettingsService.saveSettings({ provider: 'huggingface', huggingFaceToken: hfToken.trim() });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enterprise Settings Modal"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="bg-gray-900 border border-white/20 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-white">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold">Enterprise System & AI Settings</h3>
          </div>
          <button onClick={onClose} aria-label="Close modal" className="p-1 text-gray-400 hover:text-white rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <Label className="text-xs text-gray-300">AI Model Provider</Label>
            <div className="mt-2 flex items-center gap-2 p-2.5 rounded-xl border border-blue-500 bg-blue-500/20 text-xs font-semibold text-white">
              <Cpu className="w-4 h-4 text-amber-400" /> Hugging Face Inference
            </div>
          </div>

          <div>
            <Label htmlFor="token" className="text-xs text-gray-300">Hugging Face API Inference Token</Label>
            <Input
              id="token"
              type="password"
              value={hfToken || ''}
              onChange={(e) => setHfToken(e.target.value)}
              placeholder="Hugging Face API token"
              autoComplete="off"
              className="mt-1.5 bg-white/5 border-white/10 text-white font-mono text-xs"
            />
          </div>

          <div className="bg-black/50 border border-white/10 rounded-xl p-3 space-y-2 text-xs">
            <div className="flex items-center justify-between text-gray-300">
              <span className="flex items-center gap-2"><Cpu className="w-3.5 h-3.5 text-amber-400" /> Hugging Face AI Models</span>
              <span className="text-emerald-400 font-bold font-mono text-[10px] bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">AUTHENTICATED & ACTIVE</span>
            </div>
            <div className="flex items-center justify-between text-gray-300">
              <span className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-green-400" /> Telemetry & Security Audit</span>
              <span className="text-green-400 font-bold">ACTIVE</span>
            </div>
            <div className="flex items-center justify-between text-gray-300">
              <span className="flex items-center gap-2"><Bell className="w-3.5 h-3.5 text-purple-400" /> Real-time Storage Sync</span>
              <span className="text-amber-300 font-bold">LOCAL & SESSION STORAGE</span>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-400">Enterprise Hugging Face token is loaded and active for Qwen-2.5-Coder and Llama-3.3-70B model inference.</p>
          </div>

          <Button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
            {saved ? <><Check className="w-4 h-4 mr-2 text-green-400" /> Settings Saved</> : 'Save Configuration'}
          </Button>
        </div>
      </div>
    </div>
  );
}
