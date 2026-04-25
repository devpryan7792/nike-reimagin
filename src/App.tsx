import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { Loader } from './components/ui/Loader';
import { SneakerCanvas } from './components/Canvas/SneakerCanvas';
import { Hero } from './components/sections/Hero';
import { ScrollRotate } from './components/sections/ScrollRotate';
import { VariantPicker } from './components/sections/VariantPicker';
import { HorizontalFeatures } from './components/sections/HorizontalFeatures';
import { CtaFooter } from './components/sections/CtaFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Lenis smooth scroll setup
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      <CustomCursor />
      <Loader />
      <Navbar />
      
      {/* 3D Canvas fixed in background */}
      <SneakerCanvas />

      {/* Main scrolling content */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <ScrollRotate />
        <VariantPicker />
        <HorizontalFeatures />
        <CtaFooter />
      </main>
    </>
  );
}
