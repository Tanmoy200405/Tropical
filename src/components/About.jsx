import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      }
    });

    tl.fromTo(textRef.current, 
      { opacity: 0, y: 100, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-[40vh] px-[10vw] flex flex-col items-center justify-center bg-jungle-dark relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[20vh] bg-gradient-to-b from-transparent to-jungle-accent/30" />
      
      <div ref={textRef} className="max-w-[1400px] text-center space-y-12">
        <span className="text-jungle-green uppercase tracking-[0.8em] text-xs font-righteous">The Philosophy</span>
        <h2 className="font-righteous text-[clamp(2rem,6vw,4.5rem)] leading-[1.2] text-jungle-accent uppercase">
          A digital sanctuary where <br />
          <span className="text-white font-dancing normal-case italic">momentum meets nature</span>
        </h2>
        <p className="max-w-3xl mx-auto font-inter font-light text-xl md:text-2xl text-jungle-accent/60 leading-relaxed">
          We bridge the gap between 3D innovation and the raw, untamed power of the jungle. 
          Every scroll is an expedition through a landscape where physics and botany collide.
        </p>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-[20vh] bg-gradient-to-t from-transparent to-jungle-accent/30" />
    </section>
  );
};

export default About;
