import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Hero = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const entryTl = gsap.timeline({
        defaults: { ease: "expo.out" }
      });

      entryTl
        .set([".leaf-left", ".leaf-right", titleRef.current], { opacity: 0 })
        .fromTo(".leaf-left", 
          { x: -200, rotate: -10, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, duration: 2 }
        )
        .fromTo(".leaf-right", 
          { x: 200, rotate: 10, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, duration: 2 }, 0
        )
        .fromTo(titleRef.current, 
          { scale: 0.8, opacity: 0, y: 50 },
          { scale: 1, opacity: 1, y: 0, duration: 2.5 }, 0.5
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      scrollTl
        .to(".leaf-left", { x: -1000, rotate: -30, opacity: 0 }, 0)
        .to(".leaf-right", { x: 1000, rotate: 30, opacity: 0 }, 0)
        .to(".small-leaf", { 
          y: -500, 
          rotate: 360, 
          opacity: 0, 
          stagger: { amount: 0.5, from: "random" } 
        }, 0)
        .to(titleRef.current, { scale: 1.2, opacity: 0, y: -100 }, 0.1);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section ref={sectionRef} className="h-screen w-full relative overflow-hidden flex justify-center items-center bg-jungle-deep z-10">
        <div className="absolute top-0 left-0 w-full h-full z-5 pointer-events-none">
          <svg className="w-full h-full block" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
            <defs>
              <g id="leaf-path-1">
                <path d="M856.54,139.6c29.4-45,44.59-93.71,35.74-139.6a2535.55,2535.55,0,0,0-202.6,153.64h0q-7,5.85-13.85,11.75c-2.84,2.42-5.67,4.87-8.5,7.3l-5.17,4.46q-6,5.21-11.94,10.43l-.79.69C483.62,333.93,343.07,497.09,234.55,669.66l-.25.4q-4.43,7-8.77,14.1c-.28.44-.55.88-.82,1.33q-4.17,6.75-8.26,13.53c-.37.62-.74,1.24-1.12,1.86-2.65,4.41-5.3,8.83-7.91,13.25l-1.19,2c-2.6,4.42-5.2,8.84-7.76,13.27l-.95,1.65q-16.89,29.25-32.55,58.8l-.24.45c-1.89,3.56-3.74,7.13-5.6,10.71q-1.4,2.65-2.78,5.32-2.41,4.68-4.79,9.37c-1.13,2.23-2.28,4.47-3.4,6.7-1.47,2.91-2.91,5.82-4.36,8.73-1.22,2.47-2.45,4.94-3.66,7.41q-2,4.16-4,8.32c-1.27,2.62-2.54,5.24-3.79,7.87s-2.54,5.34-3.8,8-2.59,5.5-3.87,8.25q-1.8,3.87-3.58,7.74-2,4.29-3.91,8.59l-3.37,7.48q-2,4.5-4,9c-1,2.38-2.1,4.76-3.13,7.14-1.38,3.19-2.74,6.38-4.11,9.57-.93,2.2-1.88,4.41-2.81,6.61-1.51,3.58-3,7.17-4.47,10.75-.76,1.83-1.52,3.65-2.27,5.48q-3.32,8.11-6.55,16.26c-35.4,92.46-83.09,233.3-86.19,242.46h0l-.14.41,0,.06,29.63-3.62,0-.07c.92-3.37,37.92-138.06,81.05-254.12,34.94-13.7,79.49-7.33,117.91-22.91l2.32-1,2.3-1h0c1.22-.57,2.42-1.15,3.62-1.75,27.09-13.33,47.13-33.23,62.33-55.7,21-13.54,39.61-29.29,53.87-47.3,33.44-42.14,41.3-94.14,83.57-131.57,35.12-31.09,88.87-47.07,119.19-81A103.53,103.53,0,0,0,578.58,561l.41-.28c1-.69,2.08-1.39,3.12-2.09l.49-.33.77-.54.5-.33h0q4.82-3.35,9.38-6.9h0c.92-.72,1.83-1.45,2.73-2.18l1.25-1c.82-.68,1.63-1.36,2.43-2,.47-.39.93-.79,1.38-1.19h0l.09-.08c.75-.65,1.5-1.3,2.23-2q1.67-1.52,3.28-3.07c.52-.49,1-1,1.52-1.5.73-.71,1.45-1.43,2.15-2.16.47-.48.94-1,1.4-1.47.79-.83,1.56-1.68,2.33-2.53.34-.38.69-.76,1-1.15q1.71-1.94,3.33-3.93c17.87-22,25.27-45.93,29.33-70.54,0-.24.08-.47.11-.71.27-1.61.52-3.22.75-4.84l.06-.37h0c.24-1.66.46-3.33.68-5h0s0-.06,0-.09c.6-4.59,1.12-9.19,1.6-13.8h0c.11-1.1.22-2.2.34-3.3h0c.76-7.35,1.45-14.72,2.28-22.09h0q.69-6.19,1.54-12.38h0c.52-3.72,1.09-7.43,1.74-11.14h0c.06-.37.14-.74.21-1.12h0c1-5.38,2.13-10.73,3.53-16,31.8-20.33,67.74-38.15,91.46-64.23,22.73-25,31.11-53.8,36-83.39,8.17-7.2,16.08-14.55,23.47-22.11,1.05-1.08,2.08-2.17,3.11-3.26q6.21-6.48,12.08-13.2L798.06,149.8c.83-4.05,1.74-8.08,2.78-12.08q20.42,11.61,41.61,21.76,4.5-5.91,8.7-11.93L823,109.14A207.92,207.92,0,0,0,856.54,139.6Z" />
              </g>
              <g id="leaf-path-2">
                <path d="M1704.67,1212.2c.35,1.23.66,2.36.95,3.39,0,.12.07.24.1.36.27,1,.51,1.84.73,2.61l0,.16c.22.76.4,1.43.56,2l.09.33c.13.47.24.86.32,1.16l0,.2c.07.24.11.4.13.48l0,.06,29.63,3.61,0-.1a3.67,3.67,0,0,0-.12-.37c-1.59-4.71-14.9-44-32.28-93.74h0c-16.5-47.18-36.65-103.69-53.89-148.72l0-.05,0,0q-6-15.15-12.35-30.24l-.38-.9q-2.82-6.74-5.73-13.44l-1-2.47q-2.82-6.49-5.69-13c-.41-1-.83-1.89-1.25-2.83q-2.88-6.48-5.82-12.93l-1.23-2.7q-3-6.61-6.1-13.2l-1-2.2q-3.22-6.88-6.52-13.74l-.63-1.31C1448.82,553.83,1182.92,254.54,845.13,24c-8.86,45.89,6.33,94.6,35.74,139.6a207.92,207.92,0,0,0,33.59-30.46l-28.21,38.44q4.2,6,8.71,11.93,21.19-10.14,41.6-21.76c1,4,2,8,2.79,12.1l-28.64,28.86q3,3.47,6.14,6.86h0c.56.61,1.11,1.23,1.68,1.84v0c1.08,1.17,2.17,2.32,3.27,3.47h0c1.36,1.43,2.7,2.88,4.09,4.3,7.38,7.56,15.3,14.92,23.48,22.12,4.93,29.58,13.31,58.33,36,83.34,23.7,26.08,59.64,43.89,91.46,64.23l.21.8c0,.17.09.33.13.5.18.68.34,1.35.51,2,.07.3.15.6.22.9.15.61.29,1.22.43,1.82.08.38.17.77.26,1.15l.36,1.64c.09.46.19.91.29,1.37l.3,1.46c.11.55.21,1.1.32,1.65.08.39.16.79.23,1.19s.19,1,.29,1.56h-.06c.07.38.15.75.22,1.12l0,0,0,.2c.65,3.64,1.21,7.29,1.71,10.95l0,0c.54,4.12,1.08,8.25,1.54,12.38l0-.05c.82,7.37,1.52,14.76,2.27,22.12h0c.11,1.1.22,2.2.34,3.3l0-.06.6,5.55,0,0q.45,4.2,1,8.37l0-.05q.33,2.5.69,5l0,0q.81,5.71,1.88,11.39l0,0c3.84,20.5,10.39,40.44,23.82,59.14h0c1.44,2,3,4,4.57,6a145.58,145.58,0,0,0,17.32,17.82h0l.07.06a203.52,203.52,0,0,0,22.46,16.88,103.55,103.55,0,0,0,22.63,41.44c30.32,33.93,84.07,49.91,119.19,81,42.28,37.43,50.14,89.38,83.54,131.57,14.25,18,32.86,33.73,53.82,47.27,15.22,22.51,35.31,42.44,62.46,55.78q1.76.89,3.54,1.71c2.3,1.06,4.62,2,7,2.92,37.89,14.41,81.36,8.57,115.59,22,36.34,97.79,68.32,208.81,78,243.36Z" />
              </g>
            </defs>
            <use xlinkHref="#leaf-path-1" className="leaf-left st-green-mid" x="-300" y="0" />
            <use xlinkHref="#leaf-path-2" className="leaf-left st-green-dark" x="-500" y="400" transform="scale(1.2)" />
            <use xlinkHref="#leaf-path-1" className="leaf-right st-green-light" x="1200" y="100" />
            <use xlinkHref="#leaf-path-2" className="leaf-right st-accent" x="1400" y="500" transform="scale(1.5)" />
            
            <use xlinkHref="#leaf-path-1" className="small-leaf st-green-dark" x="200" y="200" transform="scale(0.3)"/>
            <use xlinkHref="#leaf-path-2" className="small-leaf st-green-mid" x="1400" y="100" transform="scale(0.4)"/>
            <use xlinkHref="#leaf-path-1" className="small-leaf st-green-light" x="800" y="600" transform="scale(0.2)"/>
          </svg>
        </div>
        <div ref={titleRef} className="absolute inset-0 flex flex-col justify-center items-center z-10 px-6">
          <span className="text-jungle-accent uppercase tracking-[1em] text-[10px] md:text-xs mb-6 opacity-60">Professional Showcase</span>
          <h2 className="font-jungle text-[clamp(4rem,18vw,12rem)] text-white m-0 leading-[0.8] text-center">
            TROPICA <br />
            <span className="text-jungle-accent">ARCHIVES</span>
          </h2>
          <p className="max-w-2xl text-center font-inter text-[clamp(0.8rem,1.5vw,1.2rem)] text-white/60 mt-12 leading-relaxed tracking-wide">
            A curated digital exploration through the world's most endangered ecosystems. 
            Blending high-fidelity photography with immersive cinematic storytelling.
          </p>
          
          <div className="flex gap-6 mt-16">
            <button 
              onClick={() => {
                const el = document.getElementById('explore');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-4 bg-jungle-accent text-jungle-deep uppercase tracking-[0.3em] text-[10px] font-bold hover:scale-105 transition-transform duration-500"
            >
              Explore Projects
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('about');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-4 border border-white/20 text-white uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-white hover:text-jungle-deep transition-all duration-500"
            >
              The Vision
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
