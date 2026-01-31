import React from 'react';

export const OfferCTA: React.FC = () => {
  return (
    <section className="w-full py-24 flex justify-center text-center">
      <div className="max-w-2xl px-6">
        <h2 className="text-3xl font-light text-white mb-8 leading-tight">
          Ready to deploy your vision?<br />
          <span className="text-white/40">Secure your slot in the build queue.</span>
        </h2>
        <div className="flex justify-center">
           <div className="h-16 w-px bg-gradient-to-b from-guardian-blue to-transparent" />
        </div>
      </div>
    </section>
  );
};