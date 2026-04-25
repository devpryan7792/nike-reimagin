import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { SneakerModel } from './SneakerModel';
import { SceneLights } from './SceneLights';

export function SneakerCanvas() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }}
        frameloop="always"
        className="touch-none"
      >
        <Suspense fallback={null}>
          <SceneLights />
          <SneakerModel />
          <ContactShadows 
            position={[0, -1.4, 0]} 
            opacity={0.5} 
            scale={10} 
            blur={2.5} 
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
