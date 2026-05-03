import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const linksRef = useRef(null);
  const tl = useRef(null);

  const menuItems = [
    { name: 'Expeditions', href: '#explore' },
    { name: 'Philosophy', href: '#about' },
    { name: 'Conservation', href: '#conservation' },
    { name: 'Archives', href: '#explore' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    // Select all link elements inside the container
    const links = linksRef.current.querySelectorAll('.menu-item-link');
    
    tl.current = gsap.timeline({ paused: true })
      .to(menuRef.current, { duration: 0.8, "--panel-1": "100%", ease: "power4.inOut" })
      .to(menuRef.current, { duration: 0.8, "--panel-2": "100%", ease: "power4.inOut" }, 0.1)
      .to(menuRef.current, { duration: 0.8, "--panel-3": "100%", ease: "power4.inOut" }, 0.2)
      .to(menuRef.current, { duration: 0.8, "--panel-4": "100%", ease: "power4.inOut" }, 0.3)
      .to(links, { 
        duration: 0.6, 
        opacity: 1, 
        y: 0, 
        stagger: 0.08, 
        ease: "power3.out" 
      }, "-=0.4")
      .to(linksRef.current.querySelector('.close-menu-btn'), {
        duration: 0.4,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }, "-=0.2");
  }, []);

  const toggleMenu = () => {
    if (!isOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full p-8 md:p-12 flex justify-between items-center z-[2000]">
        <div className="font-jungle text-3xl md:text-4xl text-jungle-accent mix-blend-difference z-[2002] tracking-tighter cursor-pointer">
          TROPICA
        </div>
        <button 
          onClick={toggleMenu}
          className="group flex items-center gap-4 bg-none border-none text-white font-righteous text-sm md:text-lg cursor-pointer z-[2002] uppercase tracking-[0.3em]"
        >
          <span className="hidden md:inline group-hover:text-jungle-accent transition-colors">Explore</span>
          <div className="w-12 h-12 rounded-full border border-white/20 flex flex-col justify-center items-center gap-1.5 group-hover:border-jungle-accent transition-all duration-500 bg-jungle-dark/20 backdrop-blur-sm">
            <div className={`w-6 h-px bg-white transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
            <div className={`w-6 h-px bg-white transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
          </div>
        </button>
      </nav>

      <div 
        ref={menuRef}
        className={`fixed top-0 left-0 w-full h-screen z-[2001] flex flex-col justify-center items-center bg-jungle-deep transition-all duration-0 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{
          '--panel-1': '0%',
          '--panel-2': '0%',
          '--panel-3': '0%',
          '--panel-4': '0%',
          clipPath: `polygon(
            0 0, 
            0 var(--panel-1), 
            25% var(--panel-1), 25% 0, 
            25% var(--panel-2), 
            50% var(--panel-2), 50% 0, 
            50% var(--panel-3), 
            75% var(--panel-3), 75% 0, 
            75% var(--panel-4), 
            100% var(--panel-4), 100% 0
          )`
        }}
      >
        <button 
          onClick={toggleMenu}
          className="absolute top-8 right-8 md:top-12 md:right-12 w-16 h-16 rounded-full border border-jungle-accent/20 flex justify-center items-center group hover:bg-jungle-accent transition-all duration-500 cursor-pointer"
        >
          <div className="relative w-8 h-8 flex justify-center items-center">
            <div className="absolute w-8 h-px bg-jungle-accent group-hover:bg-jungle-deep rotate-45 transition-colors" />
            <div className="absolute w-8 h-px bg-jungle-accent group-hover:bg-jungle-deep -rotate-45 transition-colors" />
          </div>
        </button>

        <div ref={linksRef} className="flex flex-col gap-6 md:gap-10 text-center">
          {menuItems.map((item, i) => (
            <a 
              key={item.name}
              href={item.href}
              onClick={toggleMenu}
              className="menu-item-link opacity-0 translate-y-12 group relative font-inter font-extralight text-5xl md:text-8xl text-jungle-accent no-underline transition-all duration-500 hover:text-white block"
            >
              <span className="absolute -left-12 top-1/2 -translate-y-1/2 text-sm font-righteous text-jungle-green opacity-0 group-hover:opacity-100 transition-opacity">0{i+1}</span>
              {item.name}
            </a>
          ))}
          
          <button 
            onClick={toggleMenu}
            className="close-menu-btn opacity-0 translate-y-8 mt-16 font-dancing text-3xl text-jungle-green/50 hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
          >
            Close Menu
          </button>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-12 text-jungle-accent/30 text-xs tracking-widest uppercase">
          <span>Est. 2026</span>
          <span>Amazon • Congo • Borneo</span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
