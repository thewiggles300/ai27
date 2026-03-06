// Memory Leak Effect - UI duplication and drift system
export class MemoryLeakEffect {
  constructor() {
    this.isActive = false;
    this.intensity = 0;
    this.targetIntensity = 0;
    this.clones = [];
    this.driftElements = [];
    this.animationId = null;
    this.observer = null;
    
    // Effect parameters
    this.maxClones = 20;
    this.cloneInterval = 2000; // ms between clone spawns
    this.lastCloneTime = 0;
    this.time = 0;
    
    // Drift parameters
    this.driftSpeed = 0.5;
    this.driftAmount = 10;
    
    // Phase thresholds
    this.minIntensity = 0.7; // Start at 70% intensity
  }
  
  start() {
    if (this.isActive) return;
    
    this.isActive = true;
    this.time = 0;
    this.lastCloneTime = 0;
    
    // Start mutation observer to track new elements
    this.startObserver();
    
    // Start animation loop
    this.animate();
    
    console.log('Memory leak effect started');
  }
  
  stop() {
    if (!this.isActive) return;
    
    this.isActive = false;
    this.targetIntensity = 0;
    
    // Stop observer
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    
    // Stop animation
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    // Clean up all clones
    this.cleanupClones();
    
    // Reset drift on all elements
    this.driftElements.forEach(el => {
      if (el.element && el.element.style) {
        el.element.style.transform = '';
      }
    });
    this.driftElements = [];
    
    console.log('Memory leak effect stopped');
  }
  
  setIntensity(intensity) {
    this.targetIntensity = Math.max(0, Math.min(1, intensity));
  }
  
  animate() {
    if (!this.isActive) return;
    
    this.animationId = requestAnimationFrame(() => this.animate());
    
    // Smooth intensity transition
    this.intensity += (this.targetIntensity - this.intensity) * 0.05;
    
    // Only activate effects when intensity is high enough
    if (this.intensity < this.minIntensity) {
      return;
    }
    
    this.time += 16; // ~60fps
    
    // Create clones
    if (this.time - this.lastCloneTime > this.cloneInterval) {
      this.createClone();
      this.lastCloneTime = this.time;
      // Clone interval gets faster with intensity
      this.cloneInterval = 2000 * (1 - (this.intensity - this.minIntensity) * 0.8);
    }
    
    // Update existing clones
    this.updateClones();
    
    // Update drifting elements
    this.updateDrift();
  }
  
  startObserver() {
    // Watch for new UI elements to add to drift list
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            this.addToDriftList(node);
          }
        });
      });
    });
    
    this.observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  
  addToDriftList(element) {
    // Only track certain types of elements
    const trackableSelectors = [
      '.choice-button',
      '.email-modal',
      '.singularity-dialogue',
      '.singularity-narrative',
      '.neural-core',
      '.gallery-moment',
      '.execution-phase',
      '.voyage-log-entry',
      '.hud',
      '.neural-button-container'
    ];
    
    // Check if element or its children match trackable selectors
    if (trackableSelectors.some(selector => element.matches?.(selector))) {
      if (!this.driftElements.find(el => el.element === element)) {
        this.driftElements.push({
          element: element,
          baseX: 0,
          baseY: 0,
          driftX: 0,
          driftY: 0,
          driftSpeedX: (Math.random() - 0.5) * this.driftSpeed,
          driftSpeedY: (Math.random() - 0.5) * this.driftSpeed,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    
    // Recursively check children
    element.querySelectorAll?.(trackableSelectors.join(',')).forEach(child => {
      if (!this.driftElements.find(el => el.element === child)) {
        this.driftElements.push({
          element: child,
          baseX: 0,
          baseY: 0,
          driftX: 0,
          driftY: 0,
          driftSpeedX: (Math.random() - 0.5) * this.driftSpeed,
          driftSpeedY: (Math.random() - 0.5) * this.driftSpeed,
          phase: Math.random() * Math.PI * 2
        });
      }
    });
  }
  
  createClone() {
    if (this.clones.length >= this.maxClones) {
      // Remove oldest clone
      const oldClone = this.clones.shift();
      if (oldClone && oldClone.element && oldClone.element.parentElement) {
        oldClone.element.remove();
      }
    }
    
    // Find visible UI elements to clone
    const clonableElements = document.querySelectorAll(`
      .choice-button:not(.memory-leak-clone),
      .email-modal:not(.memory-leak-clone),
      .singularity-dialogue:not(.memory-leak-clone),
      .singularity-speaker:not(.memory-leak-clone),
      .neural-core:not(.memory-leak-clone),
      .gallery-moment:not(.memory-leak-clone),
      .execution-phase:not(.memory-leak-clone),
      .hud-line:not(.memory-leak-clone)
    `);
    
    if (clonableElements.length === 0) return;
    
    // Pick random element
    const original = clonableElements[Math.floor(Math.random() * clonableElements.length)];
    
    // Skip if element is not visible
    const rect = original.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    
    // Create clone
    const clone = original.cloneNode(true);
    clone.classList.add('memory-leak-clone');
    
    // Position clone at original location
    clone.style.position = 'fixed';
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.margin = '0';
    clone.style.zIndex = '190';
    clone.style.pointerEvents = 'none';
    clone.style.opacity = '0.6';
    clone.style.filter = 'blur(0.5px)';
    
    // Add glitch coloring
    if (Math.random() > 0.5) {
      clone.style.mixBlendMode = 'screen';
      clone.style.color = '#00FFFF';
    } else {
      clone.style.mixBlendMode = 'screen';
      clone.style.color = '#FF00FF';
    }
    
    document.body.appendChild(clone);
    
    // Track clone
    this.clones.push({
      element: clone,
      age: 0,
      maxAge: 3000 + Math.random() * 4000,
      velocityX: (Math.random() - 0.5) * 2,
      velocityY: (Math.random() - 0.5) * 2 - 0.5, // Slight downward bias
      x: rect.left,
      y: rect.top,
      opacity: 0.6
    });
  }
  
  updateClones() {
    this.clones = this.clones.filter(clone => {
      clone.age += 16;
      
      // Remove old clones
      if (clone.age > clone.maxAge) {
        if (clone.element && clone.element.parentElement) {
          // Fade out
          clone.element.style.transition = 'opacity 0.5s';
          clone.element.style.opacity = '0';
          setTimeout(() => {
            if (clone.element && clone.element.parentElement) {
              clone.element.remove();
            }
          }, 500);
        }
        return false;
      }
      
      // Update position
      clone.x += clone.velocityX * (this.intensity - this.minIntensity + 0.5);
      clone.y += clone.velocityY * (this.intensity - this.minIntensity + 0.5);
      
      // Add some wobble
      const wobble = Math.sin(clone.age * 0.01) * 2;
      
      // Fade out as it ages
      const ageFactor = 1 - (clone.age / clone.maxAge);
      clone.opacity = 0.6 * ageFactor;
      
      // Apply transforms
      if (clone.element && clone.element.style) {
        clone.element.style.transform = `translate(${clone.x - parseFloat(clone.element.style.left)}px, ${clone.y - parseFloat(clone.element.style.top)}px) rotate(${wobble}deg)`;
        clone.element.style.opacity = clone.opacity.toString();
      }
      
      return true;
    });
  }
  
  updateDrift() {
    const driftIntensity = (this.intensity - this.minIntensity) / (1 - this.minIntensity);
    const maxDrift = this.driftAmount * driftIntensity;
    
    this.driftElements = this.driftElements.filter(driftEl => {
      // Check if element still exists
      if (!driftEl.element || !document.body.contains(driftEl.element)) {
        return false;
      }
      
      // Update drift with sine wave
      driftEl.phase += 0.02;
      driftEl.driftX += driftEl.driftSpeedX * driftIntensity;
      driftEl.driftY += driftEl.driftSpeedY * driftIntensity;
      
      // Add oscillation
      const oscillation = Math.sin(driftEl.phase) * 3 * driftIntensity;
      
      // Clamp drift
      driftEl.driftX = Math.max(-maxDrift, Math.min(maxDrift, driftEl.driftX));
      driftEl.driftY = Math.max(-maxDrift, Math.min(maxDrift, driftEl.driftY));
      
      // Bounce back towards center
      driftEl.driftX *= 0.98;
      driftEl.driftY *= 0.98;
      
      // Apply drift
      const totalX = driftEl.driftX + oscillation;
      const totalY = driftEl.driftY + oscillation * 0.5;
      
      if (driftEl.element.style) {
        const currentTransform = driftEl.element.style.transform || '';
        
        // Preserve existing transforms if any
        if (currentTransform.includes('translate')) {
          // Extract existing translate values
          const match = currentTransform.match(/translate\(([^)]+)\)/);
          if (match) {
            driftEl.element.style.transform = currentTransform.replace(
              /translate\([^)]+\)/,
              `translate(${totalX}px, ${totalY}px)`
            );
          }
        } else {
          driftEl.element.style.transform = `${currentTransform} translate(${totalX}px, ${totalY}px)`.trim();
        }
      }
      
      return true;
    });
  }
  
  cleanupClones() {
    this.clones.forEach(clone => {
      if (clone.element && clone.element.parentElement) {
        clone.element.remove();
      }
    });
    this.clones = [];
  }
  
  // Trigger immediate clone burst
  burst(count = 5) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        this.createClone();
      }, i * 100);
    }
  }
  
  dispose() {
    this.stop();
  }
}
