// Futuristic 3D Background - Premium cyberpunk aesthetic with Three.js
import * as THREE from 'three';

export class FuturisticBackground {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.grid = null;
    this.waves = [];
    this.time = 0;
    this.animationFrame = null;
    
    // Theme colors
    this.themes = {
      default: {
        primary: new THREE.Color(0x00ffff),
        secondary: new THREE.Color(0x0088ff),
        accent: new THREE.Color(0x00ff88),
        fog: new THREE.Color(0x000a14)
      },
      slowdown: {
        primary: new THREE.Color(0x4bc3f7),
        secondary: new THREE.Color(0x0088ff),
        accent: new THREE.Color(0x00ffaa),
        fog: new THREE.Color(0x000814)
      },
      race: {
        primary: new THREE.Color(0xff3c3c),
        secondary: new THREE.Color(0xff6600),
        accent: new THREE.Color(0xff00ff),
        fog: new THREE.Color(0x140000)
      }
    };
    
    this.currentTheme = this.themes.default;
  }
  
  initialize() {
    // Create scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(this.currentTheme.fog, 0.015);
    
    // Create camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 8, 15);
    this.camera.lookAt(0, 0, 0);
    
    // Create renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 1);
    
    // Insert canvas as background
    this.renderer.domElement.style.position = 'fixed';
    this.renderer.domElement.style.top = '0';
    this.renderer.domElement.style.left = '0';
    this.renderer.domElement.style.zIndex = '1';
    this.renderer.domElement.style.pointerEvents = 'none';
    document.body.insertBefore(this.renderer.domElement, document.body.firstChild);
    
    // Create elements
    this.createGrid();
    this.createParticles();
    this.createWaves();
    this.createHolographicElements();
    this.createFloatingData();
    
    // Add lights
    this.addLights();
    
    // Handle resize
    window.addEventListener('resize', () => this.onResize());
    
    // Start animation
    this.animate();
  }
  
  createGrid() {
    // Create animated grid floor
    const gridSize = 50;
    const gridDivisions = 50;
    const gridHelper = new THREE.GridHelper(
      gridSize, 
      gridDivisions, 
      this.currentTheme.primary,
      this.currentTheme.secondary
    );
    gridHelper.position.y = -5;
    gridHelper.material.opacity = 0.3;
    gridHelper.material.transparent = true;
    this.grid = gridHelper;
    this.scene.add(gridHelper);
    
    // Add pulsing lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = 15;
      linePositions.push(
        Math.cos(angle) * radius,
        -5,
        Math.sin(angle) * radius,
        Math.cos(angle) * radius * 1.5,
        -5,
        Math.sin(angle) * radius * 1.5
      );
    }
    
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: this.currentTheme.accent,
      transparent: true,
      opacity: 0.4
    });
    
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    this.scene.add(lines);
    this.radialLines = lines;
  }
  
  createParticles() {
    // Create floating particles (data streams)
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      // Position
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = Math.random() * 50 - 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      
      // Color variation
      const colorMix = Math.random();
      const color = this.currentTheme.primary.clone().lerp(this.currentTheme.secondary, colorMix);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      
      // Size
      sizes[i] = Math.random() * 2 + 0.5;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const material = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    
    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }
  
  createWaves() {
    // Create undulating wave planes
    const waveCount = 3;
    
    for (let i = 0; i < waveCount; i++) {
      const geometry = new THREE.PlaneGeometry(60, 60, 50, 50);
      const material = new THREE.MeshBasicMaterial({
        color: this.currentTheme.primary,
        wireframe: true,
        transparent: true,
        opacity: 0.1 + (i * 0.05),
        side: THREE.DoubleSide
      });
      
      const wave = new THREE.Mesh(geometry, material);
      wave.rotation.x = -Math.PI / 2;
      wave.position.y = -5 + (i * 0.5);
      
      this.waves.push({
        mesh: wave,
        offset: i * Math.PI * 0.5
      });
      
      this.scene.add(wave);
    }
  }
  
  createHolographicElements() {
    // Create rotating holographic rings
    const ringCount = 5;
    this.rings = [];
    
    for (let i = 0; i < ringCount; i++) {
      const geometry = new THREE.TorusGeometry(8 + i * 2, 0.1, 8, 32);
      const material = new THREE.MeshBasicMaterial({
        color: this.currentTheme.accent,
        transparent: true,
        opacity: 0.3 - (i * 0.04),
        side: THREE.DoubleSide
      });
      
      const ring = new THREE.Mesh(geometry, material);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0;
      
      this.rings.push({
        mesh: ring,
        speed: 0.1 + (i * 0.05)
      });
      
      this.scene.add(ring);
    }
    
    // Create central energy core
    const coreGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: this.currentTheme.primary,
      transparent: true,
      opacity: 0.8
    });
    
    this.core = new THREE.Mesh(coreGeometry, coreMaterial);
    this.core.position.y = 0;
    this.scene.add(this.core);
    
    // Add glow effect
    const glowGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: this.currentTheme.primary,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide
    });
    
    this.glow = new THREE.Mesh(glowGeometry, glowMaterial);
    this.glow.position.y = 0;
    this.scene.add(this.glow);
  }
  
  createFloatingData() {
    // Create floating data cubes
    this.dataCubes = [];
    const cubeCount = 15;
    
    for (let i = 0; i < cubeCount; i++) {
      const size = Math.random() * 0.5 + 0.3;
      const geometry = new THREE.BoxGeometry(size, size, size);
      const material = new THREE.MeshBasicMaterial({
        color: this.currentTheme.secondary,
        wireframe: true,
        transparent: true,
        opacity: 0.4
      });
      
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(
        (Math.random() - 0.5) * 30,
        Math.random() * 10,
        (Math.random() - 0.5) * 30
      );
      
      this.dataCubes.push({
        mesh: cube,
        velocity: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.02
        },
        rotation: {
          x: Math.random() * 0.02,
          y: Math.random() * 0.02,
          z: Math.random() * 0.02
        }
      });
      
      this.scene.add(cube);
    }
  }
  
  addLights() {
    // Ambient light
    const ambient = new THREE.AmbientLight(0xffffff, 0.2);
    this.scene.add(ambient);
    
    // Point lights with theme colors
    const light1 = new THREE.PointLight(this.currentTheme.primary, 1, 50);
    light1.position.set(10, 10, 10);
    this.scene.add(light1);
    this.light1 = light1;
    
    const light2 = new THREE.PointLight(this.currentTheme.secondary, 0.8, 50);
    light2.position.set(-10, 5, -10);
    this.scene.add(light2);
    this.light2 = light2;
  }
  
  animate() {
    this.animationFrame = requestAnimationFrame(() => this.animate());
    
    this.time += 0.01;
    
    // Animate particles (rising data streams)
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.05; // Rise
        
        // Reset if too high
        if (positions[i + 1] > 40) {
          positions[i + 1] = -10;
        }
        
        // Add slight wave motion
        positions[i] += Math.sin(this.time + i) * 0.002;
        positions[i + 2] += Math.cos(this.time + i) * 0.002;
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
      
      // Rotate particle cloud slowly
      this.particles.rotation.y = this.time * 0.05;
    }
    
    // Animate waves
    this.waves.forEach((wave, index) => {
      const positions = wave.mesh.geometry.attributes.position.array;
      
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 1];
        
        positions[i + 2] = 
          Math.sin(x * 0.3 + this.time + wave.offset) * 0.5 +
          Math.cos(z * 0.3 + this.time + wave.offset) * 0.5;
      }
      
      wave.mesh.geometry.attributes.position.needsUpdate = true;
    });
    
    // Animate rings
    if (this.rings) {
      this.rings.forEach((ring, index) => {
        ring.mesh.rotation.z = this.time * ring.speed;
        ring.mesh.position.y = Math.sin(this.time + index) * 0.3;
      });
    }
    
    // Animate core
    if (this.core) {
      this.core.scale.setScalar(1 + Math.sin(this.time * 2) * 0.1);
    }
    
    if (this.glow) {
      this.glow.scale.setScalar(1 + Math.sin(this.time * 2) * 0.15);
      this.glow.material.opacity = 0.2 + Math.sin(this.time * 2) * 0.1;
    }
    
    // Animate data cubes
    if (this.dataCubes) {
      this.dataCubes.forEach(cube => {
        cube.mesh.position.x += cube.velocity.x;
        cube.mesh.position.y += cube.velocity.y;
        cube.mesh.position.z += cube.velocity.z;
        
        cube.mesh.rotation.x += cube.rotation.x;
        cube.mesh.rotation.y += cube.rotation.y;
        cube.mesh.rotation.z += cube.rotation.z;
        
        // Bounce at boundaries
        if (Math.abs(cube.mesh.position.x) > 15) cube.velocity.x *= -1;
        if (cube.mesh.position.y > 10 || cube.mesh.position.y < -2) cube.velocity.y *= -1;
        if (Math.abs(cube.mesh.position.z) > 15) cube.velocity.z *= -1;
      });
    }
    
    // Animate lights
    if (this.light1) {
      this.light1.position.x = Math.sin(this.time * 0.5) * 15;
      this.light1.position.z = Math.cos(this.time * 0.5) * 15;
    }
    
    if (this.light2) {
      this.light2.position.x = Math.cos(this.time * 0.3) * 12;
      this.light2.position.z = Math.sin(this.time * 0.3) * 12;
    }
    
    // Subtle camera movement
    this.camera.position.x = Math.sin(this.time * 0.1) * 2;
    this.camera.position.y = 8 + Math.sin(this.time * 0.15) * 1;
    this.camera.lookAt(0, 0, 0);
    
    this.renderer.render(this.scene, this.camera);
  }
  
  setTheme(themeName) {
    const theme = this.themes[themeName] || this.themes.default;
    this.currentTheme = theme;
    
    // Update fog
    if (this.scene.fog) {
      this.scene.fog.color = theme.fog;
    }
    
    // Update grid
    if (this.grid) {
      this.grid.material.color = theme.primary;
    }
    
    // Update particles
    if (this.particles) {
      const colors = this.particles.geometry.attributes.color.array;
      for (let i = 0; i < colors.length; i += 3) {
        const colorMix = Math.random();
        const color = theme.primary.clone().lerp(theme.secondary, colorMix);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
      }
      this.particles.geometry.attributes.color.needsUpdate = true;
    }
    
    // Update waves
    this.waves.forEach(wave => {
      wave.mesh.material.color = theme.primary;
    });
    
    // Update rings
    if (this.rings) {
      this.rings.forEach(ring => {
        ring.mesh.material.color = theme.accent;
      });
    }
    
    // Update core
    if (this.core) {
      this.core.material.color = theme.primary;
    }
    
    if (this.glow) {
      this.glow.material.color = theme.primary;
    }
    
    // Update lights
    if (this.light1) {
      this.light1.color = theme.primary;
    }
    
    if (this.light2) {
      this.light2.color = theme.secondary;
    }
    
    // Update data cubes
    if (this.dataCubes) {
      this.dataCubes.forEach(cube => {
        cube.mesh.material.color = theme.secondary;
      });
    }
  }
  
  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
  
  dispose() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    
    if (this.renderer && this.renderer.domElement) {
      this.renderer.domElement.remove();
    }
    
    // Dispose geometries and materials
    this.scene.traverse((object) => {
      if (object.geometry) {
        object.geometry.dispose();
      }
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
    
    if (this.renderer) {
      this.renderer.dispose();
    }
    
    window.removeEventListener('resize', () => this.onResize());
  }
}
