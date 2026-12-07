import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createStudioEnvironment } from './createStudioEnvironment';
import { StudioParticles } from './StudioParticles';

export interface ExhibitPlacement {
  index: number;
  position: [number, number, number];
  cameraOffset: [number, number, number];
}

export const EXHIBIT_PLACEMENTS: ExhibitPlacement[] = [
  { index: 0, position: [-6.8, 0.75, 1.8], cameraOffset: [-0.6, 1.2, 4.3] },
  { index: 1, position: [-3.6, 1.0, -0.8], cameraOffset: [-0.6, 1.2, 4.3] },
  { index: 2, position: [0, 1.15, -2.0], cameraOffset: [-0.6, 1.2, 4.4] },
  { index: 3, position: [3.6, 1.0, -0.8], cameraOffset: [-0.6, 1.2, 4.3] },
  { index: 4, position: [6.8, 0.75, 1.8], cameraOffset: [-0.6, 1.2, 4.3] },
];

interface DigitalUniverseSceneProps {
  dpr: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  isPageVisible: boolean;
  activeExhibit: number | null;
  onSelectExhibit: (index: number) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onReady?: () => void;
}

function MonumentalPortal({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const coreArtifactRef = useRef<THREE.Mesh>(null);
  const haloRingRef = useRef<THREE.Mesh>(null);

  const graphiteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0c1018'),
        metalness: 0.85,
        roughness: 0.24,
        envMapIntensity: 1.5,
      }),
    []
  );

  const chromeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#dce6f5'),
        metalness: 1.0,
        roughness: 0.05,
        clearcoat: 1.0,
        envMapIntensity: 2.3,
      }),
    []
  );

  const blueLineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#4da6ff'),
        emissive: new THREE.Color('#1e6bff'),
        emissiveIntensity: 2.1,
        roughness: 0.2,
      }),
    []
  );

  useEffect(() => {
    return () => {
      graphiteMat.dispose();
      chromeMat.dispose();
      blueLineMat.dispose();
    };
  }, [graphiteMat, chromeMat, blueLineMat]);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    const t = state.clock.elapsedTime;
    if (coreArtifactRef.current) {
      coreArtifactRef.current.rotation.y = t * 0.28;
      coreArtifactRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
      coreArtifactRef.current.position.y = 2.6 + Math.sin(t * 0.9) * 0.14;
    }
    if (haloRingRef.current) {
      haloRingRef.current.rotation.z = -t * 0.18;
      haloRingRef.current.rotation.x = 1.15 + Math.cos(t * 0.35) * 0.08;
    }
  });

  const archDepths = [0, -1.8, -3.6];

  return (
    <group position={[0, 0, -5.8]}>
      {/* Central Obsidian Plinth */}
      <mesh position={[0, 0.22, 0]} material={graphiteMat}>
        <cylinderGeometry args={[2.2, 2.55, 0.44, 48]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={blueLineMat}>
        <torusGeometry args={[2.2, 0.015, 12, 64]} />
      </mesh>

      {/* 3 Towering Monumental Arches */}
      {archDepths.map((zPos, idx) => {
        const scale = 1 - idx * 0.08;
        const h = 6.2 * scale;
        const w = 3.4 * scale;
        return (
          <group key={zPos} position={[0, 0, zPos]}>
            {/* Left Monolith Column */}
            <mesh position={[-w, h / 2, 0]} material={graphiteMat}>
              <boxGeometry args={[0.38, h, 0.42]} />
            </mesh>
            {/* Right Monolith Column */}
            <mesh position={[w, h / 2, 0]} material={graphiteMat}>
              <boxGeometry args={[0.38, h, 0.42]} />
            </mesh>
            {/* Top Arch Lintel */}
            <mesh position={[0, h, 0]} material={graphiteMat}>
              <boxGeometry args={[w * 2 + 0.38, 0.36, 0.44]} />
            </mesh>
            {/* Electric-Blue Inner Edge Strips */}
            <mesh position={[-w + 0.2, h / 2, 0.18]} material={blueLineMat}>
              <boxGeometry args={[0.025, h - 0.3, 0.025]} />
            </mesh>
            <mesh position={[w - 0.2, h / 2, 0.18]} material={blueLineMat}>
              <boxGeometry args={[0.025, h - 0.3, 0.025]} />
            </mesh>
          </group>
        );
      })}

      {/* Suspended Central Chrome Sculpture */}
      <mesh ref={coreArtifactRef} position={[0, 2.6, 0]} material={chromeMat}>
        <octahedronGeometry args={[0.92, 1]} />
      </mesh>
      <mesh ref={haloRingRef} position={[0, 2.6, 0]} material={chromeMat}>
        <torusGeometry args={[1.55, 0.028, 16, 80]} />
      </mesh>
    </group>
  );
}

function ExhibitArtifact({ index, isActive }: { index: number; isActive: boolean }) {
  const chromeColor = isActive ? '#ffffff' : '#dce8fa';
  const titaniumColor = isActive ? '#314466' : '#233048';
  const blueIntensity = isActive ? 2.6 : 1.5;

  switch (index) {
    // 01 // AI CINEMA — Widescreen Anamorphic Frame + Aperture Ring
    case 0:
      return (
        <group>
          <mesh>
            <boxGeometry args={[1.05, 0.62, 0.08]} />
            <meshStandardMaterial color={titaniumColor} metalness={0.78} roughness={0.25} envMapIntensity={2.0} />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <torusGeometry args={[0.24, 0.045, 20, 48]} />
            <meshPhysicalMaterial color={chromeColor} metalness={1} roughness={0.05} clearcoat={1} envMapIntensity={2.4} />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <torusGeometry args={[0.14, 0.015, 12, 36]} />
            <meshStandardMaterial color="#4da6ff" emissive="#1e6bff" emissiveIntensity={blueIntensity} />
          </mesh>
        </group>
      );

    // 02 // COMMERCIAL VIDEO — Stepped Architectural Monolith + Light Blade
    case 1:
      return (
        <group>
          <mesh position={[-0.14, 0, 0]}>
            <boxGeometry args={[0.32, 0.88, 0.32]} />
            <meshPhysicalMaterial color={chromeColor} metalness={1} roughness={0.06} clearcoat={1} envMapIntensity={2.3} />
          </mesh>
          <mesh position={[0.18, -0.14, 0.08]}>
            <boxGeometry args={[0.26, 0.58, 0.26]} />
            <meshStandardMaterial color={titaniumColor} metalness={0.78} roughness={0.25} envMapIntensity={2.0} />
          </mesh>
          <mesh position={[0.02, 0.12, 0.2]}>
            <boxGeometry args={[0.68, 0.03, 0.03]} />
            <meshStandardMaterial color="#4da6ff" emissive="#1e6bff" emissiveIntensity={blueIntensity} />
          </mesh>
        </group>
      );

    // 03 // 3D & CGI — Liquid-Chrome Torus Knot + Orbiting Ring
    case 2:
      return (
        <group>
          <mesh>
            <torusKnotGeometry args={[0.34, 0.1, 128, 24, 2, 3]} />
            <meshPhysicalMaterial color={chromeColor} metalness={1} roughness={0.04} clearcoat={1} envMapIntensity={2.5} />
          </mesh>
          <mesh rotation={[1.2, 0.3, 0]}>
            <torusGeometry args={[0.58, 0.015, 12, 64]} />
            <meshStandardMaterial color="#4da6ff" emissive="#1e6bff" emissiveIntensity={blueIntensity} />
          </mesh>
        </group>
      );

    // 04 // WEB EXPERIENCES — Stacked Spatial UI Layers
    case 3:
      return (
        <group rotation={[0.15, -0.3, 0]}>
          <mesh position={[0, 0, -0.16]}>
            <boxGeometry args={[0.88, 0.58, 0.04]} />
            <meshStandardMaterial color={titaniumColor} metalness={0.78} roughness={0.25} envMapIntensity={2.0} />
          </mesh>
          <mesh position={[0.06, 0.04, 0]}>
            <boxGeometry args={[0.82, 0.52, 0.035]} />
            <meshPhysicalMaterial color={chromeColor} metalness={0.92} roughness={0.08} envMapIntensity={2.3} />
          </mesh>
          <mesh position={[0.06, 0.24, 0.03]}>
            <boxGeometry args={[0.78, 0.04, 0.02]} />
            <meshStandardMaterial color="#4da6ff" emissive="#1e6bff" emissiveIntensity={blueIntensity} />
          </mesh>
          <mesh position={[0.14, -0.06, 0.14]}>
            <boxGeometry args={[0.38, 0.26, 0.03]} />
            <meshStandardMaterial color="#18243d" metalness={0.85} roughness={0.18} />
          </mesh>
        </group>
      );

    // 05 // SOCIAL CONTENT — Vertical 9:16 Device Frame + Play Core
    default:
      return (
        <group>
          <mesh>
            <boxGeometry args={[0.48, 0.86, 0.07]} />
            <meshStandardMaterial color={titaniumColor} metalness={0.78} roughness={0.25} envMapIntensity={2.0} />
          </mesh>
          <mesh position={[0, 0, 0.045]}>
            <boxGeometry args={[0.4, 0.76, 0.02]} />
            <meshPhysicalMaterial color={chromeColor} metalness={0.95} roughness={0.08} envMapIntensity={2.2} />
          </mesh>
          <mesh position={[0, 0.05, 0.08]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.14, 0.22, 3]} />
            <meshStandardMaterial color="#4da6ff" emissive="#1e6bff" emissiveIntensity={blueIntensity} />
          </mesh>
        </group>
      );
  }
}

function ExhibitPlatform({
  placement,
  isActive,
  prefersReducedMotion,
  onSelect,
}: {
  placement: ExhibitPlacement;
  isActive: boolean;
  prefersReducedMotion: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const artifactRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    const baseY = placement.position[1];

    if (groupRef.current) {
      const hoverLift = isActive ? 0.28 : hovered ? 0.14 : 0;
      const bob = prefersReducedMotion ? 0 : Math.sin(t * 0.95 + placement.index * 1.1) * 0.08;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + hoverLift + bob,
        1 - Math.exp(-6 * dt)
      );
    }

    if (artifactRef.current && !prefersReducedMotion) {
      artifactRef.current.rotation.y = t * (isActive ? 0.5 : 0.22) + placement.index * 0.6;
      artifactRef.current.rotation.x = Math.sin(t * 0.55 + placement.index) * 0.1;
    }
  });

  const rimColor = isActive ? '#6cb8ff' : hovered ? '#4da6ff' : '#1e6bff';
  const rimIntensity = isActive ? 2.8 : hovered ? 2.0 : 1.1;

  return (
    <group
      ref={groupRef}
      position={placement.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Floating Graphite Platform */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.65, 0.14, 1.65]} />
        <meshStandardMaterial color="#0b0f18" metalness={0.88} roughness={0.22} envMapIntensity={1.6} />
      </mesh>

      {/* Luminous Electric-Blue Perimeter Frame */}
      <mesh position={[0, -0.075, 0]}>
        <boxGeometry args={[1.7, 0.025, 1.7]} />
        <meshStandardMaterial
          color={rimColor}
          emissive={rimColor}
          emissiveIntensity={rimIntensity}
          roughness={0.2}
        />
      </mesh>

      {/* Architectural Brushed-Titanium Portal Frame */}
      <mesh position={[-0.86, 1.05, -0.35]}>
        <boxGeometry args={[0.08, 2.2, 0.12]} />
        <meshStandardMaterial color="#1e2a40" metalness={0.85} roughness={0.25} envMapIntensity={1.8} />
      </mesh>
      <mesh position={[0.86, 1.05, -0.35]}>
        <boxGeometry args={[0.08, 2.2, 0.12]} />
        <meshStandardMaterial color="#1e2a40" metalness={0.85} roughness={0.25} envMapIntensity={1.8} />
      </mesh>
      <mesh position={[0, 2.15, -0.35]}>
        <boxGeometry args={[1.8, 0.08, 0.12]} />
        <meshStandardMaterial color="#2c3d5c" metalness={0.9} roughness={0.2} envMapIntensity={2.0} />
      </mesh>
      <mesh position={[0, 2.09, -0.3]}>
        <boxGeometry args={[1.64, 0.02, 0.02]} />
        <meshStandardMaterial color={rimColor} emissive={rimColor} emissiveIntensity={rimIntensity} />
      </mesh>

      {/* Distinct Multi-Part Sculptural Artifact per Discipline */}
      <group ref={artifactRef} position={[0, 0.85, 0]}>
        {isActive && <pointLight position={[0, 1.1, 0.9]} intensity={3.2} distance={5} color="#8fc4ff" />}
        <ExhibitArtifact index={placement.index} isActive={isActive} />
      </group>
    </group>
  );
}

function UniverseRig({
  isMobile,
  prefersReducedMotion,
  activeExhibit,
  onSelectExhibit,
  pointerRef,
}: Omit<DigitalUniverseSceneProps, 'dpr' | 'isPageVisible'>) {
  const { gl, scene, camera } = useThree();
  const camPosRef = useRef(new THREE.Vector3(0, 3.6, isMobile ? 16.5 : 13.5));
  const lookAtRef = useRef(new THREE.Vector3(0, 1.2, -1.0));

  useEffect(() => {
    const envTex = createStudioEnvironment(gl);
    scene.environment = envTex;
    scene.background = new THREE.Color('#020306');
    scene.fog = new THREE.FogExp2('#020306', 0.036);

    return () => {
      scene.environment = null;
      scene.background = null;
      scene.fog = null;
      envTex.dispose();
    };
  }, [gl, scene]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;
    const px = prefersReducedMotion ? 0 : pointerRef.current.x;
    const py = prefersReducedMotion ? 0 : pointerRef.current.y;

    let targetPos: THREE.Vector3;
    let targetLook: THREE.Vector3;

    if (activeExhibit !== null && EXHIBIT_PLACEMENTS[activeExhibit]) {
      const ex = EXHIBIT_PLACEMENTS[activeExhibit];
      targetPos = new THREE.Vector3(
        ex.position[0] + ex.cameraOffset[0] + px * 0.25,
        ex.position[1] + ex.cameraOffset[1] + py * 0.18,
        ex.position[2] + ex.cameraOffset[2]
      );
      // Offset lookAt slightly left so the sculpture is framed cleanly to the right of the HUD card
      targetLook = new THREE.Vector3(ex.position[0] - 0.65, ex.position[1] + 0.65, ex.position[2]);
    } else {
      targetPos = new THREE.Vector3(
        px * 0.65 + Math.sin(t * 0.14) * 0.35,
        (isMobile ? 4.2 : 3.4) + py * 0.35,
        isMobile ? 16.5 : 13.5
      );
      targetLook = new THREE.Vector3(0, 1.35, -3.0);
    }

    const lerpFactor = 1 - Math.exp(-3.2 * dt);
    camPosRef.current.lerp(targetPos, lerpFactor);
    lookAtRef.current.lerp(targetLook, lerpFactor);

    camera.position.copy(camPosRef.current);
    camera.lookAt(lookAtRef.current);
  });

  return (
    <>
      <ambientLight intensity={0.22} color="#0c172e" />
      <directionalLight position={[6, 11, 7]} intensity={2.9} color="#ffffff" />
      <spotLight position={[0, 9, -6]} angle={0.85} penumbra={0.8} intensity={26} distance={28} color="#1e6bff" />
      <pointLight position={[-7, 3, 4]} intensity={4} distance={20} color="#cfe2ff" />

      {/* Reflective Obsidian Museum Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -1]}>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#030408" metalness={0.92} roughness={0.14} envMapIntensity={1.45} />
      </mesh>
      <gridHelper args={[44, 44, '#1e6bff', '#0f1626']} position={[0, 0.005, -1]} />

      <MonumentalPortal prefersReducedMotion={prefersReducedMotion} />

      {EXHIBIT_PLACEMENTS.map((placement) => (
        <ExhibitPlatform
          key={placement.index}
          placement={placement}
          isActive={activeExhibit === placement.index}
          prefersReducedMotion={prefersReducedMotion}
          onSelect={() => onSelectExhibit(placement.index)}
        />
      ))}

      <StudioParticles isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
    </>
  );
}

export default function DigitalUniverseScene({
  dpr,
  isMobile,
  prefersReducedMotion,
  isPageVisible,
  activeExhibit,
  onSelectExhibit,
  pointerRef,
  onReady,
}: DigitalUniverseSceneProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 3.6, isMobile ? 16.5 : 13.5], fov: isMobile ? 48 : 40, near: 0.1, far: 80 }}
      frameloop={isPageVisible ? 'always' : 'never'}
      onCreated={() => onReady?.()}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      className="universe-canvas"
    >
      <UniverseRig
        isMobile={isMobile}
        prefersReducedMotion={prefersReducedMotion}
        activeExhibit={activeExhibit}
        onSelectExhibit={onSelectExhibit}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
