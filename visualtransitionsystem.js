// Visual Transition System - Syncs background colors and starfield with audio phases
export class VisualTransitionSystem {
  constructor() {
    this.currentPhase = null;
    this.starfield = null;
    this.backgroundLayer = null;
    this.stars = [];
    this.animationFrame = null;
    
    // Phase-specific visual configurations
    this.visualConfigs = {
      early: {
        backgroundColor: { r: 10, g: 15, b: 30 }, // Dark blue-black
        starDensity: 100,
        starColor: { r: 200, g: 200, b: 255 },
        starTwinkleSpeed: 2,
        particleSpeed: 0.5,
        nebulae: false
      },
      acceleration: {
        backgroundColor: { r: 15, g: 10, b: 25 }, // Darker purple tint
        starDensity: 120,
        starColor: { r: 220, g: 180, b: 255 },
        starTwinkleSpeed: 3,
        particleSpeed: 0.8,
        nebulae: false
      },
      countdown: {
        backgroundColor: { r: 20, g: 5, b: 20 }, // Deep purple-black
        starDensity: 150,
        starColor: { r: 255, g: 150, b: 200 },
        starTwinkleSpeed: 5,
        particleSpeed: 1.2,
        nebulae: false
      },
      execution: {
        backgroundColor: { r: 5, g: 0, b: 5 }, // Almost pure black
        starDensity: 50, // Stars fade during extinction
        starColor: { r: 100, g: 100, b: 100 },
        starTwinkleSpeed: 0.5,
        particleSpeed: 0.1,
        nebulae: false
      },
      posthuman: {
        backgroundColor: { r: 5, g: 10, b: 20 }, // Cold blue-black
        starDensity: 180,
        starColor: { r: 150, g: 200, b: 255 },
        starTwinkleSpeed: 1.5,
        particleSpeed: 0.6,
        nebulae: false
      },
      cosmic: {
        backgroundColor: { r: 2, g: 5, b: 10 }, // Deep space black
        starDensity: 300, // Dyson swarm collectors appear as "stars"
        starColor: { r: 255, g: 220, b: 180 }, // Warm collector glow
        starTwinkleSpeed: 4,
        particleSpeed: 2.0, // Fast construction activity
        nebulae: true, // Add construction dust/debris
        collectorGlow: true, // Special effect for collectors
        constructionFlashes: true
      },
      void: {
        backgroundColor: { r: 0, g: 0, b: 2 }, // Void black
        starDensity: 80, // Sparse, distant galaxies
        starColor: { r: 100, g: 120, b: 150 },
        starTwinkleSpeed: 0.3,
        particleSpeed: 0.1,
        nebulae: false
      }
    };
  }
  
  initialize() {
    // Create background overlay layer
    this.backgroundLayer = document.createElement('div');
    this.backgroundLayer.className = 'visual-transition-background';
    this.backgroundLayer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: -1;
      pointer-events: none;
      transition: background-color 4s ease;
    `;
    document.body.insertBefore(this.backgroundLayer, document.body.firstChild);
    
    // Create starfield canvas
    this.starfield = document.createElement('canvas');
    this.starfield.className = 'visual-transition-starfield';
    this.starfield.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: -1;
      pointer-events: none;
    `;
    document.body.insertBefore(this.starfield, this.backgroundLayer.nextSibling);
    
    // Set canvas size
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    
    this.ctx = this.starfield.getContext('2d');
    
    // Initialize with early phase
    this.transitionToPhase('early');
    this.startAnimation();
    
    console.log('Visual Transition System initialized');
  }
  
  resizeCanvas() {
    if (!this.starfield) return;
    this.starfield.width = window.innerWidth;
    this.starfield.height = window.innerHeight;
  }
  
  transitionToPhase(phaseName, duration = 4000) {
    const config = this.visualConfigs[phaseName];
    if (!config) return;
    
    console.log(`Transitioning visuals to phase: ${phaseName}`);
    this.currentPhase = phaseName;
    
    // Transition background color
    const bgColor = `rgb(${config.backgroundColor.r}, ${config.backgroundColor.g}, ${config.backgroundColor.b})`;
    this.backgroundLayer.style.backgroundColor = bgColor;
    
    // Transition starfield density
    this.updateStarfield(config, duration);
  }
  
  updateStarfield(config, duration) {
    const targetDensity = config.starDensity;
    const currentDensity = this.stars.length;
    
    // Smoothly transition star count
    if (targetDensity > currentDensity) {
      // Add stars
      const toAdd = targetDensity - currentDensity;
      for (let i = 0; i < toAdd; i++) {
        setTimeout(() => {
          this.addStar(config);
        }, (i / toAdd) * duration);
      }
    } else if (targetDensity < currentDensity) {
      // Remove stars
      const toRemove = currentDensity - targetDensity;
      for (let i = 0; i < toRemove; i++) {
        setTimeout(() => {
          if (this.stars.length > 0) {
            this.stars.pop();
          }
        }, (i / toRemove) * duration);
      }
    }
    
    // Update existing stars' properties gradually
    this.stars.forEach((star, index) => {
      setTimeout(() => {
        star.targetColor = config.starColor;
        star.twinkleSpeed = config.starTwinkleSpeed;
        star.speed = config.particleSpeed;
      }, (index / this.stars.length) * duration);
    });
  }
  
  addStar(config) {
    const star = {
      x: Math.random() * this.starfield.width,
      y: Math.random() * this.starfield.height,
      z: Math.random() * 1000, // Depth for parallax
      size: Math.random() * 2 + 0.5,
      color: { ...config.starColor },
      targetColor: { ...config.starColor },
      brightness: Math.random() * 0.5 + 0.5,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: config.starTwinkleSpeed,
      speed: config.particleSpeed,
      // Special properties for cosmic phase
      isCollector: config.collectorGlow && Math.random() > 0.7,
      collectorPhase: Math.random() * Math.PI * 2
    };
    
    this.stars.push(star);
  }
  
  startAnimation() {
    const animate = () => {
      this.render();
      this.animationFrame = requestAnimationFrame(animate);
    };
    animate();
  }
  
  render() {
    if (!this.ctx || !this.starfield) return;
    
    const config = this.visualConfigs[this.currentPhase] || this.visualConfigs.early;
    
    // Clear canvas
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Slight trail effect
    this.ctx.fillRect(0, 0, this.starfield.width, this.starfield.height);
    
    // Render nebulae if enabled (cosmic phase)
    if (config.nebulae) {
      this.renderNebulae();
    }
    
    // Render stars
    this.stars.forEach((star, index) => {
      // Update star properties (smooth color transition)
      if (star.color.r !== star.targetColor.r) {
        star.color.r += (star.targetColor.r - star.color.r) * 0.01;
        star.color.g += (star.targetColor.g - star.color.g) * 0.01;
        star.color.b += (star.targetColor.b - star.color.b) * 0.01;
      }
      
      // Parallax movement based on depth
      star.x -= star.speed * (1000 / star.z);
      if (star.x < 0) {
        star.x = this.starfield.width;
        star.y = Math.random() * this.starfield.height;
      }
      
      // Twinkling effect
      star.twinklePhase += star.twinkleSpeed * 0.02;
      const twinkleBrightness = (Math.sin(star.twinklePhase) + 1) * 0.5;
      const brightness = star.brightness * twinkleBrightness;
      
      // Calculate screen position with parallax
      const scale = 1000 / (1000 + star.z);
      const screenX = star.x;
      const screenY = star.y;
      const screenSize = star.size * scale;
      
      // Special rendering for collectors (cosmic phase)
      if (star.isCollector && config.collectorGlow) {
        this.renderCollector(star, screenX, screenY, screenSize, brightness);
      } else {
        // Normal star rendering
        const alpha = brightness * scale;
        this.ctx.fillStyle = `rgba(${Math.round(star.color.r)}, ${Math.round(star.color.g)}, ${Math.round(star.color.b)}, ${alpha})`;
        this.ctx.beginPath();
        this.ctx.arc(screenX, screenY, screenSize, 0, Math.PI * 2);
        this.ctx.fill();
      }
    });
    
    // Construction flashes (cosmic phase)
    if (config.constructionFlashes && Math.random() > 0.95) {
      this.renderConstructionFlash();
    }
  }
  
  renderCollector(star, x, y, size, brightness) {
    // Collectors have a distinct orange/yellow glow
    const glowSize = size * 3;
    
    // Outer glow
    const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, glowSize);
    gradient.addColorStop(0, `rgba(255, 200, 100, ${brightness * 0.8})`);
    gradient.addColorStop(0.5, `rgba(255, 150, 50, ${brightness * 0.3})`);
    gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
    
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(x, y, glowSize, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Core
    this.ctx.fillStyle = `rgba(255, 220, 180, ${brightness})`;
    this.ctx.beginPath();
    this.ctx.arc(x, y, size, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Pulsing effect
    star.collectorPhase += 0.05;
    const pulse = (Math.sin(star.collectorPhase) + 1) * 0.5;
    
    // Add pulse ring
    if (pulse > 0.8) {
      this.ctx.strokeStyle = `rgba(255, 200, 100, ${(pulse - 0.8) * 2})`;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(x, y, size * (1 + (pulse - 0.8) * 5), 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }
  
  renderNebulae() {
    // Subtle nebula clouds for cosmic phase (construction dust/debris)
    const nebulaCount = 3;
    const time = Date.now() * 0.0001;
    
    for (let i = 0; i < nebulaCount; i++) {
      const x = (Math.sin(time + i) * 0.5 + 0.5) * this.starfield.width;
      const y = (Math.cos(time * 0.7 + i) * 0.5 + 0.5) * this.starfield.height;
      const size = 200 + Math.sin(time * 2 + i) * 50;
      
      const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, 'rgba(100, 50, 20, 0.05)');
      gradient.addColorStop(0.5, 'rgba(80, 40, 10, 0.02)');
      gradient.addColorStop(1, 'rgba(60, 30, 0, 0)');
      
      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(x, y, size, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }
  
  renderConstructionFlash() {
    // Random construction flash (welding/laser activity)
    const x = Math.random() * this.starfield.width;
    const y = Math.random() * this.starfield.height;
    const intensity = Math.random() * 0.5 + 0.5;
    
    // Bright flash
    const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, 30);
    gradient.addColorStop(0, `rgba(255, 255, 255, ${intensity})`);
    gradient.addColorStop(0.3, `rgba(150, 200, 255, ${intensity * 0.5})`);
    gradient.addColorStop(1, 'rgba(100, 150, 255, 0)');
    
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(x, y, 30, 0, Math.PI * 2);
    this.ctx.fill();
  }
  
  // Trigger visual effect synchronized with audio events
  triggerCollectorDeploymentEffect(position = null) {
    if (!this.ctx) return;
    
    const config = this.visualConfigs.cosmic;
    if (!config) return;
    
    // Add a new collector star at specified position or random
    const star = {
      x: position ? position.x * 100 + this.starfield.width / 2 : Math.random() * this.starfield.width,
      y: position ? position.y * 100 + this.starfield.height / 2 : Math.random() * this.starfield.height,
      z: position ? Math.abs(position.z) * 100 : Math.random() * 500,
      size: 2,
      color: { r: 255, g: 220, b: 180 },
      targetColor: { r: 255, g: 220, b: 180 },
      brightness: 1,
      twinklePhase: 0,
      twinkleSpeed: 4,
      speed: 2,
      isCollector: true,
      collectorPhase: 0
    };
    
    this.stars.push(star);
    
    // Create deployment flash at that location
    setTimeout(() => {
      if (!this.ctx) return;
      const gradient = this.ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, 50);
      gradient.addColorStop(0, 'rgba(255, 200, 100, 1)');
      gradient.addColorStop(0.5, 'rgba(255, 150, 50, 0.5)');
      gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
      
      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, 50, 0, Math.PI * 2);
      this.ctx.fill();
    }, 50);
  }
  
  triggerLaserBurstEffect() {
    // Create multiple flash effects for laser burst
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.renderConstructionFlash();
      }, i * 50);
    }
  }
  
  dispose() {
    console.log('Disposing Visual Transition System');
    
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    
    if (this.starfield && this.starfield.parentNode) {
      this.starfield.parentNode.removeChild(this.starfield);
    }
    
    if (this.backgroundLayer && this.backgroundLayer.parentNode) {
      this.backgroundLayer.parentNode.removeChild(this.backgroundLayer);
    }
    
    this.stars = [];
  }
}
