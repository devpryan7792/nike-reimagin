import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useStore } from '../../store/useStore';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const { color } = useStore();

  useEffect(() => {
    gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
    
    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.2, ease: "power3" });

    const moveCursor = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'button' || e.target.tagName.toLowerCase() === 'a' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center rounded-full will-change-transform mix-blend-difference"
      style={{
        width: isHovering ? '40px' : '12px',
        height: isHovering ? '40px' : '12px',
        backgroundColor: isHovering ? '#F5F5F0' : 'transparent',
        border: '1px solid #F5F5F0',
        transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease',
      }}
    >
      <span className={`text-[10px] font-bold tracking-widest text-[#080808] transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
        {/* Can put text here depending on context later */}
      </span>
    </div>
  );
}
