import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StudioParticlesProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

export function StudioParticles({ isMobile, prefersReducedMotion }: StudioParticlesProps) {
  const count = isMobile ? 55 : 160;
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const tints = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6.5 - 0.5;
      scales[i] = 0.6 + Math.random() * 1.6;
      phases[i] = Math.random() * Math.PI * 2;
      tints[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aTint', new THREE.BufferAttribute(tints, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: isMobile ? 1.25 : 1.75 },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        attribute float aTint;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vTint;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.25 + aPhase) * 0.18;
          pos.x += cos(uTime * 0.18 + aPhase * 1.3) * 0.12;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * 14.0 * uPixelRatio * (1.0 / -mvPosition.z);

          float twinkle = 0.45 + 0.55 * sin(uTime * 0.9 + aPhase);
          vAlpha = twinkle * smoothstep(-8.0, -1.5, mvPosition.z) * 0.42;
          vTint = aTint;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vTint;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;

          float strength = pow(1.0 - dist * 2.0, 2.4);
          vec3 silver = vec3(0.85, 0.91, 1.0);
          vec3 electricBlue = vec3(0.12, 0.45, 1.0);
          vec3 color = mix(silver, electricBlue, smoothstep(0.35, 0.9, vTint));

          gl_FragColor = vec4(color, strength * vAlpha);
        }
      `,
    });

    return { geometry: geo, material: mat };
  }, [count, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    if (!prefersReducedMotion) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
