'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleNetwork() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const particles = [];
    const particleCount = 60;
    const maxDistance = 5;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
      ]);
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: new THREE.Color('#2563EB'),
        size: 0.15,
        transparent: true,
        opacity: 0.8,
      });

      const point = new THREE.Points(geo, mat);
      point.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.01
      );
      particles.push(point);
      scene.add(point);
    }

    // Create lines
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#06B6D4'),
      transparent: true,
      opacity: 0.2,
    });
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(particleCount * particleCount * 6); // Max possible lines
    lineGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3)
    );
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    let mouseX = 0,
      mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);

      const linePos = lines.geometry.attributes.position.array;
      let vertexIterator = 0;

      particles.forEach((p1, i) => {
        p1.position.x += p1.velocity.x;
        p1.position.y += p1.velocity.y;
        p1.position.z += p1.velocity.z;

        // Boundary check
        if (Math.abs(p1.position.x) > 10) p1.velocity.x *= -1;
        if (Math.abs(p1.position.y) > 10) p1.velocity.y *= -1;

        // Connect lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = p1.position.distanceTo(p2.position);
          if (dist < maxDistance) {
            linePos[vertexIterator++] = p1.position.x;
            linePos[vertexIterator++] = p1.position.y;
            linePos[vertexIterator++] = p1.position.z;
            linePos[vertexIterator++] = p2.position.x;
            linePos[vertexIterator++] = p2.position.y;
            linePos[vertexIterator++] = p2.position.z;
          }
        }
      });

      lines.geometry.setDrawRange(0, vertexIterator / 3);
      lines.geometry.attributes.position.needsUpdate = true;

      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}
