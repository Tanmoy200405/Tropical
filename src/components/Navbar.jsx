import React, { useState, useEffect } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    
    if (!isOpen) {
      gsap.to(".menu-panel", {
        x: 0,
        duration: 1.2,
        ease: "expo.inOut",
        stagger: 0.1
      });
      gsap.fromTo(".menu-link", 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.5, stagger: 0.1 }
      );
    } else {
      gsap.to(".menu-panel", {
        x: "100%",
        duration: 1,
        ease: "expo.inOut",
        stagger: -0.05
      });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-[2000] mix-blend-difference">
        <div className="flex flex-col">
          <span className="font-jungle text-4xl text-jungle-accent tracking-tighter cursor-pointer">TROPICA</span>
        </div>
        
        <div className="flex items-center gap-8">
          <span className="hidden md:block text-white uppercase tracking-[0.4em] text-[10px] font-bold">Explore</span>
          <button 
            onClick={toggleMenu}
            className="group flex flex-col gap-2 p-2 cursor-pointer"
          >
            <div className={`w-10 h-0.5 bg-white transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
            <div className={`w-10 h-0.5 bg-white transition-all duration-500 ${isOpen ? 'opacity-0' : ''}`} />
            <div className={`w-10 h-0.5 bg-white transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[1900] pointer-events-none ${isOpen ? 'pointer-events-auto' : ''}`}>
        <div className="flex h-full w-full">
          {[1, 2, 3, 4].map((panel) => (
            <div 
              key={panel}
              className="menu-panel flex-1 bg-jungle-deep translate-x-full border-l border-white/5"
            />
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-8 text-center">
            {['Home', 'Expeditions', 'Conservation', 'About'].map((item, i) => (
              <div key={item} className="overflow-hidden">
                <a 
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenu();
                    const el = document.getElementById(item.toLowerCase());
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="menu-link block font-jungle text-7xl md:text-9xl text-white hover:text-jungle-accent transition-colors duration-500"
                >
                  <span className="text-jungle-accent/20 mr-4 text-4xl md:text-6xl italic font-dancing">0{i+1}</span>
                  {item}
                </a>
              </div>
            ))}
            
            <button 
              onClick={toggleMenu}
              className="menu-link mt-12 px-12 py-4 border border-white/20 rounded-full text-white uppercase tracking-[0.5em] text-xs hover:bg-white hover:text-jungle-deep transition-all duration-500"
            >
              Return to Wild
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-12 menu-link opacity-0 flex gap-8">
          {['Instagram', 'Twitter', 'Vimeo'].map(social => (
            <a key={social} href="#" className="text-jungle-accent/50 text-[10px] uppercase tracking-widest hover:text-white transition-colors">{social}</a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
