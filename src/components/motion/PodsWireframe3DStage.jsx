import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function PodsWireframe3DStage() {
  const containerRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = docH > 0 ? Math.min(Math.max(window.scrollY / docH, 0), 1) : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return undefined;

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
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0.2, 8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Iridescent cyan/emerald & warm gold lighting
    const ambient = new THREE.AmbientLight(0x0f172a, 0.9);
    scene.add(ambient);
    const cyanLight = new THREE.PointLight(0x2dd4bf, 2.5, 16);
    cyanLight.position.set(-3, 2, 3);
    scene.add(cyanLight);
    const goldLight = new THREE.PointLight(0xf59e0b, 2.2, 16);
    goldLight.position.set(3.5, -1, 2);
    scene.add(goldLight);

    // Cyan wireframe corridor volumes
    const corridorGroup = new THREE.Group();
    scene.add(corridorGroup);

    const boxGeo = new THREE.BoxGeometry(2.8, 2.0, 2.8);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    for (let i = 0; i < 6; i++) {
      const box = new THREE.Mesh(boxGeo, wireMat);
      box.position.z = -i * 2.6;
      box.rotation.z = i * 0.18;
      corridorGroup.add(box);
    }

    // Luminous nodes
    const nodeCount = 120;
    const nodePos = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      nodePos[i * 3] = (Math.random() - 0.5) * 14;
      nodePos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      nodePos[i * 3 + 2] = -Math.random() * 14 + 2;
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0x5eead4,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
    });
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodes);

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

      corridorGroup.rotation.z = t * 0.05 + s * 1.1;
      camera.position.z = 8 - s * 6.5;
      nodes.rotation.y = t * 0.03 + s * 0.5;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      boxGeo.dispose();
      wireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglOk) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-55 mix-blend-screen"
    />
  );
}
