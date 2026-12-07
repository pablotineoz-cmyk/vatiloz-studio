import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

interface PostProcessingProps {
  enabled: boolean;
}

function ActiveComposer({ width, height }: { width: number; height: number }) {
  const { gl, scene, camera } = useThree();

  const composer = useMemo(() => {
    const target = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
    });

    const effectComposer = new EffectComposer(gl, target);
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.55,
      0.86
    );
    const outputPass = new OutputPass();

    effectComposer.addPass(renderPass);
    effectComposer.addPass(bloomPass);
    effectComposer.addPass(outputPass);

    return effectComposer;
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setSize(width, height);
    composer.setPixelRatio(gl.getPixelRatio());
  }, [composer, width, height, gl]);

  useEffect(() => {
    return () => {
      composer.dispose();
    };
  }, [composer]);

  useFrame(() => {
    composer.render();
  }, 1);

  return null;
}

export function PostProcessing({ enabled }: PostProcessingProps) {
  const { size } = useThree();
  if (!enabled || size.width <= 0 || size.height <= 0) {
    return null;
  }
  return <ActiveComposer width={size.width} height={size.height} />;
}
