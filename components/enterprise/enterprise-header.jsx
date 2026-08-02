'use client';

import { useState } from 'react';
import { WORKSPACES, WorkspaceService } from '@/lib/services/workspace.service';
import { Search, Bell, Sparkles, ChevronDown, Building2, User, Star, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function EnterpriseHeader({ onOpenCommandPalette, onToggleNotifications, currentWorkspace, onWorkspaceChange }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const notifications = WorkspaceService.getNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  const activeWorkspace = WORKSPACES.find(w => w.id === currentWorkspace) || WORKSPACES[1];

  return (
    <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Brand & Workspace Selector */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
              CF
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-wide flex items-center gap-1.5">
                CodexForge <Badge variant="outline" className="border-blue-500/40 text-blue-400 text-[9px] px-1 py-0">ENTERPRISE</Badge>
              </div>
            </div>
          </div>

          {/* Workspace Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs text-white transition-all"
            >
              <span>{activeWorkspace.icon}</span>
              <span className="font-semibold">{activeWorkspace.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-gray-900 border border-white/15 rounded-xl shadow-2xl z-50 overflow-hidden py-1">
                <div className="px-3 py-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Select Workspace</div>
                {WORKSPACES.map((ws) => (
                  <div
                    key={ws.id}
                    onClick={() => {
                      onWorkspaceChange(ws.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`px-3 py-2 flex items-center justify-between hover:bg-white/10 cursor-pointer text-xs ${
                      ws.id === currentWorkspace ? 'bg-blue-500/20 text-white font-semibold' : 'text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{ws.icon}</span>
                      <span>{ws.name}</span>
                    </div>
                    <span className="text-[9px] text-gray-400">{ws.badge}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Bar / Cmd+K & Notifications */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-3 px-3.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs text-gray-400 transition-all min-w-[220px]"
          >
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">Search or type Cmd+K...</span>
            <kbd className="ml-auto text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-gray-300">⌘K</kbd>
          </button>

          {/* Notifications Button */}
          <button
            onClick={onToggleNotifications}
            className="relative p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 hover:text-white transition-all"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
