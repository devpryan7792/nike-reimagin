import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useStore } from '../../store/useStore';

export function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const labelRef = useRef(null);
  const { shoeY } = useStore();

  useGSAP(() => {
    // Text animation
    gsap.from(".hero-word", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",
      delay: 0.2
    });

    // Shoe float in
    gsap.from(shoeY, {
      current: -10, // Far below
      duration: 2,
      ease: "power3.out",
      delay: 0.5
    });

    // Label fade in
    gsap.from(labelRef.current, {
      opacity: 0,
      duration: 1,
      delay: 1.5,
      ease: "power2.out"
    });

    // Number fade in
    gsap.to(".hero-number", {
      opacity: 0.04,
      duration: 2,
      delay: 1,
      ease: "none"
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen flex items-center px-8 lg:px-24">
      {/* Background Number */}
      <div className="hero-number absolute bottom-0 right-0 font-display text-[30vw] leading-none opacity-0 select-none pointer-events-none translate-y-1/4">
        01
      </div>

      <div className="w-1/2 z-10">
        <div ref={labelRef} className="opacity-100 flex items-center gap-4 mb-8">
          <span className="font-mono text-sm tracking-widest text-[#FF4500]">EDITION 2025</span>
          <div className="h-[1px] w-12 bg-[#F5F5F0]/30" />
        </div>
        
        <h1 ref={textRef} className="font-display text-[12vw] leading-[0.8] tracking-tight overflow-hidden pb-4">
          <div className="hero-word translate-y-0 opacity-100">FRESH</div>
          <div className="hero-word translate-y-0 opacity-100">DROP</div>
        </h1>
        
        <div className="mt-12 h-[1px] w-full max-w-sm bg-[#F5F5F0]/20" />
        
        <div className="mt-12 font-body text-xl font-light tracking-wide">
          <p>Nike Air Max</p>
          <p className="text-[#F5F5F0]/60 mt-2">The icon. Reborn.</p>
        </div>

        <div className="mt-16 font-mono text-xs tracking-widest animate-pulse opacity-50">
          [SCROLL ↓]
        </div>
      </div>
    </section>
  );
}
