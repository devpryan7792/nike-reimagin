import { useGLTF } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';
import gsap from 'gsap';

export function SneakerModel() {
  const { scene } = useGLTF('/sneaker.glb');
  const ref = useRef();
  const { color, rotationY, shoeY, shoeScale, shoeOpacity } = useStore();

  // Apply color variant to all meshes
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        
        // Use GSAP to animate the color change
        const targetColor = new THREE.Color(color);
        gsap.to(child.material.color, {
          r: targetColor.r,
          g: targetColor.g,
          b: targetColor.b,
          duration: 0.6,
          ease: "power2.out"
        });
      }
    });

    // Little celebration spin on color change
    gsap.to(rotationY, {
      current: '+=0.8',
      duration: 0.8,
      ease: 'power2.out'
    });
  }, [color, scene]);

  // Read scroll-driven values from store
  useFrame(() => {
    if (ref.current) {
      if (window.scrollY < 50) {
        rotationY.current += 0.003;
      }
      ref.current.rotation.y = rotationY.current;
      ref.current.position.y = shoeY.current;
      ref.current.scale.setScalar(shoeScale.current);
      
      // Update opacity for materials if shoeOpacity < 1 (for CTA fade out)
      if (shoeOpacity.current < 1) {
        scene.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.transparent = true;
            child.material.opacity = shoeOpacity.current;
          }
        });
      } else {
        scene.traverse((child) => {
          if (child.isMesh && child.material && child.material.transparent) {
            child.material.transparent = false;
            child.material.opacity = 1;
          }
        });
      }
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      position={[0, -0.5, 0]}
    />
  );
}

useGLTF.preload('/sneaker.glb');
