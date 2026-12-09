import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ShifatThreeStage({
  scrollProgress = 0,
  paused = false,
  reducedMotion = false,
}) {
  const containerRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const scrollRef = useRef(scrollProgress);
  const pausedRef = useRef(paused);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return undefined;

    const container = containerRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0x7dd3fc, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa855f7, 2.2, 12);
    rimLight.position.set(-3, -2, 2);
    scene.add(rimLight);

    const redAccent = new THREE.PointLight(0xef4444, 1.2, 10);
    redAccent.position.set(3, -3, 1);
    scene.add(redAccent);

    // 1. Refractive Blue Gemstone (hero-gem)
    const gemGeo = new THREE.OctahedronGeometry(1.45, 1);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#38BDF8'),
      emissive: new THREE.Color('#0C4A6E'),
      emissiveIntensity: 0.4,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.65,
      transparent: true,
      opacity: 0.92,
      ior: 1.5,
      flatShading: true,
    });
    const gemMesh = new THREE.Mesh(gemGeo, gemMat);
    scene.add(gemMesh);

    // 2. Reflective Fractured Glass Fragments
    const fragGroup = new THREE.Group();
    scene.add(fragGroup);
    const fragGeo = new THREE.TetrahedronGeometry(0.28, 0);
    const fragMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#7DD3FC'),
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.7,
    });
    for (let i = 0; i < 18; i++) {
      const frag = new THREE.Mesh(fragGeo, fragMat);
      const angle = (i / 18) * Math.PI * 2;
      const rad = 2.6 + (i % 3) * 0.7;
      frag.position.set(
        Math.cos(angle) * rad,
        Math.sin(angle) * rad * 0.7,
        (i % 5) - 2.5
      );
      frag.rotation.set(i, i * 0.5, 0);
      fragGroup.add(frag);
    }

    // 3. Capped Suspended Particle Field (underwater + space stars)
    const pCount = 260;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color('#BAE6FD'),
      size: 0.05,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.fov = w < 640 ? 54 : 45;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = pausedRef.current ? 0 : clock.getElapsedTime();
      const s = scrollRef.current;

      // Scroll-bound gemstone descent & rotation
      gemMesh.rotation.y = t * 0.28 + s * Math.PI * 2.5;
      gemMesh.rotation.x = Math.sin(t * 0.4) * 0.2 + s * 1.2;
      gemMesh.position.y = Math.sin(t * 0.9) * 0.12 - s * 2.2;
      gemMesh.scale.setScalar(Math.max(0.45, 1 - s * 0.45));

      fragGroup.rotation.y = -t * 0.1 + s * 2.0;
      fragGroup.rotation.z = s * 0.8;
      particles.rotation.y = t * 0.03 + s * 0.6;
      camera.position.z = 7.5 - s * 2.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gemGeo.dispose();
      gemMat.dispose();
      fragGeo.dispose();
      fragMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion || !webglOk) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_30%,rgba(125,211,252,0.18)_0%,rgba(4,8,20,0.95)_65%,#000000_100%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
