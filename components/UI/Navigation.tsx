import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'System', href: '#system' },
    { name: 'Process', href: '#process' },
    { name: 'Metrics', href: '#metrics' },
  ];

  return (
    <>
      <nav className={`fixed top-6 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ${isScrolled ? 'pt-0' : 'pt-2'}`}>
        <div className={`
          flex items-center justify-between 
          bg-guardian-black/80 backdrop-blur-md border border-white/10 
          rounded-full px-6 py-3 transition-all duration-300
          ${isScrolled ? 'w-auto shadow-2xl shadow-guardian-blue/10' : 'w-full max-w-5xl'}
        `}>
          
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 mr-8 group">
            <div className="w-3 h-3 rounded-full bg-guardian-red group-hover:shadow-[0_0_10px_#FF2D2D] transition-shadow duration-300" />
            <span className="font-semibold tracking-wider text-sm uppercase text-white/90">Guardian</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="px-4 py-2 text-xs font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors hover:bg-white/5 rounded-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4 ml-8">
            <button className="hidden md:block bg-white text-guardian-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-guardian-blue hover:text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(45,107,255,0.4)]">
              Request Build
            </button>
            
            <button 
              className="md:hidden text-white p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-guardian-black/95 backdrop-blur-xl flex flex-col items-center justify-center pt-20 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-light text-white/80 hover:text-white mb-8"
              >
                {link.name}
              </a>
            ))}
            <button className="mt-4 bg-guardian-blue text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wide">
              Request Build
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};