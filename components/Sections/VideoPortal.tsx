import React from 'react';
import { motion } from 'framer-motion';

export const VideoPortal: React.FC = () => {
  return (
    <section id="system" className="w-full py-24 flex justify-center relative">
      <div className="max-w-5xl w-full relative">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12 ml-4 md:ml-0">
          <div className="h-px w-8 bg-guardian-red" />
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/70">The Portal</h2>
        </div>

        {/* Masked Video Container */}
        <div className="relative w-full aspect-video md:aspect-[2.35/1] rounded-3xl overflow-hidden border border-white/10 bg-guardian-gray group">
          
          {/* Active Status Indicator */}
          <div className="absolute top-6 left-6 z-20 flex items-center gap-3 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
            <div className="w-2 h-2 rounded-full bg-guardian-red animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">Live Feed</span>
          </div>

          {/* Placeholder Overlay */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-500 bg-black/40">
            <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
              <div className="w-0 h-0 border-l-[10px] border-l-white border-y-[6px] border-y-transparent ml-1" />
            </div>
          </div>

          {/* The Content Video */}
          <video 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
            autoPlay
            muted
            loop
            playsInline
          >
             <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-lines-2766-large.mp4" type="video/mp4" />
          </video>
          
          {/* Scanline Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,20,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none mix-blend-overlay" />
        </div>

        {/* Decorative Grid */}
        <div className="absolute -bottom-8 right-0 flex gap-2">
          {[...Array(4)].map((_, i) => (
             <div key={i} className="w-1 h-1 bg-white/20 rounded-full" />
          ))}
        </div>
      </div>
    </section>
  );
};