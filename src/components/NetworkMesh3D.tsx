"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NetworkMesh3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (typeof window !== "undefined" && window.innerWidth <= 1024) {
      return;
    }

    const width = container.clientWidth || 320;
    const height = 172;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.z = 4.25;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xe2e8f0, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.35);
    keyLight.position.set(2.8, 3.2, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.95);
    rimLight.position.set(-2.8, -2.4, 3.2);
    scene.add(rimLight);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const coreGeo = new THREE.IcosahedronGeometry(0.7, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0369a1,
      emissiveIntensity: 0.35,
      wireframe: true,
      roughness: 0.18,
      metalness: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cluster.add(coreMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.38, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x3730a3,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.5,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    cluster.add(innerMesh);

    const ringAGeo = new THREE.TorusGeometry(1.2, 0.032, 16, 96);
    const ringAMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.9,
    });
    const ringAMesh = new THREE.Mesh(ringAGeo, ringAMat);
    ringAMesh.rotation.x = Math.PI * 0.36;
    cluster.add(ringAMesh);

    const ringBGeo = new THREE.TorusGeometry(1.44, 0.024, 16, 96);
    const ringBMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.72,
    });
    const ringBMesh = new THREE.Mesh(ringBGeo, ringBMat);
    ringBMesh.rotation.y = Math.PI * 0.28;
    ringBMesh.rotation.x = -Math.PI * 0.22;
    cluster.add(ringBMesh);

    const nodePositions = [
      new THREE.Vector3(-1.38, 0.56, 0.22),
      new THREE.Vector3(1.38, 0.46, -0.25),
      new THREE.Vector3(-1.08, -0.62, -0.2),
      new THREE.Vector3(1.18, -0.58, 0.3),
      new THREE.Vector3(0.0, 1.06, -0.15),
    ];

    const nodeGeo = new THREE.SphereGeometry(0.125, 20, 20);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      roughness: 0.18,
      metalness: 0.3,
    });

    const pulseGeo = new THREE.SphereGeometry(0.058, 14, 14);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const linkPulses: { mesh: THREE.Mesh; target: THREE.Vector3; offset: number }[] = [];

    const linePoints: THREE.Vector3[] = [];
    nodePositions.forEach((pos, idx) => {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      m.position.copy(pos);
      cluster.add(m);
      linePoints.push(new THREE.Vector3(0, 0, 0), pos.clone());

      const pMesh = new THREE.Mesh(pulseGeo, pulseMat);
      cluster.add(pMesh);
      linkPulses.push({ mesh: pMesh, target: pos.clone(), offset: idx * 0.22 });
    });

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.85,
    });
    const links = new THREE.LineSegments(lineGeo, lineMat);
    cluster.add(links);

    const satGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const satMatA = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.75,
    });
    const satMatB = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.65,
    });
    const satA = new THREE.Mesh(satGeo, satMatA);
    const satB = new THREE.Mesh(satGeo, satMatB);
    cluster.add(satA, satB);

    let targetRotX = 0.24;
    let targetRotY = -0.35;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetRotY = -0.35 + nx * 1.05;
      targetRotX = 0.24 - ny * 0.72;
    };

    const handlePointerLeave = () => {
      targetRotX = 0.24;
      targetRotY = -0.35;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    let clock = 0;
    const animate = () => {
      clock += 0.02;
      cluster.rotation.x += (targetRotX - cluster.rotation.x) * 0.08;
      cluster.rotation.y += (targetRotY - cluster.rotation.y) * 0.08;

      const pulseScale = 1 + Math.sin(clock * 2.4) * 0.08;
      coreMesh.scale.set(pulseScale, pulseScale, pulseScale);
      coreMesh.rotation.y += 0.011;
      innerMesh.rotation.x -= 0.018;
      innerMesh.rotation.y += 0.015;
      ringAMesh.rotation.z += 0.012;
      ringBMesh.rotation.y -= 0.01;

      satA.position.set(
        Math.cos(clock * 1.55) * 1.2,
        Math.sin(clock * 1.55) * 0.44,
        Math.sin(clock * 1.55) * 1.2
      );
      satB.position.set(
        Math.sin(clock * 1.25) * 1.44,
        Math.cos(clock * 1.25) * 0.56,
        Math.cos(clock * 1.25) * 1.44
      );

      linkPulses.forEach((lp) => {
        const t = (Math.sin(clock * 2.6 + lp.offset * Math.PI) + 1) * 0.5;
        lp.mesh.position.lerpVectors(new THREE.Vector3(0, 0, 0), lp.target, t);
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringAGeo.dispose();
      ringAMat.dispose();
      ringBGeo.dispose();
      ringBMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      satGeo.dispose();
      satMatA.dispose();
      satMatB.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[172px] rounded-xl border border-cyan-400/30 bg-gradient-to-br from-[#091122] via-[#0d1933] to-[#141332] mb-3 overflow-hidden cursor-grab active:cursor-grabbing contrast-110"
      aria-label="Three.js 3D Network Topology Object"
    />
  );
}
