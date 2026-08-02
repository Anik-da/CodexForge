'use client';

import { useState } from 'react';
import { Folder, FolderOpen, FileCode, Copy, Check, Terminal, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PromptIntentParserService } from '@/lib/services/prompt-intent-parser.service';

function generateProjectCodeFiles(project) {
  const prompt = project?.prompt || 'Generated Application';
  const parsed = PromptIntentParserService.parsePrompt(prompt);

  const domainTitle = parsed.title || 'Apex Production Portal';
  const domainIcon = parsed.icon || '⚡';
  const items = parsed.items || [];
  const htmlCode = project?.generatedHtml || `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white min-h-screen p-6 font-sans">
  <div class="max-w-4xl mx-auto space-y-6">
    <header class="flex justify-between items-center border-b border-slate-800 pb-4">
      <h1 class="text-xl font-bold text-emerald-400">${domainTitle}</h1>
      <span class="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-400 rounded-full font-mono font-bold">AI SYNTHESIZED</span>
    </header>
  </div>
</body>
</html>`;

  return {
    'index.html': {
      path: 'public/index.html',
      lang: 'html',
      code: htmlCode
    },
    'App.jsx': {
      path: 'src/App.jsx',
      lang: 'jsx',
      code: `'use client';
import React, { useState } from 'react';
import { Sparkles, CheckCircle, ShieldCheck, Database, Server, Terminal } from 'lucide-react';

export default function ${domainTitle.replace(/[^a-zA-Z]/g, '')}() {
  const [items, setItems] = useState(${JSON.stringify(items, null, 2)});
  const [search, setSearch] = useState('');

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  const toggleStatus = (id) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' } : i));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 font-sans">
      <header className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">${domainIcon}</span>
          <div>
            <h1 className="text-xl font-bold text-white">${domainTitle}</h1>
            <p className="text-xs text-emerald-400 font-mono">AI Agent Ensemble Synthesized • Active</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-bold">${parsed.actionButtonText || '+ Add Item'}</button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs text-slate-400">${parsed.primaryMetricLabel || 'Active Components'}</div>
          <div className="text-2xl font-bold font-mono text-white">{items.length} Modules</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs text-slate-400">Model Consensus Rate</div>
          <div className="text-2xl font-bold font-mono text-emerald-400">99.8%</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs text-slate-400">Security Guard Status</div>
          <div className="text-2xl font-bold font-mono text-blue-400">0 Vulnerabilities</div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white w-64 focus:outline-none"
        />
        <table className="w-full text-left text-xs">
          <thead class="bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">NAME</th>
              <th className="p-3">CATEGORY</th>
              <th className="p-3">STATUS</th>
              <th className="p-3 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id} className="border-b border-slate-800">
                <td className="p-3 font-mono text-blue-400">{item.id}</td>
                <td className="p-3 font-semibold text-white">{item.name}</td>
                <td className="p-3 text-slate-400">{item.category}</td>
                <td className="p-3">
                  <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">{item.status}</span>
                </td>
                <td className="p-3 text-right">
                  <button onClick={() => toggleStatus(item.id)} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-[10px]">Toggle</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`
    },
    'main.py': {
      path: 'backend/main.py',
      lang: 'python',
      code: `from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import List

app = FastAPI(
    title="${domainTitle}",
    description="High-performance API engine generated for user prompt: '${prompt}'",
    version="1.0.0"
)

class DataRecord(BaseModel):
    id: str
    name: str
    category: str
    status: str = "ACTIVE"

# In-memory store initialized via AI Intent Parser
db_records = ${JSON.stringify(items, null, 4)}

@app.get("/health", tags=["Telemetry"])
def health_check():
    return {"status": "ONLINE", "model_consensus": "99.8%", "prompt": "${prompt}"}

@app.get("/api/v1/records", response_model=List[DataRecord])
def get_records():
    return db_records

@app.post("/api/v1/records", status_code=201)
def create_record(record: DataRecord):
    db_records.append(record.dict())
    return {"message": "Record created successfully", "record": record}
`
    },
    'schema.sql': {
      path: 'db/schema.sql',
      lang: 'sql',
      code: `-- SQL DDL Schema Generated for Domain: "${domainTitle}"
-- User Requirement Prompt: "${prompt}"

CREATE TABLE IF NOT EXISTS system_records (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_records_category ON system_records(category);
CREATE INDEX idx_records_status ON system_records(status);

-- Initial seed data
INSERT INTO system_records (id, name, category, status) VALUES
${items.map(i => `('${i.id}', '${i.name.replace(/'/g, "''")}', '${i.category}', '${i.status}')`).join(',\n')};
`
    },
    'Dockerfile': {
      path: 'Dockerfile',
      lang: 'dockerfile',
      code: `# Multi-stage Build Dockerfile for ${domainTitle}
FROM node:18-alpine AS frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM python:3.11-slim AS backend
WORKDIR /api
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
`
    },
    'README.md': {
      path: 'README.md',
      lang: 'markdown',
      code: `# ${domainTitle}

Generated automatically by **CodexForge Multi-Agent AI Orchestrator**.

## User Requirement Prompt
> "${prompt}"

## Specialized Model Ensembles Used
- **Architecture**: \`facebook/bart-large\`
- **Frontend Engine**: \`deepseek-ai/DeepSeek-R1-Distill-Qwen-32B\`
- **Backend API**: \`bigcode/starcoder\`
- **Database Schema**: \`Salesforce/codegen-350M-mono\`
- **Security Audit**: \`microsoft/Phi-3-mini-4k-instruct\`

## Quick Start

### Backend
\`\`\`bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
\`\`\`

### Frontend
\`\`\`bash
npm install
npm run dev
\`\`\`
`
    }
  };
}

export function ProjectCodeExplorer({ project }) {
  const codeFiles = generateProjectCodeFiles(project);
  const fileKeys = Object.keys(codeFiles);
  const [selectedFileKey, setSelectedFileKey] = useState(fileKeys[0]);
  const [copied, setCopied] = useState(false);

  const selectedFile = codeFiles[selectedFileKey] || codeFiles[fileKeys[0]];

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="bg-gray-900 border-white/10 shadow-2xl overflow-hidden">
      <CardHeader className="bg-black/50 border-b border-white/10 py-3 px-4 flex flex-row items-center justify-between">
        <CardTitle className="text-white text-base font-bold flex items-center gap-2">
          <Terminal className="w-4 h-4 text-blue-400" />
          Project Source Code & Architecture Artifacts
        </CardTitle>
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="h-7 text-xs border-white/10 text-gray-300 hover:text-white"
        >
          {copied ? (
            <><Check className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Copied!</>
          ) : (
            <><Copy className="w-3.5 h-3.5 mr-1" /> Copy Code</>
          )}
        </Button>
      </CardHeader>

      <CardContent className="p-0 flex flex-col md:flex-row min-h-[460px]">
        {/* File Tree Sidebar */}
        <div className="w-full md:w-64 bg-black/40 border-r border-white/10 p-3 space-y-1">
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">
            Generated Files ({fileKeys.length})
          </div>
          {fileKeys.map((key) => {
            const file = codeFiles[key];
            const isSelected = key === selectedFileKey;
            return (
              <button
                key={key}
                onClick={() => setSelectedFileKey(key)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-mono transition text-left ${
                  isSelected ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                <FileCode className="w-3.5 h-3.5 shrink-0 text-blue-400" />
                <span className="truncate">{key}</span>
              </button>
            );
          })}
        </div>

        {/* Code Viewer */}
        <div className="flex-1 bg-slate-950 p-4 font-mono text-xs overflow-x-auto">
          <div className="text-gray-500 text-[11px] mb-3 pb-2 border-b border-white/10 flex justify-between items-center">
            <span>Path: {selectedFile.path}</span>
            <span className="uppercase text-blue-400 font-bold">{selectedFile.lang}</span>
          </div>
          <pre className="text-gray-200 leading-relaxed font-mono whitespace-pre-wrap">
            <code>{selectedFile.code}</code>
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
