'use client';

import { TEMPLATES } from '@/lib/services/workspace.service';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, ArrowRight } from 'lucide-react';

export function ProjectTemplatesGrid({ onSelectTemplate }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            Enterprise Project Blueprints & Templates
          </h3>
          <p className="text-xs text-gray-400">Launch production architectures with pre-configured multi-agent pipelines</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TEMPLATES.map((tmpl) => (
          <Card key={tmpl.id} className="bg-white/5 border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{tmpl.icon}</div>
                  <div>
                    <CardTitle className="text-white text-base">{tmpl.title}</CardTitle>
                    <Badge variant="outline" className="text-[10px] border-blue-500/40 text-blue-400 mt-1">
                      {tmpl.category}
                    </Badge>
                  </div>
                </div>
              </div>
              <CardDescription className="text-xs text-gray-400 mt-2 leading-relaxed">
                {tmpl.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                onClick={() => onSelectTemplate(tmpl.prompt)}
                size="sm"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-2"
              >
                <span>Launch Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
