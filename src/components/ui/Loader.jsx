import { useProgress } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Loader() {
  const { progress } = useProgress();
  const loaderRef = useRef(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (progress === 100 && !isFinished) {
      gsap.to(loaderRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.8,
        ease: "power4.inOut",
        delay: 0.5,
        onComplete: () => setIsFinished(true)
      });
    }
  }, [progress, isFinished]);

  if (isFinished) return null;

  return (
    <div 
      ref={loaderRef} 
      className="fixed inset-0 z-[150] bg-[#080808] flex items-center justify-center text-[#F5F5F0]"
    >
      <div className="font-display text-[15vw] leading-none opacity-80 mix-blend-difference">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
