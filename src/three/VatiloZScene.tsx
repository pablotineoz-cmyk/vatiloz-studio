import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createStudioEnvironment } from './createStudioEnvironment';
import { LiquidChromeSculpture } from './LiquidChromeSculpture';
import { StudioParticles } from './StudioParticles';
import { PostProcessing } from './PostProcessing';

interface VatiloZSceneProps {
  dpr: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  isPageVisible: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onReady?: () => void;
}

function StudioRig({
  isMobile,
  prefersReducedMotion,
  scrollProgressRef,
  pointerRef,
  onReady,
}: Omit<VatiloZSceneProps, 'dpr' | 'isPageVisible'>) {
  const { gl, scene, camera } = useThree();
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const smoothScrollRef = useRef(0);
  const smoothCamRef = useRef({ x: 0, y: 0, z: 5.5 });

  useEffect(() => {
    const envTexture = createStudioEnvironment(gl);
    scene.environment = envTexture;
    scene.background = new THREE.Color('#030407');
    onReady?.();

    return () => {
      scene.environment = null;
      scene.background = null;
      envTexture.dispose();
    };
  }, [gl, scene, onReady]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;

    smoothScrollRef.current = THREE.MathUtils.lerp(
      smoothScrollRef.current,
      scrollProgressRef.current,
      1 - Math.exp(-5 * dt)
    );
    const scroll = smoothScrollRef.current;

    const px = prefersReducedMotion ? 0 : pointerRef.current.x;
    const py = prefersReducedMotion ? 0 : pointerRef.current.y;

    // Subtle organic camera drift + cursor parallax + scroll approach
    const targetZ = THREE.MathUtils.lerp(isMobile ? 7.0 : 5.45, isMobile ? 6.2 : 4.72, scroll);
    const targetX = px * 0.28 + (prefersReducedMotion ? 0 : Math.sin(t * 0.25) * 0.06);
    const targetY = py * 0.18 + (prefersReducedMotion ? 0 : Math.cos(t * 0.2) * 0.05);

    smoothCamRef.current.x = THREE.MathUtils.lerp(smoothCamRef.current.x, targetX, 1 - Math.exp(-3.5 * dt));
    smoothCamRef.current.y = THREE.MathUtils.lerp(smoothCamRef.current.y, targetY, 1 - Math.exp(-3.5 * dt));
    smoothCamRef.current.z = THREE.MathUtils.lerp(smoothCamRef.current.z, targetZ, 1 - Math.exp(-4.0 * dt));

    camera.position.set(smoothCamRef.current.x, smoothCamRef.current.y, smoothCamRef.current.z);
    camera.lookAt(0, 0, 0);

    // Dynamic lighting shift on scroll
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(18, 28, scroll);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.8, 3.4, scroll);
    }
  });

  return (
    <>
      <ambientLight intensity={0.18} color="#0b1528" />

      {/* Crisp white studio key light */}
      <directionalLight
        ref={keyLightRef}
        position={[4.5, 6.0, 5.0]}
        intensity={2.8}
        color="#ffffff"
      />

      {/* Electric blue rim light carving the silhouette */}
      <spotLight
        ref={rimLightRef}
        position={[5.0, 2.5, -5.0]}
        angle={0.7}
        penumbra={0.8}
        intensity={18}
        distance={22}
        color="#1E6BFF"
      />

      {/* Secondary cool blue under-kicker */}
      <directionalLight
        position={[-4.5, -4.0, -4.5]}
        intensity={2.2}
        color="#3388ff"
      />

      {/* Silver-white architectural fill */}
      <pointLight position={[-5.0, 2.0, 4.0]} intensity={5.2} distance={18} color="#e5f0ff" />

      {/* Back-rim electric-blue separation light */}
      <pointLight position={[1.2, 0.2, -2.8]} intensity={7.5} distance={12} color="#2E8BFF" />

      <LiquidChromeSculpture
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
      />

      <StudioParticles isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />

      <PostProcessing enabled={!isMobile && !prefersReducedMotion} />
    </>
  );
}

export default function VatiloZScene({
  dpr,
  isMobile,
  prefersReducedMotion,
  isPageVisible,
  scrollProgressRef,
  pointerRef,
  onReady,
}: VatiloZSceneProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, isMobile ? 6.2 : 5.45], fov: isMobile ? 42 : 36, near: 0.1, far: 50 }}
      frameloop={isPageVisible ? 'always' : 'never'}
      onCreated={() => onReady?.()}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      className="h-full w-full pointer-events-none"
    >
      <StudioRig
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        onReady={onReady}
      />
    </Canvas>
  );
}
