import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Conservation = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text Reveal Animation
      gsap.from(".conservation-text", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });

      // 2. Stats Counter Animation
      const stats = statsRef.current.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const value = parseInt(stat.innerText.replace(/[^0-9]/g, ''));
        gsap.from(stat, {
          textContent: 0,
          duration: 3,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: stat,
            start: "top 90%",
          },
          onUpdate: function() {
            // Re-add the '+' or 'K+' suffix if needed
            if (stat.innerText.includes('K')) {
              stat.innerText = Math.floor(this.targets()[0].textContent) + 'K+';
            } else {
              stat.innerText = Math.floor(this.targets()[0].textContent);
            }
          }
        });
      });

      // 3. Mindblowing 3D Floating Image Animation
      gsap.fromTo(imageRef.current, 
        { rotateY: -30, rotateX: 10, scale: 0.8, x: 200, opacity: 0 },
        { 
          rotateY: 10, 
          rotateX: -5, 
          scale: 1, 
          x: 0, 
          opacity: 1,
          duration: 2.5,
          ease: "expo.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1
          }
        }
      );

      // Subtle floating hover effect
      gsap.to(imageRef.current, {
        y: -30,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="conservation" className="py-[30vh] px-[5vw] bg-jungle-deep relative overflow-hidden flex flex-col items-center">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-jungle-green/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div className="space-y-16">
          <div className="space-y-6">
            <span className="conservation-text inline-block text-jungle-green uppercase tracking-[0.6em] text-sm font-inter">Our Mission</span>
            <h2 className="conservation-text text-[clamp(3.5rem,8vw,6rem)] text-white font-righteous leading-[0.9] uppercase m-0">
              Preserving the <br /> 
              <span className="text-jungle-green italic font-dancing normal-case">Emerald Breath</span>
            </h2>
          </div>
          
          <p className="conservation-text text-jungle-accent/70 text-xl md:text-2xl leading-relaxed font-inter font-light max-w-xl">
            We believe that technology should serve nature, not replace it. TROPICA dedicates 15% of all digital proceeds to reforestation projects across the Amazon Basin and the Congo Rainforest.
          </p>
          
          <div ref={statsRef} className="grid grid-cols-2 gap-12 pt-8">
            <div className="conservation-text space-y-2">
              <span className="stat-number text-6xl md:text-8xl text-white font-righteous block">12K+</span>
              <p className="text-jungle-green text-xs uppercase tracking-[0.4em] font-righteous">Hectares Protected</p>
            </div>
            <div className="conservation-text space-y-2">
              <span className="stat-number text-6xl md:text-8xl text-white font-righteous block">450</span>
              <p className="text-jungle-green text-xs uppercase tracking-[0.4em] font-righteous">Species Monitored</p>
            </div>
          </div>
        </div>
        
        <div className="relative perspective-[2000px]">
          <div 
            ref={imageRef}
            className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] transform-gpu preserve-3d group"
          >
            <img 
              src="https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=2000" 
              alt="Wildlife Conservation - Orangutan" 
              className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
            />
            {/* Glassmorphism Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-jungle-deep/80 to-transparent" />
            <div className="absolute bottom-12 left-12 right-12 p-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl transform-gpu translate-z-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <p className="text-white text-sm font-inter font-light leading-relaxed">
                "In every walk with nature, one receives far more than he seeks." — Amazon Field Archive
              </p>
            </div>
          </div>
          
          {/* Decorative floating element */}
          <div className="absolute -top-12 -right-12 w-48 h-48 border border-jungle-green/20 rounded-full animate-spin-slow pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default Conservation;
