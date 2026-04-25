import { useRef, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import gsap from 'gsap';

export function VariantPicker() {
  const { variants, activeVariant, setVariant, color } = useStore();
  const titleRef = useRef(null);

  const handleVariantClick = (index) => {
    if (activeVariant === index) return;
    
    // Animate old text out using clip-path
    gsap.to(".variant-text", {
      clipPath: 'inset(100% 0 0 0)',
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: () => {
        setVariant(index);
        // Animate new text in using clip-path
        gsap.fromTo(".variant-text", 
          { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
          { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }
    });
  };

  return (
    <section className="relative w-full h-screen flex items-center px-8 lg:px-24 pointer-events-auto">
      <div className="w-1/3 z-10 flex flex-col pt-32">
        <div className="font-mono text-sm tracking-widest text-[#F5F5F0]/60 mb-4">COLORWAY</div>
        <div className="h-[1px] w-full max-w-[200px] bg-[#F5F5F0]/20 mb-8" />
        
        <div ref={titleRef}>
          <h2 className="variant-text font-display text-[6vw] leading-[0.8] mb-6 whitespace-nowrap">
            {variants[activeVariant].name}
          </h2>
          <p className="variant-text font-body text-xl font-light italic text-[#F5F5F0]/70 mb-12">
            "Born in the dark."
          </p>
          <div className="variant-text font-mono text-2xl tracking-tight mb-12">
            $180 <span className="text-sm text-[#F5F5F0]/50">USD</span>
          </div>
        </div>

        <button 
          className="group relative overflow-hidden px-8 py-4 bg-transparent border border-[#F5F5F0] w-max"
          style={{ borderColor: color }}
        >
          <div 
            className="absolute inset-0 w-full h-full -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out"
            style={{ backgroundColor: color }}
          />
          <span className="relative z-10 font-mono text-sm tracking-widest group-hover:text-[#080808] transition-colors duration-500" style={{ color: color }}>
            [ ADD TO CART ]
          </span>
        </button>
      </div>

      <div className="absolute right-24 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-6">
        {variants.map((v, index) => (
          <button
            key={v.name}
            onClick={() => handleVariantClick(index)}
            className="flex items-center gap-4 group hover:opacity-100 transition-opacity p-2 pr-4 relative"
            style={{ opacity: activeVariant === index ? 1 : 0.4 }}
          >
            <div 
              className="w-8 h-8 rounded-full border-2 transition-all duration-300 relative z-10 bg-[#080808]"
              style={{ 
                borderColor: activeVariant === index ? v.accent : '#F5F5F0',
                transform: activeVariant === index ? 'scale(1.2)' : 'scale(1)'
              }}
            >
              <div 
                className="absolute inset-[4px] rounded-full"
                style={{ backgroundColor: v.color }}
              />
            </div>
            <span className="font-mono text-sm tracking-widest uppercase transition-transform duration-300 group-hover:translate-x-2 relative z-10">
              {v.name}
            </span>
            {activeVariant === index && (
              <div 
                className="absolute inset-0 bg-[#F5F5F0]/5 blur-md rounded-full -z-10"
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
