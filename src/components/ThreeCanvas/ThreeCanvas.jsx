import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeCanvas = ({ className = "" }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene, Camera, Renderer
    const width = mount.clientWidth || window.innerWidth || 800;
    const height = mount.clientHeight || window.innerHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      width / height,
      0.1,
      1000
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);

    // 2. Interactive Particles Galaxy
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const amber = new THREE.Color("#f59e0b");
    const cyan = new THREE.Color("#06b6d4");
    const purple = new THREE.Color("#8b5cf6");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Spread across a cylindrical / spherical space
      positions[i3] = (Math.random() - 0.5) * 50;
      positions[i3 + 1] = (Math.random() - 0.5) * 35;
      positions[i3 + 2] = (Math.random() - 0.5) * 30;

      // Color distribution: mostly amber with touches of cyan and violet
      const rand = Math.random();
      let chosenColor;
      if (rand < 0.65) {
        chosenColor = amber.clone().lerp(new THREE.Color("#fbbf24"), Math.random());
      } else if (rand < 0.85) {
        chosenColor = cyan.clone().lerp(new THREE.Color("#38bdf8"), Math.random());
      } else {
        chosenColor = purple.clone().lerp(new THREE.Color("#c084fc"), Math.random());
      }

      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;

      scales[i] = Math.random() * 0.8 + 0.4;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle sprite using canvas
    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.3, "rgba(255,255,255,0.8)");
      grad.addColorStop(0.7, "rgba(245,158,11,0.3)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      map: createParticleTexture(),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, particleMaterial);
    scene.add(particles);

    // 3. Central Futuristic Geometric Hologram: Dual Floating Polyhedrons
    // Outer Icosahedron Wireframe
    const icoGeometry = new THREE.IcosahedronGeometry(5.5, 1);
    const icoWireframe = new THREE.WireframeGeometry(icoGeometry);
    const icoMaterial = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
    });
    const icoMesh = new THREE.LineSegments(icoWireframe, icoMaterial);
    scene.add(icoMesh);

    // Inner Torus Knot Core
    const knotGeometry = new THREE.TorusKnotGeometry(2.4, 0.45, 100, 16);
    const knotMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    scene.add(knotMesh);

    // Octahedron Orbiting Satellites
    const satellites = [];
    const satCount = 3;
    for (let i = 0; i < satCount; i++) {
      const satGeo = new THREE.OctahedronGeometry(0.7, 0);
      const satMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xf59e0b : i === 1 ? 0x8b5cf6 : 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.6,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      scene.add(satMesh);
      satellites.push({
        mesh: satMesh,
        radius: 9 + i * 2.5,
        speed: 0.008 + i * 0.004,
        offset: (i * Math.PI * 2) / satCount,
        elev: (i - 1) * 3,
      });
    }

    // 4. Mouse & Touch Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (event.clientX / innerWidth - 0.5) * 2;
      mouseY = (event.clientY / innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        const touch = event.touches[0];
        const { innerWidth, innerHeight } = window;
        mouseX = (touch.clientX / innerWidth - 0.5) * 2.2;
        mouseY = (touch.clientY / innerHeight - 0.5) * 2.2;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // 5. Resize handler
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth || 800;
      const h = mount.clientHeight || window.innerHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 6. Animation loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Organic gentle idle float + smooth user interpolation
      const idleFloatX = Math.sin(elapsedTime * 0.6) * 0.35;
      const idleFloatY = Math.cos(elapsedTime * 0.8) * 0.25;

      targetX += (mouseX + idleFloatX - targetX) * 0.05;
      targetY += (mouseY + idleFloatY - targetY) * 0.05;

      camera.position.x = targetX * 4.5;
      camera.position.y = -targetY * 3.2;
      camera.lookAt(0, 0, 0);

      // Rotate particles slowly
      particles.rotation.y = elapsedTime * 0.04;
      particles.rotation.x = elapsedTime * 0.02;

      // Rotate geometric meshes
      icoMesh.rotation.x = elapsedTime * 0.09;
      icoMesh.rotation.y = elapsedTime * 0.12;

      knotMesh.rotation.x = -elapsedTime * 0.14;
      knotMesh.rotation.z = elapsedTime * 0.1;

      // Move satellites along orbital path
      satellites.forEach((sat) => {
        const angle = elapsedTime * sat.speed * 40 + sat.offset;
        sat.mesh.position.x = Math.cos(angle) * sat.radius;
        sat.mesh.position.z = Math.sin(angle) * sat.radius;
        sat.mesh.position.y = sat.elev + Math.sin(elapsedTime * 2 + sat.offset) * 1.5;
        sat.mesh.rotation.x += 0.02;
        sat.mesh.rotation.y += 0.03;
      });

      renderer.render(scene, camera);
    };

    animate();

    // 7. Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }

      geometry.dispose();
      particleMaterial.dispose();
      icoGeometry.dispose();
      icoMaterial.dispose();
      knotGeometry.dispose();
      knotMaterial.dispose();
      satellites.forEach((s) => {
        s.mesh.geometry.dispose();
        s.mesh.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`three-canvas-container ${className}`}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    />
  );
};

export default ThreeCanvas;
