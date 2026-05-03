import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="py-[20vh] px-[5vw] bg-jungle-deep border-t border-white/5 relative z-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 mb-[15vh]">
          <div className="space-y-8">
            <h2 className="font-jungle text-6xl text-jungle-accent m-0 leading-none">TROPICA</h2>
            <p className="text-jungle-accent/50 text-lg max-w-xs font-inter font-light">
              Crafting immersive digital experiences that celebrate the raw beauty of the natural world.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-white uppercase tracking-widest text-xs">Navigation</h4>
              <nav className="flex flex-col gap-4">
                <a href="#explore" className="text-jungle-accent/60 hover:text-white transition-colors">Expeditions</a>
                <a href="#about" className="text-jungle-accent/60 hover:text-white transition-colors">Philosophy</a>
                <a href="#conservation" className="text-jungle-accent/60 hover:text-white transition-colors">Conservation</a>
              </nav>
            </div>
            <div className="space-y-6">
              <h4 className="text-white uppercase tracking-widest text-xs">Social</h4>
              <nav className="flex flex-col gap-4">
                <a href="#" className="text-jungle-accent/60 hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-jungle-accent/60 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-jungle-accent/60 hover:text-white transition-colors">Twitter</a>
              </nav>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white uppercase tracking-widest text-xs">Newsletter</h4>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Join the wild..." 
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-jungle-accent transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-jungle-accent group-hover:translate-x-1 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-jungle-accent/30 text-sm tracking-widest uppercase">© 2026 TROPICA Studio • Digital Sanctuary</p>
          <div className="flex gap-12 text-xs text-white/20 uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
