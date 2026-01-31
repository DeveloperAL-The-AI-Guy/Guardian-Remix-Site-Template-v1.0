import React from 'react';
import { motion } from 'framer-motion';

const metrics = [
  { label: 'Clarity', value: '98%', color: 'border-guardian-red', shadow: 'shadow-guardian-red/20' },
  { label: 'Velocity', value: '<20ms', color: 'border-guardian-green', shadow: 'shadow-guardian-green/20' },
  { label: 'Uptime', value: '100%', color: 'border-guardian-blue', shadow: 'shadow-guardian-blue/20' }
];

export const ProofLoop: React.FC = () => {
  return (
    <section id="metrics" className="w-full py-24 flex flex-col items-center relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-light text-white mb-4">System Performance</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 relative z-10">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center group"
          >
            {/* Orb Container */}
            <div className={`
              relative w-40 h-40 rounded-full border border-white/10 
              flex items-center justify-center bg-white/5 backdrop-blur-sm
              group-hover:border-opacity-50 transition-all duration-500
              ${item.shadow} group-hover:shadow-[0_0_30px_rgba(0,0,0,0)]
            `}>
              {/* Spinning Ring */}
              <div className={`
                absolute inset-0 rounded-full border-t-2 ${item.color}
                opacity-30 group-hover:opacity-100 transition-opacity duration-500
                animate-[spin_4s_linear_infinite]
              `} />
              
              <span className="text-3xl font-light tracking-tighter text-white z-10">
                {item.value}
              </span>
            </div>
            
            <span className="mt-6 text-sm font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
      
      {/* Connecting Line (Desktop) */}
      <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10 transform -translate-y-8" />
    </section>
  );
};