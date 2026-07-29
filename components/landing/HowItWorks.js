'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Describe Your Project',
    description: 'Enter a natural language description like "Build an AI Hospital Management System"',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    number: '02',
    title: 'Watch Agents Work',
    description: 'See 10 specialized AI agents collaborate in real-time to plan, design, and build your application',
    color: 'from-purple-500 to-pink-500'
  },
  {
    number: '03',
    title: 'Review & Evaluate',
    description: 'Get comprehensive evaluation scores and see generated code, architecture, tests, and documentation',
    color: 'from-green-500 to-teal-500'
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'One-click deployment with CI/CD pipelines, monitoring, and production-ready configurations',
    color: 'from-orange-500 to-red-500'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From prompt to production in four simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
              )}
              
              <div className="relative">
                {/* Number badge */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>

                {/* Check icon */}
                <div className="mt-4">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
