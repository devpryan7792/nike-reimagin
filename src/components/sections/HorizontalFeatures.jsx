import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalFeatures() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  useGSAP(() => {
    const panels = gsap.utils.toArray('.feature-panel');
    
    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        // Wait until it reaches the middle of the screen to start pinning and scrolling horizontally
        start: 'top top',
        end: () => `+=${containerRef.current.offsetWidth * 2}`,
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#080808] z-10 pointer-events-none mix-blend-difference">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ background: 'linear-gradient(to right, transparent, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, transparent)' }} />
      
      <div ref={wrapperRef} className="flex h-full w-[300vw] relative z-10">
        
        {/* Panel 1 */}
        <div className="feature-panel w-[100vw] h-full flex flex-col justify-center px-8 lg:px-24">
          <div className="w-1/2">
            <h2 className="font-display text-[8vw] leading-[0.8] mb-8 text-[#F5F5F0]">BUILT DIFFERENT</h2>
            <div className="flex flex-col gap-4 font-mono text-sm tracking-widest text-[#F5F5F0]/70">
              <div className="flex justify-between border-b border-[#F5F5F0]/20 pb-4">
                <span>UPPER</span>
                <span className="text-right">Full-grain leather</span>
              </div>
              <div className="flex justify-between border-b border-[#F5F5F0]/20 pb-4">
                <span>SOLE</span>
                <span className="text-right">Vulcanized rubber</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2 */}
        <div className="feature-panel w-[100vw] h-full flex flex-col items-center justify-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[40vw] leading-none opacity-5 select-none tracking-tighter w-full text-center">
            02
          </div>
          <div className="w-full max-w-lg text-center relative z-10">
            <h2 className="font-display text-[6vw] leading-[0.8] mb-6">FEELS LIKE NOTHING</h2>
            <p className="font-body text-xl font-light text-[#F5F5F0]/70 leading-relaxed">
              Every step is cushioned by our proprietary air-sole unit. Engineered for all-day comfort without sacrificing the raw, street-ready silhouette.
            </p>
          </div>
        </div>

        {/* Panel 3 */}
        <div className="feature-panel w-[100vw] h-full flex flex-col justify-center items-end px-8 lg:px-24 relative">
          <div className="absolute left-0 bottom-0 font-display text-[35vw] leading-none opacity-[0.03] select-none tracking-tighter">
            1982
          </div>
          <div className="w-1/2 text-right relative z-10">
            <h2 className="font-display text-[8vw] leading-[0.8] mb-8">MADE TO LAST</h2>
            <p className="font-body text-xl font-light text-[#F5F5F0]/70 leading-relaxed max-w-md ml-auto">
              A heritage design that refuses to age. The lines are iconic. The materials are premium. Built not just to be worn, but to be lived in.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
