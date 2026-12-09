import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function BanquetOrbit3DStage() {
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
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Lighting: purple wisp left, warm orange right
    const ambient = new THREE.AmbientLight(0x2a1810, 0.8);
    scene.add(ambient);

    const purpleLeft = new THREE.PointLight(0x9333ea, 2.5, 14);
    purpleLeft.position.set(-4.5, 1.5, 2);
    scene.add(purpleLeft);

    const orangeRight = new THREE.PointLight(0xf97316, 3.2, 14);
    orangeRight.position.set(4.2, 0.8, 2.5);
    scene.add(orangeRight);

    // Central almost-black sphere with charcoal embossed pattern
    const sphereGeo = new THREE.SphereGeometry(2.15, 48, 48);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x0b0908,
      roughness: 0.45,
      metalness: 0.65,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    const patternGeo = new THREE.IcosahedronGeometry(2.17, 2);
    const patternMat = new THREE.MeshBasicMaterial({
      color: 0x292524,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const patternMesh = new THREE.Mesh(patternGeo, patternMat);
    sphere.add(patternMesh);

    // Slender elliptical orbital lines
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.38,
    });

    const orbit1Geo = new THREE.TorusGeometry(3.2, 0.012, 12, 120);
    const orbit1 = new THREE.Mesh(orbit1Geo, orbitMat);
    orbit1.rotation.x = Math.PI * 0.42;
    orbit1.rotation.y = 0.25;
    orbitGroup.add(orbit1);

    const orbit2Geo = new THREE.TorusGeometry(3.75, 0.01, 12, 120);
    const orbit2 = new THREE.Mesh(orbit2Geo, orbitMat);
    orbit2.rotation.x = -Math.PI * 0.36;
    orbit2.rotation.y = -0.3;
    orbitGroup.add(orbit2);

    // Luminous orange disc offset right
    const discGeo = new THREE.CircleGeometry(1.15, 48);
    const discMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.28,
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.position.set(2.8, 0.4, -1.8);
    scene.add(disc);

    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.fov = w < 640 ? 56 : 45;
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

      sphere.rotation.y = t * 0.12 + s * Math.PI * 1.6;
      sphere.rotation.x = s * 0.6;
      orbitGroup.rotation.z = t * 0.08 + s * 1.4;
      orbitGroup.rotation.y = -s * 0.8;
      disc.position.y = 0.4 - s * 1.2;
      camera.position.z = 7.5 - s * 1.8;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      patternGeo.dispose();
      patternMat.dispose();
      orbit1Geo.dispose();
      orbit2Geo.dispose();
      orbitMat.dispose();
      discGeo.dispose();
      discMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglOk) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_75%_35%,rgba(249,115,22,0.16)_0%,rgba(147,51,234,0.1)_40%,#120A07_80%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden opacity-65 mix-blend-screen"
    />
  );
}
