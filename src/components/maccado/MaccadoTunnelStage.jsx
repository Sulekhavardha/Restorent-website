import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function MaccadoTunnelStage({
  images = [],
  scrollProgress = 0,
  reducedMotion = false,
}) {
  const containerRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !images.length) return undefined;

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
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);

    const loader = new THREE.TextureLoader();
    const textures = [];
    const materials = [];
    const geo = new THREE.PlaneGeometry(2.1, 1.45);

    const total = 12;
    for (let i = 0; i < total; i++) {
      const item = images[i % images.length];
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
      });
      materials.push(mat);

      const tex = loader.load(item.src, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        mat.map = loaded;
        mat.needsUpdate = true;
      });
      textures.push(tex);

      const angle = (i / total) * Math.PI * 2;
      const radius = window.innerWidth < 640 ? 2.4 : 3.5;
      const zDepth = -((i % 4) * 2.2);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * (radius * 0.62), zDepth);
      mesh.lookAt(0, 0, 6);
      tunnelGroup.add(mesh);
    }

    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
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
      const t = clock.getElapsedTime();
      const s = scrollRef.current;

      tunnelGroup.rotation.z = t * 0.04 + s * 1.2;
      camera.position.z = 7.2 - s * 4.5;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      geo.dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [images, reducedMotion]);

  if (reducedMotion || !webglOk) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-3 p-6 opacity-25"
      >
        {images.slice(0, 6).map((img) => (
          <img
            key={img.slot}
            src={img.src}
            alt=""
            className="h-full w-full rounded-2xl object-cover"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
