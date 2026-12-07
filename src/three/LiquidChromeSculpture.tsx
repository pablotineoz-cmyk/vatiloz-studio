import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LiquidChromeSculptureProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const DROPLET_COUNT_DESKTOP = 18;
const DROPLET_COUNT_MOBILE = 8;

export function LiquidChromeSculpture({
  isMobile,
  prefersReducedMotion,
  scrollProgressRef,
  pointerRef,
}: LiquidChromeSculptureProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const crystalMeshRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);

  const shaderUniformsRef = useRef({
    uTime: { value: 0 },
    uMorph: { value: 1.0 },
    uScroll: { value: 0 },
    uFresnelColor: { value: new THREE.Color('#1E6BFF') },
    uFresnelHighlight: { value: new THREE.Color('#6CB8FF') },
  });

  // Primary organic liquid-chrome torus-knot geometry
  const coreGeometry = useMemo(() => {
    const tubularSegments = isMobile ? 128 : 240;
    const radialSegments = isMobile ? 28 : 48;
    return new THREE.TorusKnotGeometry(1.02, 0.34, tubularSegments, radialSegments, 2, 3);
  }, [isMobile]);

  // Interlocking crystal-chrome ribbon geometry
  const crystalGeometry = useMemo(() => {
    const tubularSegments = isMobile ? 110 : 200;
    const radialSegments = isMobile ? 16 : 28;
    return new THREE.TorusKnotGeometry(1.18, 0.072, tubularSegments, radialSegments, 3, 5);
  }, [isMobile]);

  // Orbital rings
  const ringGeometryA = useMemo(
    () => new THREE.TorusGeometry(2.05, 0.0055, 12, isMobile ? 72 : 128),
    [isMobile]
  );
  const ringGeometryB = useMemo(
    () => new THREE.TorusGeometry(2.38, 0.004, 12, isMobile ? 72 : 128),
    [isMobile]
  );

  // Satellite droplet geometry
  const dropletGeometry = useMemo(() => new THREE.IcosahedronGeometry(0.055, 2), []);

  // Liquid-chrome MeshPhysicalMaterial with custom GLSL organic morph + Fresnel rim
  const coreMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef4ff'),
      metalness: 0.98,
      roughness: 0.055,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      iridescence: 0.35,
      iridescenceIOR: 1.45,
      envMapIntensity: 2.8,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shaderUniformsRef.current.uTime;
      shader.uniforms.uMorph = shaderUniformsRef.current.uMorph;
      shader.uniforms.uScroll = shaderUniformsRef.current.uScroll;
      shader.uniforms.uFresnelColor = shaderUniformsRef.current.uFresnelColor;
      shader.uniforms.uFresnelHighlight = shaderUniformsRef.current.uFresnelHighlight;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uTime;
          uniform float uMorph;
          uniform float uScroll;

          float liquidWave(vec3 p, float t) {
            float w1 = sin(p.x * 2.6 + t * 0.85) * cos(p.y * 2.3 - t * 0.65);
            float w2 = sin(p.z * 3.1 + t * 0.72) * 0.55;
            float w3 = cos((p.x + p.y + p.z) * 1.9 - t * 0.5) * 0.45;
            return (w1 + w2 + w3) * 0.075;
          }`
        )
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
          float eps = 0.03;
          float d0 = liquidWave(position, uTime) * uMorph;
          float dx = liquidWave(position + vec3(eps, 0.0, 0.0), uTime) * uMorph;
          float dy = liquidWave(position + vec3(0.0, eps, 0.0), uTime) * uMorph;
          float dz = liquidWave(position + vec3(0.0, 0.0, eps), uTime) * uMorph;
          vec3 grad = vec3(dx - d0, dy - d0, dz - d0) / eps;
          objectNormal = normalize(objectNormal - grad * 0.42);`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float disp = liquidWave(position, uTime) * uMorph;
          // Subtle scroll-driven sculptural expansion
          float scrollRipple = sin(position.y * 4.0 + uTime * 0.4) * uScroll * 0.04;
          transformed += normal * (disp + scrollRipple);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uTime;
          uniform float uScroll;
          uniform vec3 uFresnelColor;
          uniform vec3 uFresnelHighlight;`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          vec3 viewDirFrag = normalize(vViewPosition);
          float fresnelTerm = pow(1.0 - clamp(abs(dot(normal, viewDirFrag)), 0.0, 1.0), 2.35);
          float pulse = 0.88 + 0.12 * sin(uTime * 0.9);
          vec3 fresnelMix = mix(uFresnelColor, uFresnelHighlight, fresnelTerm * 0.72);
          totalEmissiveRadiance += fresnelMix * fresnelTerm * (1.42 + uScroll * 0.35) * pulse;`
        );
    };

    mat.customProgramCacheKey = () => 'vatiloz-liquid-chrome-v1';
    return mat;
  }, []);

  // Translucent dark-crystal / chrome-glass interlocking ribbon
  const crystalMaterial = useMemo(() => {
    if (isMobile) {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#6ba6ff'),
        metalness: 0.75,
        roughness: 0.06,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.52,
        envMapIntensity: 2.2,
      });
    }
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#9fc8ff'),
      metalness: 0.12,
      roughness: 0.04,
      transmission: 0.82,
      ior: 1.58,
      thickness: 0.65,
      iridescence: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.6,
    });
  }, [isMobile]);

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#9ec4ff'),
        metalness: 0.95,
        roughness: 0.15,
        emissive: new THREE.Color('#1E6BFF'),
        emissiveIntensity: 0.45,
        envMapIntensity: 1.8,
      }),
    []
  );

  const dropletMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#e5eeff'),
        metalness: 1.0,
        roughness: 0.03,
        clearcoat: 1.0,
        envMapIntensity: 2.4,
      }),
    []
  );

  const dropletCount = isMobile ? DROPLET_COUNT_MOBILE : DROPLET_COUNT_DESKTOP;

  const dropletSeeds = useMemo(() => {
    return Array.from({ length: dropletCount }, (_, i) => {
      const angle = (i / dropletCount) * Math.PI * 2;
      return {
        radius: 1.75 + (i % 5) * 0.22,
        speed: 0.16 + (i % 4) * 0.055,
        phase: angle,
        yAmp: 0.35 + (i % 3) * 0.25,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.25 + (i % 4) * 0.14),
        scale: 0.45 + (i % 4) * 0.22,
      };
    });
  }, [dropletCount]);

  const dummyObj = useMemo(() => new THREE.Object3D(), []);
  const smoothScrollRef = useRef(0);
  const smoothPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      coreGeometry.dispose();
      crystalGeometry.dispose();
      ringGeometryA.dispose();
      ringGeometryB.dispose();
      dropletGeometry.dispose();
      coreMaterial.dispose();
      crystalMaterial.dispose();
      ringMaterial.dispose();
      dropletMaterial.dispose();
    };
  }, [
    coreGeometry,
    crystalGeometry,
    ringGeometryA,
    ringGeometryB,
    dropletGeometry,
    coreMaterial,
    crystalMaterial,
    ringMaterial,
    dropletMaterial,
  ]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = prefersReducedMotion ? 0 : state.clock.elapsedTime;

    // Smoothly damp scroll and pointer
    const targetScroll = scrollProgressRef.current;
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, targetScroll, 1 - Math.exp(-5 * dt));
    const scroll = smoothScrollRef.current;

    const targetPx = prefersReducedMotion ? 0 : pointerRef.current.x;
    const targetPy = prefersReducedMotion ? 0 : pointerRef.current.y;
    smoothPointerRef.current.x = THREE.MathUtils.lerp(smoothPointerRef.current.x, targetPx, 1 - Math.exp(-4 * dt));
    smoothPointerRef.current.y = THREE.MathUtils.lerp(smoothPointerRef.current.y, targetPy, 1 - Math.exp(-4 * dt));

    shaderUniformsRef.current.uTime.value = t;
    shaderUniformsRef.current.uMorph.value = prefersReducedMotion ? 0.25 : 1.0;
    shaderUniformsRef.current.uScroll.value = scroll;

    if (rootGroupRef.current) {
      // Hero position: clean right-side presence without touching navbar or headline
      const baseHeroX = isMobile ? 0 : 1.58;
      const baseHeroY = isMobile ? 1.32 : -0.18;

      // On scroll into Portfolio: glide laterally to the left side and subtly scale/rotate
      const targetX = isMobile
        ? THREE.MathUtils.lerp(baseHeroX, 0.75, scroll)
        : THREE.MathUtils.lerp(baseHeroX, -2.15, scroll);
      const targetY = isMobile
        ? THREE.MathUtils.lerp(baseHeroY, 1.35, scroll)
        : THREE.MathUtils.lerp(baseHeroY, -0.12, scroll);

      const floatY = prefersReducedMotion ? 0 : Math.sin(t * 0.7) * 0.08;

      rootGroupRef.current.position.x = targetX + smoothPointerRef.current.x * 0.12;
      rootGroupRef.current.position.y = targetY + floatY + smoothPointerRef.current.y * 0.09;

      const baseScale = isMobile ? 0.48 : 0.78;
      const scrollScale = THREE.MathUtils.lerp(baseScale, baseScale * 0.84, scroll);
      rootGroupRef.current.scale.setScalar(scrollScale);

      // Organic rotation + scroll choreography + subtle cursor tilt
      rootGroupRef.current.rotation.y =
        t * 0.14 + scroll * Math.PI * 0.85 + smoothPointerRef.current.x * 0.28;
      rootGroupRef.current.rotation.x =
        Math.sin(t * 0.22) * 0.12 + scroll * 0.32 - smoothPointerRef.current.y * 0.22;
      rootGroupRef.current.rotation.z = Math.cos(t * 0.18) * 0.06 - scroll * 0.18;
    }

    if (crystalMeshRef.current && !prefersReducedMotion) {
      crystalMeshRef.current.rotation.y = -t * 0.09;
      crystalMeshRef.current.rotation.z = t * 0.05;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = 1.15 + Math.sin(t * 0.25) * 0.08 + scroll * 0.4;
      ringARef.current.rotation.y = t * 0.08;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.x = -0.78 + Math.cos(t * 0.2) * 0.08 - scroll * 0.35;
      ringBRef.current.rotation.z = -t * 0.06;
    }

    if (dropletsRef.current) {
      for (let i = 0; i < dropletCount; i++) {
        const s = dropletSeeds[i];
        const a = s.phase + t * s.speed + scroll * 1.4;
        const x = Math.cos(a) * s.radius;
        const z = Math.sin(a) * s.radius;
        const y = Math.sin(a * 1.5 + s.phase) * s.yAmp + Math.cos(a) * s.tilt;
        dummyObj.position.set(x, y, z);
        const pulseScale = s.scale * (0.9 + 0.1 * Math.sin(t * 1.6 + i));
        dummyObj.scale.setScalar(pulseScale);
        dummyObj.rotation.set(t * 0.4 + i, t * 0.3, 0);
        dummyObj.updateMatrix();
        dropletsRef.current.setMatrixAt(i, dummyObj.matrix);
      }
      dropletsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Core Liquid Chrome Sculpture */}
      <mesh ref={coreMeshRef} geometry={coreGeometry} material={coreMaterial} />

      {/* Interlocking Crystal-Chrome Ribbon */}
      <mesh ref={crystalMeshRef} geometry={crystalGeometry} material={crystalMaterial} />

      {/* Precision Orbital Hairlines */}
      <mesh ref={ringARef} geometry={ringGeometryA} material={ringMaterial} />
      <mesh ref={ringBRef} geometry={ringGeometryB} material={ringMaterial} />

      {/* Instanced Liquid-Metal Satellite Droplets */}
      <instancedMesh
        ref={dropletsRef}
        args={[dropletGeometry, dropletMaterial, dropletCount]}
        frustumCulled={false}
      />
    </group>
  );
}
