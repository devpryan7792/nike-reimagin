import { Environment } from '@react-three/drei';

export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#4466ff" />
      <pointLight position={[0, -2, 3]} intensity={0.8} color="#FF4500" />
      <Environment preset="city" />
    </>
  )
}
