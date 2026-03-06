// Glitch Overlay - Progressive digital distortion system
export class GlitchOverlay {
  constructor() {
    this.container = null;
    this.canvas = null;
    this.ctx = null;
    this.animationId = null;
    this.isActive = false;
    
    // Glitch intensity (0-1)
    this.intensity = 0;
    this.targetIntensity = 0;
    
    // Glitch parameters
    this.glitchLayers = [];
    this.scanlineOffset = 0;
    this.rgbSplitAmount = 0;
    this.blockGlitches = [];
    this.noiseOpacity = 0;
    
    // Timing
    this.time = 0;
    this.lastGlitchTime = 0;
    this.glitchInterval = 2000; // ms between major glitches
    
    // Progressive phases
    this.phase = 0; // 0-5 (increasing severity)
  }
  
  initialize() {
    if (this.container) return; // Already initialized
    
    // Create container
    this.container = document.createElement('div');
    this.container.id = 'glitch-overlay';
    this.container.style.position = 'fixed';
    this.container.style.inset = '0';
    this.container.style.pointerEvents = 'none';
    this.container.style.zIndex = '200';
    this.container.style.opacity = '0';
    this.container.style.transition = 'opacity 0.5s ease';
    this.container.style.mixBlendMode = 'screen';
    
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    
    this.ctx = this.canvas.getContext('2d');
    this.ctx.scale(dpr, dpr);
    
    this.container.appendChild(this.canvas);
    document.body.appendChild(this.container);
    
    console.log('Glitch overlay initialized');
  }
  
  start() {
    if (this.isActive) return;
    
    if (!this.container) {
      this.initialize();
    }
    
    this.isActive = true;
    this.container.style.opacity = '1';
    this.animate();
  }
  
  stop() {
    this.isActive = false;
    this.targetIntensity = 0;
    
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    if (this.container) {
      this.container.style.opacity = '0';
      setTimeout(() => {
        if (this.container && this.container.parentElement) {
          this.container.remove();
          this.container = null;
          this.canvas = null;
          this.ctx = null;
        }
      }, 500);
    }
  }
  
  setIntensity(intensity) {
    // intensity: 0 (none) to 1 (maximum distortion)
    this.targetIntensity = Math.max(0, Math.min(1, intensity));
    
    // Set phase based on intensity
    if (intensity < 0.15) this.phase = 0; // Minimal
    else if (intensity < 0.35) this.phase = 1; // Light
    else if (intensity < 0.55) this.phase = 2; // Moderate
    else if (intensity < 0.75) this.phase = 3; // Heavy
    else if (intensity < 0.9) this.phase = 4; // Critical
    else this.phase = 5; // Catastrophic
  }
  
  animate() {
    if (!this.isActive) return;
    
    this.animationId = requestAnimationFrame(() => this.animate());
    
    if (!this.ctx) return;
    
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    
    // Smooth intensity transition
    this.intensity += (this.targetIntensity - this.intensity) * 0.05;
    
    // Clear canvas
    this.ctx.clearRect(0, 0, width, height);
    
    // Update time
    this.time += 16; // ~60fps
    this.scanlineOffset = (this.scanlineOffset + 2) % height;
    
    // Draw glitch effects based on intensity
    if (this.intensity > 0.05) {
      this.drawScanlines(width, height);
      this.drawRGBSplit(width, height);
      this.drawBlockGlitches(width, height);
      this.drawDigitalNoise(width, height);
      this.drawDataCorruption(width, height);
    }
    
    // Major glitch bursts
    if (this.time - this.lastGlitchTime > this.glitchInterval) {
      this.triggerGlitchBurst();
      this.lastGlitchTime = this.time;
      this.glitchInterval = 1000 + Math.random() * 3000 * (1 - this.intensity);
    }
  }
  
  drawScanlines(width, height) {
    this.ctx.save();
    
    const lineSpacing = Math.max(2, 6 - this.phase);
    const opacity = 0.05 + this.intensity * 0.15;
    
    this.ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
    this.ctx.lineWidth = 1;
    
    for (let y = this.scanlineOffset; y < height; y += lineSpacing) {
      // Random flicker
      if (Math.random() > 0.7) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(width, y);
        this.ctx.stroke();
      }
    }
    
    this.ctx.restore();
  }
  
  drawRGBSplit(width, height) {
    if (this.phase < 1) return;
    
    this.ctx.save();
    
    const splitAmount = this.intensity * 5 * (1 + this.phase * 0.5);
    
    // Cyan channel
    this.ctx.fillStyle = `rgba(0, 255, 255, ${0.1 * this.intensity})`;
    this.ctx.fillRect(splitAmount, 0, width - splitAmount * 2, height);
    
    // Magenta channel
    this.ctx.fillStyle = `rgba(255, 0, 255, ${0.08 * this.intensity})`;
    this.ctx.fillRect(-splitAmount, 0, width + splitAmount * 2, height);
    
    this.ctx.restore();
  }
  
  drawBlockGlitches(width, height) {
    if (this.phase < 2) return;
    
    // Update block glitches
    if (Math.random() < 0.1 * this.intensity) {
      const blockCount = Math.floor(this.phase * 2 * this.intensity);
      this.blockGlitches = [];
      
      for (let i = 0; i < blockCount; i++) {
        this.blockGlitches.push({
          x: Math.random() * width,
          y: Math.random() * height,
          width: 50 + Math.random() * 200,
          height: 10 + Math.random() * 40,
          offsetX: (Math.random() - 0.5) * 40 * this.intensity,
          color: Math.random() > 0.5 ? 'cyan' : 'magenta',
          opacity: 0.2 + Math.random() * 0.3,
          lifetime: 100 + Math.random() * 200
        });
      }
    }
    
    // Draw and update blocks
    this.blockGlitches = this.blockGlitches.filter(block => {
      block.lifetime--;
      
      if (block.lifetime > 0) {
        this.ctx.save();
        
        if (block.color === 'cyan') {
          this.ctx.fillStyle = `rgba(0, 255, 255, ${block.opacity * this.intensity})`;
        } else {
          this.ctx.fillStyle = `rgba(255, 0, 255, ${block.opacity * this.intensity})`;
        }
        
        this.ctx.fillRect(
          block.x + block.offsetX,
          block.y,
          block.width,
          block.height
        );
        
        this.ctx.restore();
        return true;
      }
      
      return false;
    });
  }
  
  drawDigitalNoise(width, height) {
    if (this.phase < 3) return;
    
    this.ctx.save();
    
    const noiseAmount = this.intensity * 0.15;
    const pixelSize = Math.max(1, 4 - this.phase);
    
    for (let i = 0; i < 50 * this.phase; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const brightness = Math.random() * 255;
      
      this.ctx.fillStyle = `rgba(${brightness}, ${brightness}, ${brightness}, ${noiseAmount})`;
      this.ctx.fillRect(x, y, pixelSize, pixelSize);
    }
    
    this.ctx.restore();
  }
  
  drawDataCorruption(width, height) {
    if (this.phase < 4) return;
    
    this.ctx.save();
    
    const lineCount = Math.floor(5 * this.intensity * this.phase);
    
    for (let i = 0; i < lineCount; i++) {
      const y = Math.random() * height;
      const lineHeight = 1 + Math.random() * 3;
      const offset = (Math.random() - 0.5) * 60 * this.intensity;
      
      // Displaced horizontal line
      this.ctx.fillStyle = Math.random() > 0.5 
        ? `rgba(0, 255, 255, ${0.3 * this.intensity})`
        : `rgba(255, 0, 255, ${0.3 * this.intensity})`;
      
      this.ctx.fillRect(offset, y, width, lineHeight);
    }
    
    this.ctx.restore();
  }
  
  triggerGlitchBurst() {
    if (!this.ctx) return;
    
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    
    this.ctx.save();
    
    // Flash effect
    const flashIntensity = 0.1 + this.intensity * 0.3;
    this.ctx.fillStyle = Math.random() > 0.5
      ? `rgba(0, 255, 255, ${flashIntensity})`
      : `rgba(255, 0, 255, ${flashIntensity})`;
    this.ctx.fillRect(0, 0, width, height);
    
    // Vertical displacement bars
    const barCount = Math.floor(3 + this.phase * 2);
    for (let i = 0; i < barCount; i++) {
      const barY = Math.random() * height;
      const barHeight = 20 + Math.random() * 100;
      const offset = (Math.random() - 0.5) * 100 * this.intensity;
      
      this.ctx.fillStyle = `rgba(0, 0, 0, ${0.5 * this.intensity})`;
      this.ctx.fillRect(offset, barY, width, barHeight);
    }
    
    this.ctx.restore();
  }
  
  // Helper method to set intensity based on scene progression
  setPhaseByScene(sceneIndex, totalScenes) {
    // Calculate intensity based on scene progression
    const progress = sceneIndex / totalScenes;
    
    // Map progression to intensity curve
    // Starts slow, accelerates dramatically in final third
    let intensity = 0;
    
    if (progress < 0.2) {
      intensity = progress * 0.5; // 0 -> 0.1
    } else if (progress < 0.4) {
      intensity = 0.1 + (progress - 0.2) * 0.75; // 0.1 -> 0.25
    } else if (progress < 0.6) {
      intensity = 0.25 + (progress - 0.4) * 1.0; // 0.25 -> 0.45
    } else if (progress < 0.8) {
      intensity = 0.45 + (progress - 0.6) * 1.5; // 0.45 -> 0.75
    } else {
      intensity = 0.75 + (progress - 0.8) * 1.25; // 0.75 -> 1.0
    }
    
    this.setIntensity(intensity);
  }
  
  // Trigger temporary intensity spike
  spike(amount = 0.3, duration = 500) {
    const originalTarget = this.targetIntensity;
    this.setIntensity(Math.min(1, this.targetIntensity + amount));
    
    setTimeout(() => {
      this.setIntensity(originalTarget);
    }, duration);
  }
  
  dispose() {
    this.stop();
  }
}
