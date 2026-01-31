import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const ORBIT_COLORS = ['#FF2D2D', '#39FF88', '#2D6BFF'];

export const BackgroundLayers: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax for video
  const yVideo = useTransform(scrollY, [0, 2000], [0, 400]);
  const smoothYVideo = useSpring(yVideo, { stiffness: 50, damping: 20 });

  // Parallax for orbits
  const rotateOrbit = useTransform(scrollY, [0, 5000], [0, 180]);
  const yOrbits = useTransform(scrollY, [0, 2000], [0, -100]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      
      {/* LAYER 0: THE VOID (Video) */}
      <motion.div 
        style={{ y: smoothYVideo }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <div className="absolute inset-0 bg-guardian-black/60 z-10" /> {/* Dimmer */}
        <div className="absolute inset-0 bg-gradient-to-b from-guardian-black/20 via-transparent to-guardian-black z-10" /> {/* Vignette */}
        
        {/* Placeholder Video - Fallback to gradient if fails to load handled by video tag automatically roughly, but here we enforce styling */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-30 grayscale filter contrast-125"
        >
          {/* Using a generic atmospheric background video placeholder */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-336-large.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Fallback Gradient if video is empty/fails (Visual backup) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#050505] via-[#0a0a0f] to-[#020202] -z-10" />

      {/* LAYER 1: GRAIN + ATMOSPHERE */}
      <div className="absolute inset-0 bg-grain mix-blend-overlay z-20 pointer-events-none opacity-40" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,20,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-20 bg-[length:100%_4px,6px_100%] pointer-events-none" />

      {/* LAYER 2: ORBITAL INSTRUMENT */}
      <motion.div 
        style={{ y: yOrbits }}
        className="absolute inset-0 z-30 flex items-center justify-center opacity-40"
      >
        {/* Large slow outer ring */}
        <motion.div 
          style={{ rotate: rotateOrbit }}
          className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] border border-white/5 rounded-full absolute"
        />
        
        {/* Medium offset ring */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] border border-white/10 rounded-full absolute border-dashed"
        />

        {/* Floating Nodes */}
        {ORBIT_COLORS.map((color, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-xl opacity-20"
            style={{
              backgroundColor: color,
              width: 200,
              height: 200,
              left: `${50 + (i * 10 - 10)}%`,
              top: `${50 + (i * 5)}%`,
              x: '-50%',
              y: '-50%'
            }}
            animate={{
              x: ['-50%', '-40%', '-60%', '-50%'],
              y: ['-50%', '-60%', '-40%', '-50%'],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 10 + i * 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};