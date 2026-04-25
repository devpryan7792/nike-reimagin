import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useStore } from '../../store/useStore';

gsap.registerPlugin(ScrollTrigger);

export function ScrollRotate() {
  const sectionRef = useRef(null);
  const { rotationY } = useStore();

  useGSAP(() => {
    gsap.to(rotationY, {
      current: Math.PI * 2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 1.5,
      }
    });

    const labels = gsap.utils.toArray('.callout-label');
    labels.forEach((label, i) => {
      gsap.fromTo(label, 
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `${25 * (i + 1)}% center`,
            end: `${25 * (i + 1) + 15}% center`,
            scrub: true,
          }
        }
      );
    });

    // 360 text fade in
    gsap.fromTo(".bg-text-360", 
      { opacity: 0, scale: 0.8 },
      {
        opacity: 0.03,
        scale: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "10% top",
          end: "+=100%",
          scrub: true,
        }
      }
    );

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative w-full h-screen flex items-center justify-center pointer-events-none">
      <div className="bg-text-360 absolute font-display text-[40vw] leading-none opacity-0 select-none z-0 tracking-tighter">
        360°
      </div>

      {/* Callouts - positioned absolutely over the whole screen */}
      <div className="absolute inset-0 z-10 w-full h-full max-w-7xl mx-auto">
        <div className="callout-label absolute top-1/3 left-1/4 flex items-center gap-4">
          <span className="font-mono text-sm tracking-widest text-[#F5F5F0]">AIR-SOLE UNIT</span>
          <div className="h-[1px] w-16 bg-[#F5F5F0]/50" />
        </div>

        <div className="callout-label absolute top-1/2 right-1/4 flex items-center gap-4 flex-row-reverse">
          <span className="font-mono text-sm tracking-widest text-[#F5F5F0]">PERFORATED TOE BOX</span>
          <div className="h-[1px] w-16 bg-[#F5F5F0]/50" />
        </div>

        <div className="callout-label absolute bottom-1/3 left-1/4 flex items-center gap-4">
          <span className="font-mono text-sm tracking-widest text-[#F5F5F0]">PREMIUM LEATHER</span>
          <div className="h-[1px] w-16 bg-[#F5F5F0]/50" />
        </div>
      </div>
    </section>
  );
}
