import * as THREE from 'three';

export class GameScene {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x000510, 10, 50);
    
    this.currentTheme = 'default'; // 'default', 'slowdown', 'race'
    this.themeTransitionProgress = 0;
    
    this.setupCamera();
    this.setupRenderer();
    this.setupLights();
    this.createEnvironment();
    
    this.time = 0;
    this.cameraAngle = 0;
    
    window.addEventListener('resize', () => this.onResize());
  }
  
  setTheme(theme) {
    if (this.currentTheme === theme) return;
    
    console.log(`Scene theme changing to: ${theme}`);
    this.currentTheme = theme;
    this.themeTransitionProgress = 0;
    
    // Update fog color based on theme
    if (theme === 'slowdown') {
      this.targetFogColor = new THREE.Color(0x001528); // Deep blue
    } else if (theme === 'race') {
      this.targetFogColor = new THREE.Color(0x100000); // Deep red
    } else {
      this.targetFogColor = new THREE.Color(0x000510); // Default dark blue
    }
    
    // Update scene background color gradually
    if (theme === 'slowdown') {
      this.scene.background = new THREE.Color(0x000a15);
    } else if (theme === 'race') {
      this.scene.background = new THREE.Color(0x0a0000);
    } else {
      this.scene.background = null;
    }
  }
  
  setupCamera() {
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 2, 8);
    this.camera.lookAt(0, 2, 0);
  }
  
  setupRenderer() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;
    document.body.appendChild(this.renderer.domElement);
  }
  
  setupLights() {
    // Ambient base
    this.ambientLight = new THREE.AmbientLight(0x001020, 0.3);
    this.scene.add(this.ambientLight);
    
    // Cyan neon key light
    this.keyLight = new THREE.DirectionalLight(0x00ffff, 1.5);
    this.keyLight.position.set(5, 8, 5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.width = 1024;
    this.keyLight.shadow.mapSize.height = 1024;
    this.scene.add(this.keyLight);
    
    // Magenta rim light
    this.rimLight = new THREE.DirectionalLight(0xff00ff, 0.8);
    this.rimLight.position.set(-5, 3, -5);
    this.scene.add(this.rimLight);
    
    // Blue fill from below
    this.fillLight = new THREE.DirectionalLight(0x0066ff, 0.4);
    this.fillLight.position.set(0, -2, 0);
    this.scene.add(this.fillLight);
  }
  
  createEnvironment() {
    // Floor - glossy corporate tile
    const floorGeometry = new THREE.PlaneGeometry(100, 100);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x000510,
      metalness: 0.8,
      roughness: 0.2
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);
    
    // Create office environment
    this.createMonoliths();
    this.createNeonElements();
    this.createParticles();
  }
  
  createMonoliths() {
    // Large abstract corporate structures
    const structures = [
      { x: -8, z: -5, h: 12, w: 3, d: 3, color: 0x001528 },
      { x: 10, z: -8, h: 15, w: 4, d: 4, color: 0x001020 },
      { x: -12, z: 8, h: 10, w: 3, d: 3, color: 0x000f18 },
      { x: 8, z: 10, h: 18, w: 5, d: 5, color: 0x001530 },
      { x: 0, z: -15, h: 20, w: 6, d: 6, color: 0x000815 }
    ];
    
    structures.forEach(s => {
      const geometry = new THREE.BoxGeometry(s.w, s.h, s.d);
      const material = new THREE.MeshStandardMaterial({
        color: s.color,
        metalness: 0.7,
        roughness: 0.3,
        emissive: 0x002040,
        emissiveIntensity: 0.1
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(s.x, s.h / 2, s.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    });
  }
  
  createNeonElements() {
    this.neonElements = [];
    
    // Floating neon rings
    const ringPositions = [
      { x: -5, y: 3, z: 2 },
      { x: 3, y: 4, z: -3 },
      { x: -2, y: 2.5, z: 5 },
      { x: 6, y: 3.5, z: 1 }
    ];
    
    ringPositions.forEach((pos, i) => {
      const geometry = new THREE.TorusGeometry(0.8, 0.08, 16, 32);
      const material = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        emissive: 0x00ffff,
        emissiveIntensity: 2,
        metalness: 0.5,
        roughness: 0.2
      });
      const ring = new THREE.Mesh(geometry, material);
      ring.position.set(pos.x, pos.y, pos.z);
      ring.rotation.x = Math.random() * Math.PI;
      ring.rotation.y = Math.random() * Math.PI;
      this.scene.add(ring);
      this.neonElements.push({ mesh: ring, speed: 0.2 + Math.random() * 0.3 });
      
      // Point light for glow
      const light = new THREE.PointLight(0x00ffff, 1, 5);
      light.position.copy(ring.position);
      this.scene.add(light);
    });
    
    // Vertical neon strips on structures
    const stripPositions = [
      { x: -8, y: 6, z: -5 },
      { x: 10, y: 7, z: -8 },
      { x: 8, y: 9, z: 10 }
    ];
    
    stripPositions.forEach(pos => {
      const geometry = new THREE.BoxGeometry(0.2, 8, 0.2);
      const material = new THREE.MeshStandardMaterial({
        color: 0xff00ff,
        emissive: 0xff00ff,
        emissiveIntensity: 3,
        metalness: 0.9,
        roughness: 0.1
      });
      const strip = new THREE.Mesh(geometry, material);
      strip.position.set(pos.x, pos.y, pos.z);
      this.scene.add(strip);
      
      // Point light
      const light = new THREE.PointLight(0xff00ff, 0.8, 8);
      light.position.copy(strip.position);
      this.scene.add(light);
    });
  }
  
  createParticles() {
    const particleCount = 80;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02
      });
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    
    this.particles = new THREE.Points(geometry, material);
    this.particleVelocities = velocities;
    this.scene.add(this.particles);
  }
  
  update(deltaTime) {
    this.time += deltaTime;
    
    // Theme transition
    if (this.targetFogColor && this.themeTransitionProgress < 1) {
      this.themeTransitionProgress += deltaTime * 0.3; // 3-second transition
      if (this.themeTransitionProgress > 1) this.themeTransitionProgress = 1;
      
      // Lerp fog color
      this.scene.fog.color.lerp(this.targetFogColor, this.themeTransitionProgress * 0.1);
      
      // Update lighting based on theme
      if (this.currentTheme === 'slowdown') {
        this.keyLight.color.lerp(new THREE.Color(0x4fc3f7), deltaTime);
        this.keyLight.intensity = THREE.MathUtils.lerp(this.keyLight.intensity, 1.2, deltaTime);
        this.rimLight.intensity = THREE.MathUtils.lerp(this.rimLight.intensity, 0.5, deltaTime);
      } else if (this.currentTheme === 'race') {
        this.keyLight.color.lerp(new THREE.Color(0xff3030), deltaTime);
        this.keyLight.intensity = THREE.MathUtils.lerp(this.keyLight.intensity, 2.0, deltaTime);
        this.rimLight.color.lerp(new THREE.Color(0xff0000), deltaTime);
        this.rimLight.intensity = THREE.MathUtils.lerp(this.rimLight.intensity, 1.2, deltaTime);
      }
    }
    
    // Camera movement - faster in race mode
    const cameraSpeed = this.currentTheme === 'race' ? 0.08 : 0.05;
    this.cameraAngle += deltaTime * cameraSpeed;
    this.camera.position.x = Math.sin(this.cameraAngle) * 8;
    this.camera.position.z = Math.cos(this.cameraAngle) * 8;
    this.camera.lookAt(0, 2, 0);
    
    // Rotate neon elements - faster in race mode
    const rotationMultiplier = this.currentTheme === 'race' ? 1.5 : 1;
    this.neonElements.forEach(element => {
      element.mesh.rotation.x += deltaTime * element.speed * rotationMultiplier;
      element.mesh.rotation.y += deltaTime * element.speed * 0.7 * rotationMultiplier;
      
      // Update neon colors based on theme
      if (this.currentTheme === 'slowdown') {
        element.mesh.material.emissive.lerp(new THREE.Color(0x4fc3f7), deltaTime * 0.5);
        element.mesh.material.color.lerp(new THREE.Color(0x4fc3f7), deltaTime * 0.5);
      } else if (this.currentTheme === 'race') {
        element.mesh.material.emissive.lerp(new THREE.Color(0xff3030), deltaTime * 0.5);
        element.mesh.material.color.lerp(new THREE.Color(0xff3030), deltaTime * 0.5);
      }
    });
    
    // Animate particles
    const positions = this.particles.geometry.attributes.position.array;
    const particleSpeedMultiplier = this.currentTheme === 'race' ? 2 : 1;
    for (let i = 0; i < this.particleVelocities.length; i++) {
      const idx = i * 3;
      positions[idx] += this.particleVelocities[i].x * particleSpeedMultiplier;
      positions[idx + 1] += this.particleVelocities[i].y * particleSpeedMultiplier;
      positions[idx + 2] += this.particleVelocities[i].z * particleSpeedMultiplier;
      
      // Wrap particles
      if (Math.abs(positions[idx]) > 20) positions[idx] *= -1;
      if (positions[idx + 1] > 10) positions[idx + 1] = 0;
      if (positions[idx + 1] < 0) positions[idx + 1] = 10;
      if (Math.abs(positions[idx + 2]) > 20) positions[idx + 2] *= -1;
    }
    this.particles.geometry.attributes.position.needsUpdate = true;
    
    // Update particle color based on theme
    if (this.currentTheme === 'slowdown') {
      this.particles.material.color.lerp(new THREE.Color(0x4fc3f7), deltaTime * 0.5);
    } else if (this.currentTheme === 'race') {
      this.particles.material.color.lerp(new THREE.Color(0xff3030), deltaTime * 0.5);
    }
  }
  
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  
  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
