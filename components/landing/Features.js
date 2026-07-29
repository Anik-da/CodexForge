'use client';

import { motion } from 'framer-motion';
import { Brain, Cpu, Eye, Database, Shield, Rocket, FileCode, GitBranch } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Brain,
    title: 'Multi-Agent System',
    description: '10 specialized AI agents work together - Planner, Architect, Engineers, QA, Security, DevOps, and more.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Cpu,
    title: 'Real-time Pipeline',
    description: 'Watch your project being built in real-time with live agent status, logs, and progress tracking.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Eye,
    title: 'Built-in Evaluations',
    description: 'Automatic code quality, security, performance, and test coverage scoring with actionable recommendations.',
    gradient: 'from-green-500 to-teal-500'
  },
  {
    icon: Database,
    title: 'Complete Architecture',
    description: 'From database schema to API design, frontend components to deployment configs - fully architected.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Shield,
    title: 'Security First',
    description: 'Dedicated security agent audits your project for vulnerabilities and compliance requirements.',
    gradient: 'from-red-500 to-pink-500'
  },
  {
    icon: Rocket,
    title: 'Production Ready',
    description: 'Generated projects include CI/CD pipelines, monitoring, logging, and deployment configurations.',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    icon: FileCode,
    title: 'Full Documentation',
    description: 'Comprehensive README, API docs, setup guides, and troubleshooting - all automatically generated.',
    gradient: 'from-teal-500 to-green-500'
  },
  {
    icon: GitBranch,
    title: 'Version Control',
    description: 'Direct GitHub integration with organized commits, branches, and deployment-ready repositories.',
    gradient: 'from-pink-500 to-purple-500'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to go from idea to production-ready application
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
