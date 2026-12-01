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
    const height = 166;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x6366f1, 1.65);
    keyLight.position.set(2.6, 3.2, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.35);
    rimLight.position.set(-2.6, -2.2, 3);
    scene.add(rimLight);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x4338ca,
      wireframe: true,
      roughness: 0.25,
      metalness: 0.3,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cluster.add(coreMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.36, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x7e22ce,
      roughness: 0.22,
      metalness: 0.5,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    cluster.add(innerMesh);

    const ringAGeo = new THREE.TorusGeometry(1.18, 0.02, 12, 72);
    const ringAMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.55,
    });
    const ringAMesh = new THREE.Mesh(ringAGeo, ringAMat);
    ringAMesh.rotation.x = Math.PI * 0.36;
    cluster.add(ringAMesh);

    const ringBGeo = new THREE.TorusGeometry(1.42, 0.014, 12, 72);
    const ringBMat = new THREE.MeshBasicMaterial({
      color: 0x7e22ce,
      transparent: true,
      opacity: 0.34,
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

    const nodeGeo = new THREE.SphereGeometry(0.115, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.2,
      metalness: 0.35,
    });

    const pulseGeo = new THREE.SphereGeometry(0.048, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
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
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.48,
    });
    const links = new THREE.LineSegments(lineGeo, lineMat);
    cluster.add(links);

    const satGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const satMatA = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.4,
    });
    const satMatB = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.4,
    });
    const satA = new THREE.Mesh(satGeo, satMatA);
    const satB = new THREE.Mesh(satGeo, satMatB);
    cluster.add(satA, satB);

    let targetRotX = 0.22;
    let targetRotY = -0.35;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetRotY = -0.35 + nx * 0.92;
      targetRotX = 0.22 - ny * 0.62;
    };

    const handlePointerLeave = () => {
      targetRotX = 0.22;
      targetRotY = -0.35;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    let clock = 0;
    const animate = () => {
      clock += 0.018;
      cluster.rotation.x += (targetRotX - cluster.rotation.x) * 0.07;
      cluster.rotation.y += (targetRotY - cluster.rotation.y) * 0.07;

      const pulseScale = 1 + Math.sin(clock * 2.2) * 0.06;
      coreMesh.scale.set(pulseScale, pulseScale, pulseScale);
      coreMesh.rotation.y += 0.009;
      innerMesh.rotation.x -= 0.015;
      innerMesh.rotation.y += 0.013;
      ringAMesh.rotation.z += 0.01;
      ringBMesh.rotation.y -= 0.008;

      satA.position.set(
        Math.cos(clock * 1.45) * 1.18,
        Math.sin(clock * 1.45) * 0.42,
        Math.sin(clock * 1.45) * 1.18
      );
      satB.position.set(
        Math.sin(clock * 1.15) * 1.42,
        Math.cos(clock * 1.15) * 0.55,
        Math.cos(clock * 1.15) * 1.42
      );

      linkPulses.forEach((lp) => {
        const t = (Math.sin(clock * 2.4 + lp.offset * Math.PI) + 1) * 0.5;
        lp.mesh.position.lerpVectors(new THREE.Vector3(0, 0, 0), lp.target, t);
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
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
      className="w-full h-[166px] rounded-xl border border-[var(--border)] bg-gradient-to-br from-[#e9eef9] via-[#f3f6fd] to-[#e0e7ff] mb-3 overflow-hidden cursor-grab active:cursor-grabbing"
      aria-label="Three.js 3D Network Topology Object"
    />
  );
}
