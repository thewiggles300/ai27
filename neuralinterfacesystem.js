// Neural Interface System - Post-singularity UI overhaul
export class NeuralInterfaceSystem {
  constructor() {
    this.active = false;
    this.nodes = [];
    this.connections = [];
    this.pulseAnimations = [];
    this.transitionDuration = 2000; // 2 seconds for neural transition
  }
  
  // Activate neural interface mode
  async activate() {
    if (this.active) return;
    
    console.log('Activating Neural Interface System');
    this.active = true;
    
    // Add neural CSS classes
    document.body.classList.add('neural-mode');
    
    // Transform all buttons to neural components
    await this.transformButtons();
    
    // Add neural overlay effects
    this.addNeuralOverlay();
    
    // Start neural pulse animations
    this.startNeuralPulses();
  }
  
  async transformButtons() {
    // Find all buttons and interactive elements
    const buttons = document.querySelectorAll('button:not(.neural-transformed)');
    
    buttons.forEach((button, index) => {
      setTimeout(() => {
        this.transformButtonToNeural(button);
      }, index * 100); // Stagger transformations
    });
  }
  
  transformButtonToNeural(button) {
    // Mark as transformed
    button.classList.add('neural-transformed');
    
    // Wrap button content
    const originalContent = button.innerHTML;
    
    // Create neural structure
    button.innerHTML = `
      <div class="neural-button-container">
        <div class="neural-pulse-ring"></div>
        <div class="neural-pulse-ring neural-pulse-2"></div>
        <div class="neural-core">
          <div class="neural-hexagon">
            <div class="neural-hexagon-inner"></div>
          </div>
          <div class="neural-content">${originalContent}</div>
          <svg class="neural-connections" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" class="neural-orbit" />
            <circle cx="50" cy="5" r="3" class="neural-node" />
            <circle cx="95" cy="50" r="3" class="neural-node" />
            <circle cx="50" cy="95" r="3" class="neural-node" />
            <circle cx="5" cy="50" r="3" class="neural-node" />
          </svg>
        </div>
        <div class="neural-particles"></div>
      </div>
    `;
    
    // Add neural particles
    this.addNeuralParticles(button);
    
    // Add hover effects
    this.addNeuralHoverEffects(button);
  }
  
  addNeuralParticles(element) {
    const particlesContainer = element.querySelector('.neural-particles');
    if (!particlesContainer) return;
    
    // Create floating data particles
    for (let i = 0; i < 6; i++) {
      const particle = document.createElement('div');
      particle.className = 'neural-particle';
      particle.style.cssText = `
        --particle-delay: ${Math.random() * 2}s;
        --particle-duration: ${2 + Math.random() * 3}s;
        --particle-x: ${Math.random() * 100}%;
        --particle-y: ${Math.random() * 100}%;
      `;
      particlesContainer.appendChild(particle);
    }
  }
  
  addNeuralHoverEffects(button) {
    button.addEventListener('mouseenter', () => {
      // Trigger neural activation animation
      button.classList.add('neural-activated');
      
      // Create ripple effect
      this.createNeuralRipple(button);
      
      // Emit data pulse
      this.emitDataPulse(button);
    });
    
    button.addEventListener('mouseleave', () => {
      button.classList.remove('neural-activated');
    });
    
    button.addEventListener('click', (e) => {
      // Neural feedback burst
      this.createNeuralBurst(button, e);
      
      // Haptic-style flash
      button.classList.add('neural-clicked');
      setTimeout(() => {
        button.classList.remove('neural-clicked');
      }, 300);
    });
  }
  
  createNeuralRipple(button) {
    const ripple = document.createElement('div');
    ripple.className = 'neural-ripple';
    
    const core = button.querySelector('.neural-core');
    if (!core) return;
    
    core.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 1000);
  }
  
  emitDataPulse(button) {
    const connections = button.querySelectorAll('.neural-node');
    connections.forEach((node, index) => {
      setTimeout(() => {
        node.classList.add('neural-pulse-active');
        setTimeout(() => {
          node.classList.remove('neural-pulse-active');
        }, 500);
      }, index * 100);
    });
  }
  
  createNeuralBurst(button, event) {
    const burstCount = 8;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    for (let i = 0; i < burstCount; i++) {
      const angle = (i / burstCount) * Math.PI * 2;
      const distance = 30 + Math.random() * 20;
      
      const burst = document.createElement('div');
      burst.className = 'neural-burst-particle';
      burst.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: #00FFFF;
        border-radius: 50%;
        pointer-events: none;
        box-shadow: 0 0 10px #00FFFF;
        animation: neuralBurstParticle 0.6s ease-out forwards;
        --burst-x: ${Math.cos(angle) * distance}px;
        --burst-y: ${Math.sin(angle) * distance}px;
      `;
      
      button.appendChild(burst);
      
      setTimeout(() => burst.remove(), 600);
    }
  }
  
  addNeuralOverlay() {
    // Create neural grid overlay
    const overlay = document.createElement('div');
    overlay.className = 'neural-overlay';
    overlay.innerHTML = `
      <svg class="neural-grid" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="neuralGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0, 255, 255, 0.1)" stroke-width="0.5"/>
          </pattern>
          <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:rgba(0,255,255,0.2);stop-opacity:1" />
            <stop offset="50%" style="stop-color:rgba(0,255,255,0);stop-opacity:1" />
            <stop offset="100%" style="stop-color:rgba(0,255,255,0.1);stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#neuralGrid)" />
        <rect width="100" height="100" fill="url(#neuralGradient)" />
      </svg>
      <canvas class="neural-particles-canvas" id="neuralParticlesCanvas"></canvas>
    `;
    
    document.body.appendChild(overlay);
    
    // Initialize particle system
    this.initNeuralParticleSystem();
  }
  
  initNeuralParticleSystem() {
    const canvas = document.getElementById('neuralParticlesCanvas');
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    // Create neural particles
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulsePhase += 0.02;
        
        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        // Pulsing opacity
        const pulse = Math.sin(p.pulsePhase) * 0.3 + 0.7;
        
        // Draw particle
        ctx.fillStyle = `rgba(0, 255, 255, ${p.opacity * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw connections to nearby particles
        particles.forEach(p2 => {
          const dx = p2.x - p.x;
          const dy = p2.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150 && distance > 0) {
            const opacity = (1 - distance / 150) * 0.3;
            ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      
      if (this.active) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  startNeuralPulses() {
    // Periodic neural pulse across all buttons
    setInterval(() => {
      if (!this.active) return;
      
      const buttons = document.querySelectorAll('.neural-transformed');
      buttons.forEach((button, index) => {
        setTimeout(() => {
          const pulseRing = button.querySelector('.neural-pulse-ring');
          if (pulseRing) {
            pulseRing.style.animation = 'none';
            setTimeout(() => {
              pulseRing.style.animation = '';
            }, 10);
          }
        }, index * 50);
      });
    }, 5000); // Every 5 seconds
  }
  
  // Transform specific UI elements
  transformVoyageLogButtons() {
    // Target Voyage Log export and stats buttons
    const exportBtn = document.getElementById('export-voyage-log');
    const compareBtn = document.getElementById('compare-players');
    
    if (exportBtn && !exportBtn.classList.contains('neural-transformed')) {
      this.transformButtonToNeural(exportBtn);
    }
    
    if (compareBtn && !compareBtn.classList.contains('neural-transformed')) {
      this.transformButtonToNeural(compareBtn);
    }
  }
  
  transformScrubberControls() {
    // Target timeline scrubber buttons
    const scrubberBtns = document.querySelectorAll('.scrubber-btn');
    scrubberBtns.forEach(btn => {
      if (!btn.classList.contains('neural-transformed')) {
        this.transformButtonToNeural(btn);
      }
    });
  }
  
  transformAudioToggle() {
    // Target audio toggle button
    const audioBtn = document.getElementById('audio-toggle');
    if (audioBtn && !audioBtn.classList.contains('neural-transformed')) {
      this.transformButtonToNeural(audioBtn);
    }
  }
  
  // Deactivate neural interface
  deactivate() {
    if (!this.active) return;
    
    console.log('Deactivating Neural Interface System');
    this.active = false;
    
    // Remove neural classes
    document.body.classList.remove('neural-mode');
    
    // Remove overlay
    const overlay = document.querySelector('.neural-overlay');
    if (overlay) {
      overlay.remove();
    }
    
    // Restore original buttons
    const buttons = document.querySelectorAll('.neural-transformed');
    buttons.forEach(button => {
      button.classList.remove('neural-transformed');
      button.classList.remove('neural-activated');
      button.classList.remove('neural-clicked');
    });
  }
  
  // Create neural text effect for headers
  createNeuralText(element) {
    const text = element.textContent;
    element.innerHTML = '';
    element.classList.add('neural-text');
    
    text.split('').forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.className = 'neural-char';
      span.style.animationDelay = `${index * 0.03}s`;
      element.appendChild(span);
    });
  }
  
  // Create neural loading indicator
  createNeuralLoader() {
    const loader = document.createElement('div');
    loader.className = 'neural-loader';
    loader.innerHTML = `
      <div class="neural-loader-ring"></div>
      <div class="neural-loader-ring neural-loader-ring-2"></div>
      <div class="neural-loader-ring neural-loader-ring-3"></div>
      <div class="neural-loader-core">
        <div class="neural-loader-pulse"></div>
      </div>
    `;
    return loader;
  }
}
