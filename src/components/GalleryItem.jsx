import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MathUtils } from '../utils/MathUtils';

const GalleryItem = ({ title, description, image, aspectRatio, index }) => {
  const itemRef = useRef(null);
  const innerRef = useRef(null);
  const imgRef = useRef(null);

  // Constants for the dramatic physical 3D effect
  const ry = useRef(MathUtils.getRandomFloat(-0.6, 0.6));
  const rz = useRef(MathUtils.getRandomFloat(-0.2, 0.2));
  const rotationValue = useRef(Number(MathUtils.getRandomFloat(-40, -30)));

  useEffect(() => {
    if (!itemRef.current) return;

    const ctx = gsap.context(() => {
      // 3D Card Tumble
      gsap.fromTo(innerRef.current,
        { 
          rotateX: -rotationValue.current,
          rotateY: ry.current * 30,
          rotateZ: rz.current * 15,
          z: -100
        },
        {
          rotateX: rotationValue.current,
          rotateY: -ry.current * 30,
          rotateZ: -rz.current * 15,
          z: 0,
          ease: "none",
          scrollTrigger: {
            trigger: itemRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, itemRef);

    return () => ctx.revert();
  }, []);

  const odd = index % 2 !== 0;

  return (
    <div 
      ref={itemRef} 
      className={`relative w-full perspective-[2000px] z-10
        ${odd ? 'md:translate-y-[20vh]' : ''}
      `}
    >
      <div ref={innerRef} className="flex flex-col items-center w-full transform-gpu preserve-3d">
        <div 
          className="relative w-full overflow-hidden rounded-lg shadow-[0_30px_60px_rgba(0,0,0,0.6)] z-10"
          style={{ aspectRatio }}
        >
          <img 
            src={image}
            alt={title}
            className="w-full h-full object-cover scale-110"
          />
        </div>
        
        {/* Responsive, Non-Overlapping Title */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 translate-z-[150px] w-full text-center pointer-events-none px-4">
          <h2 className="font-jungle text-[clamp(2.5rem,8vw,5.5rem)] m-0 uppercase text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] leading-tight">
            {title}
          </h2>
        </div>

        {/* Description: Positioned below with breathing room */}
        <div className="mt-16 text-center translate-z-[80px] px-6">
          <p className="font-inter font-light text-sm md:text-base text-jungle-accent/80 leading-relaxed max-w-[320px] mx-auto tracking-wide">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default GalleryItem;
