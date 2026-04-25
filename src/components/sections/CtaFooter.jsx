import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useStore } from '../../store/useStore';

gsap.registerPlugin(ScrollTrigger);

export function CtaFooter() {
  const sectionRef = useRef(null);
  const buttonRef = useRef(null);
  const { shoeScale, shoeOpacity, color } = useStore();
  const [price, setPrice] = useState(0);

  useGSAP(() => {
    // Reveal animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 60%",
      onEnter: () => {
        // Shoe explode out
        gsap.to(shoeScale, { current: 6, duration: 1.5, ease: "power4.inOut" });
        gsap.to(shoeOpacity, { current: 0, duration: 1.2, ease: "power2.in", delay: 0.2 });

        // Text slam
        gsap.fromTo(".cta-text", 
          { y: -200, opacity: 0, scale: 1.5 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "bounce.out", delay: 0.2 }
        );

        // Price counter
        const tempPrice = { val: 0 };
        gsap.to(tempPrice, {
          val: 180,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            setPrice(Math.round(tempPrice.val));
          }
        });
      },
      onLeaveBack: () => {
        gsap.to(shoeScale, { current: 2.5, duration: 1, ease: "power3.out" });
        gsap.to(shoeOpacity, { current: 1, duration: 0.5, ease: "power2.out" });
      }
    });

    // Magnetic button
    const btn = buttonRef.current;
    if (btn) {
      const handleMouseMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.4,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.3)"
        });
      };

      btn.addEventListener('mousemove', handleMouseMove);
      btn.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen flex flex-col justify-end bg-[#080808] z-20 pointer-events-auto overflow-hidden">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
        <h2 className="cta-text font-display text-[15vw] leading-[0.8] tracking-tighter text-[#F5F5F0] mb-8 opacity-0">
          GET YOURS
        </h2>
        
        <div className="flex flex-col items-center gap-8 z-10">
          <div className="font-mono text-3xl tracking-widest text-[#F5F5F0]">
            ${price} <span className="text-sm opacity-50">USD</span>
          </div>

          <button 
            ref={buttonRef}
            className="group relative overflow-hidden px-16 py-6 bg-transparent border border-[#F5F5F0]"
            style={{ borderColor: color }}
          >
            <div 
              className="absolute inset-0 w-full h-full -translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out"
              style={{ backgroundColor: color }}
            />
            <span className="relative z-10 font-mono text-xl tracking-widest group-hover:text-[#080808] transition-colors duration-500" style={{ color: color }}>
              [ SHOP NOW ]
            </span>
          </button>
        </div>
      </div>

      <footer className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 p-8 border-t border-[#F5F5F0]/10 font-mono text-xs tracking-widest text-[#F5F5F0]/50 relative z-10 bg-[#080808] mt-auto">
        <div className="flex flex-col gap-4">
          <span className="text-[#F5F5F0]">BRAND</span>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Manifesto</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Careers</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Stores</a>
        </div>
        <div className="flex flex-col gap-4 md:border-l md:border-[#F5F5F0]/10 md:pl-8">
          <span className="text-[#F5F5F0]">LINKS</span>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">FAQ</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Returns</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Shipping</a>
        </div>
        <div className="flex flex-col gap-4 md:border-l md:border-[#F5F5F0]/10 md:pl-8">
          <span className="text-[#F5F5F0]">SOCIAL</span>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">Twitter</a>
          <a href="#" className="hover:text-[#F5F5F0] transition-colors">YouTube</a>
        </div>
        <div className="md:col-span-3 pt-8 mt-8 border-t border-[#F5F5F0]/10 flex justify-between">
          <span>&copy; 2025 NK STUDIO. ALL RIGHTS RESERVED.</span>
          <span>WEBSITE BY AI</span>
        </div>
      </footer>
    </section>
  );
}
