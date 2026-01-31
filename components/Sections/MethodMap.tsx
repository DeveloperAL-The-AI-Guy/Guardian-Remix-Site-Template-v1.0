import React from 'react';
import { motion } from 'framer-motion';

export const MethodMap: React.FC = () => {
  const steps = [
    { num: '01', title: 'Input', desc: 'Raw signal ingestion' },
    { num: '02', title: 'Process', desc: 'Algorithmic refinement' },
    { num: '03', title: 'Export', desc: 'High-fidelity output' },
  ];

  return (
    <section id="process" className="w-full py-32 flex justify-center">
      <div className="max-w-6xl w-full px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b border-white/10 pb-8">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white">The Method</h2>
          <p className="text-white/40 text-sm uppercase tracking-widest mt-4 md:mt-0">Sequential Optimization Loop</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex items-center justify-between p-8 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden"
            >
              <div className="flex items-center gap-8 relative z-10">
                <span className="text-xs font-mono text-guardian-blue/80 border border-guardian-blue/30 px-2 py-1 rounded">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-xl font-medium text-white mb-1 group-hover:text-guardian-blue transition-colors">{step.title}</h3>
                  <p className="text-white/40 text-sm font-light">{step.desc}</p>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-guardian-green group-hover:shadow-[0_0_10px_#39FF88] transition-all duration-300" />
              
              {/* Background gradient wipe on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};