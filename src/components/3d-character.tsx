'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const ThreeDCharacter: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current || typeof window === 'undefined') return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 3;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Character (Icosahedron Geometry)
    const geometry = new THREE.IcosahedronGeometry(1, 0);
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ffff, // Vibrant Cyan
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0x00ffff,
      emissiveIntensity: 0.1,
    });
    const character = new THREE.Mesh(geometry, material);
    scene.add(character);

    // Wireframe
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.01, 0);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff80, // Accent Green
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    character.add(wireframe);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00ffff, 2, 10);
    pointLight.position.set(2, 3, 2);
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0x00ff80, 0.5);
    directionalLight.position.set(-5, -2, -5);
    scene.add(directionalLight);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Wobble animation
      character.position.y = Math.sin(elapsedTime * 0.7) * 0.1;

      // Rotation based on time and mouse position
      character.rotation.y += 0.002 + (mouseX - character.rotation.y) * 0.05;
      character.rotation.x += 0.002 + (-mouseY - character.rotation.x) * 0.05;
      
      wireframe.rotation.y += 0.001;
      wireframe.rotation.x -= 0.001;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireframeGeometry.dispose();
      wireframeMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" aria-label="Interactive 3D geometric shape" />;
};

export default ThreeDCharacter;
