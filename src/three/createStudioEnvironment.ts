import * as THREE from 'three';

/**
 * Builds a procedural high-contrast dark studio environment map via PMREMGenerator.
 * Sharp bright softbox strips and electric-blue rim panels on a deep obsidian dome
 * create Cinema 4D / Octane-style metallic reflections without external HDRI files.
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#020306');

  // Deep obsidian enclosing dome with subtle midnight-navy base
  const domeGeo = new THREE.SphereGeometry(24, 32, 24);
  const domeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#091122'),
    side: THREE.BackSide,
  });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));

  // Helper to place emissive studio light-cards
  const addLightStrip = (
    width: number,
    height: number,
    color: string,
    intensity: number,
    position: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...position);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Primary crisp white overhead key softbox strip (creates sharp chrome speculars)
  addLightStrip(16, 3.2, '#ffffff', 8.5, [2.5, 9.5, 4.5]);

  // Secondary silver-white architectural side strip & wide platinum bounce
  addLightStrip(4.0, 15, '#eef5ff', 6.2, [-9.5, 2.5, 4.5]);
  addLightStrip(14, 9, '#4c6ea8', 2.4, [-7.0, -2.5, 7.5]);

  // Cool silver-grey fill card on opposite side for bright metallic gradient
  addLightStrip(12, 7.5, '#b8d0f5', 3.0, [9.5, -0.5, 6.0]);

  // Electric blue rim light strips (carves out silhouette & liquid metal edges)
  addLightStrip(4.2, 16, '#2E8BFF', 10.5, [8.5, 3.0, -7.5]);
  addLightStrip(14, 3.0, '#1E6BFF', 7.5, [-4.0, -7.5, -6.5]);

  // Subtle cyan-blue accent kicker top-back
  addLightStrip(8.0, 2.4, '#70b8ff', 6.5, [-6.5, 7.5, -7.0]);

  // Subtle floor bounce
  addLightStrip(18, 18, '#13274d', 1.6, [0, -11, 0]);

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();

  // Dispose temporary studio geometries/materials
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });

  return renderTarget.texture;
}
