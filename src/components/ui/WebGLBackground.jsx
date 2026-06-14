import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WebGLBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    
    // Setup Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // Create Particles (Neural Network / Cloud)
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color('#00f0ff');
    const color2 = new THREE.Color('#7000ff');

    for (let i = 0; i < particleCount; i++) {
      // Spherical distribution
      const r = 20 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Mix colors based on position
      const mixedColor = color1.clone().lerp(color2, Math.random());
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom Shader Material for glowing dots
    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Connecting Lines (Network Effect)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.05,
      blending: THREE.AdditiveBlending
    });
    
    // Since lines for 2000 particles is too heavy, we will create a secondary sparse geometry for lines
    const lineCount = 150;
    const lineGeo = new THREE.BufferGeometry();
    const linePos = new Float32Array(lineCount * 3);
    for(let i=0; i < lineCount; i++) {
      linePos[i*3] = positions[i*3];
      linePos[i*3+1] = positions[i*3+1];
      linePos[i*3+2] = positions[i*3+2];
    }
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    
    // We won't draw explicit lines between all, just a wireframe sphere inner core
    const coreGeometry = new THREE.IcosahedronGeometry(8, 2);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: '#004060', // Darker, deep cyan/blue
      wireframe: true,
      transparent: true,
      opacity: 0.15,
      // Removed AdditiveBlending so it doesn't glow as brightly
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) * 0.05;
      mouseY = (event.clientY - windowHalfY) * 0.05;
    };

    document.addEventListener('mousemove', onDocumentMouseMove);

    // Scroll Interaction
    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll);

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);

      targetX = mouseX * 0.05;
      targetY = mouseY * 0.05;

      // Rotate particles slowly
      particles.rotation.y += 0.001;
      particles.rotation.x += 0.0005;

      // Rotate core
      core.rotation.y -= 0.002;
      core.rotation.x -= 0.001;

      // Mouse parallax
      particles.rotation.y += 0.05 * (targetX - particles.rotation.y);
      particles.rotation.x += 0.05 * (targetY - particles.rotation.x);

      // Scroll changes camera Z and object Y
      camera.position.z = 30 + (scrollY * 0.01);
      particles.position.y = scrollY * 0.005;
      core.position.y = scrollY * 0.005;

      // Warp particles slightly over time (fake vertex shader via JS)
      const time = Date.now() * 0.0001;
      const positions = particles.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // subtle pulse
        positions[i3 + 1] += Math.sin(time + positions[i3]) * 0.01;
      }
      particles.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      window.removeEventListener('scroll', onScroll);
      currentMount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(circle at center, #0a0a10 0%, #020205 100%)'
      }} 
    />
  );
};

export default WebGLBackground;
