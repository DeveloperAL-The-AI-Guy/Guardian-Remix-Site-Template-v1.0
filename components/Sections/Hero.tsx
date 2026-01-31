import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Circle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center pt-20 pb-32 w-full">
      
      {/* Decorative Label */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm mb-8"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-guardian-green animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-medium">System v1.0 Online</span>
      </motion.div>

      {/* Headline */}
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter text-white mb-6 max-w-4xl z-10 mix-blend-screen"
      >
        A calm interface for <br />
        <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">decisive work.</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 font-light leading-relaxed"
      >
        A buyer-facing one-pager that looks cinematic, deploys instantly, and stays readable.
      </motion.p>

      {/* CTAs */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1 }}
        className="flex flex-col sm:flex-row items-center gap-4 z-10"
      >
        <button className="group relative px-8 py-4 rounded-full bg-white text-guardian-black font-bold text-sm uppercase tracking-wider overflow-hidden">
          <span className="relative z-10 group-hover:text-white transition-colors duration-300">Request a Build</span>
          <div className="absolute inset-0 bg-guardian-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </button>
        
        <button className="group flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 text-white font-medium text-sm uppercase tracking-wider hover:bg-white/5 transition-colors">
          <span>View System</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Decorative Ring behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 bg-gradient-to-b from-transparent via-guardian-blue/5 to-transparent rounded-full blur-3xl opacity-20" />
    </section>
  );
};