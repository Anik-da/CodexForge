'use client';

import { memo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export const LiveLogsContainer = memo(function LiveLogsContainer({ logs }) {
  const scrollContainerRef = useRef(null);

  // Auto-scroll ONLY the logs container div, preserving main page window scroll
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <Card className="bg-white/5 backdrop-blur-sm border-white/10">
      <CardHeader className="py-3">
        <CardTitle className="text-white text-base font-bold flex items-center justify-between">
          <span>Live Agent Execution Logs</span>
          <span className="text-xs text-gray-400 font-mono font-normal">{logs?.length || 0} log events</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          ref={scrollContainerRef}
          className="h-[380px] overflow-y-auto pr-3 space-y-2 font-mono text-xs scrollbar-thin scrollbar-thumb-white/10"
          role="log"
          aria-live="polite"
        >
          {logs?.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gray-300 leading-relaxed border-b border-white/5 pb-1.5"
            >
              <span className="text-blue-400">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
              <span className="text-yellow-400 font-semibold">{log.agent}:</span>{' '}
              <span className="text-gray-300">{log.message}</span>
            </motion.div>
          ))}
          {(!logs || logs.length === 0) && (
            <div className="text-gray-500 py-6 text-center">Waiting for agent execution logs...</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
});
