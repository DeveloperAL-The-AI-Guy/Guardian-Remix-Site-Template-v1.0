import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 border-t border-white/5 bg-black/50 backdrop-blur-sm relative z-20">
      <div className="max-w-[1600px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-2 h-2 rounded-full bg-white/20" />
          <span>GUARDIAN TEMPLATE v1.0</span>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Legal</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">System Status</a>
        </div>
      </div>
    </footer>
  );
};