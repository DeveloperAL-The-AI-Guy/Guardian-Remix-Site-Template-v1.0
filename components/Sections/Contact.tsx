import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section className="w-full pb-32 flex justify-center">
      <motion.div 
        className="w-full max-w-xl bg-guardian-gray/30 backdrop-blur-md border border-white/10 p-8 rounded-[2rem]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold uppercase tracking-widest text-white">Get the drop</h3>
          <div className="w-2 h-2 rounded-full bg-guardian-green animate-pulse" />
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-black/20 border border-white/10 rounded-full px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-guardian-blue focus:ring-1 focus:ring-guardian-blue transition-all"
            />
          </div>
          
          <div className="relative">
            <textarea 
              rows={3} 
              placeholder="Brief details..." 
              className="w-full bg-black/20 border border-white/10 rounded-3xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-guardian-blue focus:ring-1 focus:ring-guardian-blue transition-all resize-none"
            />
            <button 
              type="submit"
              className="absolute bottom-3 right-3 bg-white text-guardian-black p-2 rounded-full hover:bg-guardian-blue hover:text-white transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
        
        <p className="text-center text-white/20 text-xs mt-6">
          Encrypted transmission. No spam protocols.
        </p>
      </motion.div>
    </section>
  );
};