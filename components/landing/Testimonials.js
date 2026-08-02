'use client';

import { motion } from 'framer-motion';
import { Star, ShieldCheck, Cpu } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Elena Rostova',
      role: 'Principal Systems Architect',
      org: 'Vanguard AI Labs',
      text: 'CodexForge completely redefined how our engineering teams prototype microservices. Orchestrating 10 specialized agent roles saved us weeks of design time.',
      rating: 5
    },
    {
      name: 'Marcus Vance',
      role: 'Head of Engineering',
      org: 'Nexus Fintech',
      text: 'The automated security audit and quality evaluation dashboards give us total confidence before deploying generated artifacts directly to production.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'DevOps & Infrastructure Lead',
      org: 'CloudScale Global',
      text: 'Having a dedicated DevOps Agent generate Dockerfiles, Kubernetes manifests, and CI/CD pipelines out-of-the-box makes CodexForge a true hackathon winner.',
      rating: 5
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-black/60 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400">
            <Cpu className="w-3.5 h-3.5" /> Trusted by Engineering Leaders
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Built for Next-Gen Autonomous Engineering</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            See how enterprise architects and developers deploy multi-agent AI fleets using CodexForge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 flex flex-col justify-between hover:border-white/20 transition-all hover:scale-[1.02]"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed italic">"{rev.text}"</p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{rev.name}</h4>
                  <p className="text-[10px] text-gray-400">{rev.role} · <span className="text-blue-400">{rev.org}</span></p>
                </div>
                <ShieldCheck className="w-4 h-4 text-green-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
