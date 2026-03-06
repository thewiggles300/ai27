import { SoundEffects } from './SoundEffects.js';

/**
 * Control Bar - Skill Challenge Mechanic
 * 
 * A precision timing challenge that appears at critical decision moments.
 * Players must stop a moving dot in a target zone. Failure costs lives and
 * grants AI autonomy. Losing all 3 lives triggers AI takeover.
 * 
 * Appears 10 times total: 3 in Act 1, 4 in Act 2, 3 in Act 3
 * Difficulty increases each act (speed, target zone size)
 */
export class ControlBar {
  constructor(onSuccess, onFailure, onTakeover) {
    this.onSuccess = onSuccess;
    this.onFailure = onFailure;
    this.onTakeover = onTakeover;
    
    // Three strikes system - shared across entire game
    this.maxLives = 3;
    this.livesRemaining = 3;
    
    // Appearance counter (10 total across game)
    this.appearanceCount = 0;
    this.totalAppearances = 10;
    
    // Current act (affects difficulty)
    this.currentAct = 1;
    
    // Challenge state
    this.isActive = false;
    this.dotPosition = 0; // 0 to 1
    this.dotSpeed = 0;
    this.dotDirection = 1; // 1 for forward, -1 for backward
    this.targetZone = { start: 0, end: 0 };
    this.animationFrame = null;
    this.currentResolve = null; // Store Promise resolve callback
    
    // Sound effects
    this.sfx = new SoundEffects();
    
    // Audio context for tick sound
    this.audioContext = null;
    this.tickOscillator = null;
    this.tickGain = null;
    this.lastTickTime = 0;
    
    // DOM elements
    this.container = null;
    this.barTrack = null;
    this.dot = null;
    this.targetMarkers = null;
    this.livesDisplay = null;
    
    // Input handling
    this.clickHandler = null;
    this.keyHandler = null;
    
    this.createDOM();
    this.setupAudio();
  }
  
  setupAudio() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Control Bar: Audio context not available');
    }
  }
  
  createDOM() {
    // Main container
    this.container = document.createElement('div');
    this.container.className = 'control-bar-container';
    this.container.style.display = 'none';
    
    // Background video
    const bgVideo = document.createElement('video');
    bgVideo.className = 'control-bar-bg-video';
    bgVideo.autoplay = true;
    bgVideo.muted = true;
    bgVideo.loop = true;
    bgVideo.playsInline = true;
    bgVideo.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.4;
      mix-blend-mode: screen;
      z-index: 0;
    `;
    bgVideo.innerHTML = '<source src="https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772763678482_A%20black%20and%20white%20glitchy%20video%20that%20flashes%20CRITI....mp4" type="video/mp4">';
    this.container.appendChild(bgVideo);
    
    // Lives display (top corner)
    this.livesDisplay = document.createElement('div');
    this.livesDisplay.className = 'control-bar-lives';
    this.updateLivesDisplay();
    this.container.appendChild(this.livesDisplay);
    
    // Challenge panel
    const panel = document.createElement('div');
    panel.className = 'control-bar-panel';
    
    // Bar track
    this.barTrack = document.createElement('div');
    this.barTrack.className = 'control-bar-track';
    
    // Target zone markers
    this.targetMarkers = document.createElement('div');
    this.targetMarkers.className = 'control-bar-target';
    this.barTrack.appendChild(this.targetMarkers);
    
    // Moving dot
    this.dot = document.createElement('div');
    this.dot.className = 'control-bar-dot';
    this.barTrack.appendChild(this.dot);
    
    panel.appendChild(this.barTrack);
    this.container.appendChild(panel);
    
    document.body.appendChild(this.container);
  }
  
  updateLivesDisplay() {
    this.livesDisplay.innerHTML = '';
    for (let i = 0; i < this.maxLives; i++) {
      const life = document.createElement('div');
      life.className = 'control-bar-life';
      if (i < this.livesRemaining) {
        life.classList.add('life-active');
      }
      this.livesDisplay.appendChild(life);
    }
  }
  
  setAct(act) {
    this.currentAct = act;
  }
  
  /**
   * Show the Control Bar challenge
   * @param {number} act - Current act (1, 2, or 3)
   * @returns {Promise} - Resolves with success/failure result
   */
  show(act = null) {
    if (this.isActive) {
      console.warn('Control Bar already active');
      return Promise.reject('Already active');
    }
    
    if (act !== null) {
      this.currentAct = act;
    }
    
    this.appearanceCount++;
    console.log(`Control Bar appearance ${this.appearanceCount}/${this.totalAppearances} (Act ${this.currentAct})`);
    
    // Check if we've already lost all lives
    if (this.livesRemaining <= 0) {
      console.log('No lives remaining - triggering immediate takeover');
      setTimeout(() => this.triggerTakeover(), 500);
      return Promise.reject('No lives remaining');
    }
    
    return new Promise((resolve, reject) => {
      this.isActive = true;
      this.dotPosition = 0;
      this.dotDirection = 1; // Start moving forward
      
      // Store resolve callback so autoFail can use it
      this.currentResolve = resolve;
      
      // Calculate difficulty based on act
      const difficulty = this.getDifficulty(this.currentAct);
      this.dotSpeed = difficulty.speed;
      this.targetZone = difficulty.targetZone;
      
      // Position target zone markers
      this.targetMarkers.style.left = `${this.targetZone.start * 100}%`;
      this.targetMarkers.style.width = `${(this.targetZone.end - this.targetZone.start) * 100}%`;
      
      // Set target zone color based on act
      const colors = {
        1: 'rgba(75, 195, 247, 0.4)', // Cool blue
        2: 'rgba(255, 180, 0, 0.4)',  // Amber
        3: 'rgba(255, 60, 60, 0.5)'   // Hard red
      };
      this.targetMarkers.style.backgroundColor = colors[this.currentAct] || colors[1];
      
      // Show container with animation
      this.container.style.display = 'flex';
      setTimeout(() => {
        this.container.classList.add('control-bar-active');
      }, 50);
      
      // Update lives display
      this.updateLivesDisplay();
      
      // Start tick sound
      this.startTickSound(difficulty.tickInterval);
      
      // Setup input handlers with immediate response
      this.clickHandler = (e) => {
        console.log('Click detected, isActive:', this.isActive);
        if (!this.isActive) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        this.stopDot();
      };
      
      this.keyHandler = (e) => {
        if (!this.isActive) return;
        if (e.code === 'Space' || e.code === 'Enter') {
          console.log('Key detected, stopping dot');
          e.preventDefault();
          e.stopImmediatePropagation();
          this.stopDot();
        }
      };
      
      // Listen on MULTIPLE elements for maximum responsiveness
      // Use capture phase and regular phase as fallback
      this.container.addEventListener('click', this.clickHandler, true);
      this.container.addEventListener('click', this.clickHandler, false);
      this.barTrack.addEventListener('click', this.clickHandler, true);
      this.barTrack.addEventListener('click', this.clickHandler, false);
      document.body.addEventListener('click', this.clickHandler, true);
      document.addEventListener('keydown', this.keyHandler, true);
      document.addEventListener('keydown', this.keyHandler, false);
      
      // Start animation
      this.startAnimation();
    });
  }
  
  getDifficulty(act) {
    switch (act) {
      case 1: // 2025 - Fast and challenging from the start
        return {
          speed: 0.0108,        // 50% faster - very demanding reflexes
          targetZone: {
            start: 0.425,
            end: 0.575          // 15% of bar width (50% smaller)
          },
          tickInterval: 400     // Moderate tick
        };
        
      case 2: // 2026 - Very fast and difficult
        return {
          speed: 0.0216,        // 50% faster - intensely challenging
          targetZone: {
            start: 0.45,
            end: 0.55           // 10% of bar width (50% smaller)
          },
          tickInterval: 250     // Faster tick
        };
        
      case 3: // 2027 - Nearly impossible
        return {
          speed: 0.0432,        // 50% faster - beyond human limits
          targetZone: {
            start: 0.475,
            end: 0.525          // 5% of bar width (50% smaller, razor-thin)
          },
          tickInterval: 120     // Rapid, clinical tick
        };
        
      default:
        return this.getDifficulty(1);
    }
  }
  
  startTickSound(interval) {
    if (!this.audioContext) return;
    
    // Resume audio context if needed
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    
    this.lastTickTime = Date.now();
    
    const tick = () => {
      if (!this.isActive) return;
      
      const now = Date.now();
      if (now - this.lastTickTime >= interval) {
        this.playTick();
        this.lastTickTime = now;
      }
      
      requestAnimationFrame(tick);
    };
    
    tick();
  }
  
  playTick() {
    if (!this.audioContext) return;
    
    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      
      osc.frequency.value = 800;
      osc.type = 'sine';
      
      gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
      
      osc.start(this.audioContext.currentTime);
      osc.stop(this.audioContext.currentTime + 0.05);
    } catch (e) {
      console.warn('Control Bar: Failed to play tick', e);
    }
  }
  
  startAnimation() {
    const animate = (timestamp) => {
      if (!this.isActive) return;
      
      // Update dot position with direction
      this.dotPosition += this.dotSpeed * this.dotDirection;
      
      // Bounce at boundaries
      if (this.dotPosition >= 1) {
        this.dotPosition = 1;
        this.dotDirection = -1; // Reverse direction
      } else if (this.dotPosition <= 0) {
        this.dotPosition = 0;
        this.dotDirection = 1; // Reverse direction
      }
      
      // Check if dot is in target zone and add visual warning
      const inTargetZone = this.dotPosition >= this.targetZone.start && 
                           this.dotPosition <= this.targetZone.end;
      
      if (inTargetZone) {
        this.targetMarkers.classList.add('control-bar-target-active');
        this.dot.classList.add('control-bar-dot-in-zone');
      } else {
        this.targetMarkers.classList.remove('control-bar-target-active');
        this.dot.classList.remove('control-bar-dot-in-zone');
      }
      
      // Update dot visual position
      this.dot.style.left = `${this.dotPosition * 100}%`;
      
      this.animationFrame = requestAnimationFrame(animate);
    };
    
    this.animationFrame = requestAnimationFrame(animate);
  }
  
  stopDot(autoFail = false) {
    console.log('stopDot called, isActive:', this.isActive, 'autoFail:', autoFail);
    if (!this.isActive) {
      console.warn('stopDot called but not active');
      return;
    }
    
    // IMMEDIATELY stop animation first
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
    
    this.isActive = false;
    console.log('Dot stopped at position:', this.dotPosition);
    
    // Remove ALL input handlers
    if (this.clickHandler) {
      this.container.removeEventListener('click', this.clickHandler, true);
      this.container.removeEventListener('click', this.clickHandler, false);
      this.barTrack.removeEventListener('click', this.clickHandler, true);
      this.barTrack.removeEventListener('click', this.clickHandler, false);
      document.body.removeEventListener('click', this.clickHandler, true);
      this.clickHandler = null;
    }
    if (this.keyHandler) {
      document.removeEventListener('keydown', this.keyHandler, true);
      document.removeEventListener('keydown', this.keyHandler, false);
      this.keyHandler = null;
    }
    
    // Check success/failure
    const inTargetZone = this.dotPosition >= this.targetZone.start && 
                         this.dotPosition <= this.targetZone.end;
    
    const success = !autoFail && inTargetZone;
    
    // Use stored resolve callback
    if (success) {
      this.handleSuccess(this.currentResolve);
    } else {
      this.handleFailure(this.currentResolve);
    }
  }
  
  handleSuccess(resolve) {
    console.log('Control Bar: SUCCESS');
    
    // Visual feedback
    this.targetMarkers.classList.add('control-bar-success');
    this.dot.classList.add('control-bar-dot-locked');
    
    // Create success burst effect
    this.showSuccessBurst();
    
    // Play success sound
    this.playSuccessSound();
    
    // Hold for a moment, then hide
    setTimeout(() => {
      this.hide();
      if (resolve) resolve({ success: true, livesRemaining: this.livesRemaining });
      if (this.onSuccess) this.onSuccess();
    }, 800);
  }
  
  showSuccessBurst() {
    // Create radial burst from dot position
    const burst = document.createElement('div');
    burst.className = 'control-bar-success-burst';
    burst.style.left = `${this.dotPosition * 100}%`;
    this.barTrack.appendChild(burst);
    
    // Create multiple expanding rings
    for (let i = 0; i < 3; i++) {
      const ring = document.createElement('div');
      ring.className = 'control-bar-success-ring';
      ring.style.animationDelay = `${i * 0.1}s`;
      burst.appendChild(ring);
    }
    
    // Create particle burst
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('div');
      particle.className = 'control-bar-success-particle';
      const angle = (i / 12) * Math.PI * 2;
      const distance = 80 + Math.random() * 40;
      particle.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
      particle.style.animationDelay = `${i * 0.02}s`;
      burst.appendChild(particle);
    }
    
    // Flash the entire target zone
    this.targetMarkers.style.animation = 'successFlash 0.6s ease-out';
    
    setTimeout(() => {
      burst.remove();
      this.targetMarkers.style.animation = '';
    }, 1000);
  }
  
  handleFailure(resolve) {
    console.log('Control Bar: FAILURE');
    
    // Lose a life
    this.livesRemaining--;
    this.updateLivesDisplay();
    
    // Visual feedback
    this.targetMarkers.classList.add('control-bar-failure');
    this.showFailurePulse();
    
    // Act 3 failure - extreme desynchronization effect
    if (this.currentAct === 3) {
      this.showDesynchronizationEffect();
    }
    
    // Play failure sound
    this.playFailureSound();
    
    // Check if this was the last life
    if (this.livesRemaining <= 0) {
      setTimeout(() => {
        this.hide();
        this.triggerTakeover();
        if (resolve) resolve({ success: false, livesRemaining: 0, takeover: true });
      }, 1500);
    } else {
      setTimeout(() => {
        this.hide();
        if (resolve) resolve({ success: false, livesRemaining: this.livesRemaining });
        if (this.onFailure) this.onFailure(this.livesRemaining);
      }, 1200);
    }
  }
  
  showDesynchronizationEffect() {
    // Create desync overlay
    const desyncOverlay = document.createElement('div');
    desyncOverlay.className = 'desynchronization-overlay';
    desyncOverlay.innerHTML = `
      <div class="desync-text">DESYNCHRONIZATION</div>
      <div class="desync-subtext">HUMAN REACTION TIME EXCEEDED</div>
    `;
    
    document.body.appendChild(desyncOverlay);
    
    // Trigger extreme screen shake on body
    document.body.classList.add('desync-shake');
    
    // Remove after animation
    setTimeout(() => {
      desyncOverlay.classList.add('desync-fade-out');
      document.body.classList.remove('desync-shake');
      setTimeout(() => {
        desyncOverlay.remove();
      }, 500);
    }, 1500);
  }
  
  showFailurePulse() {
    const pulse = document.createElement('div');
    pulse.className = 'control-bar-failure-pulse';
    this.container.appendChild(pulse);
    
    setTimeout(() => {
      pulse.remove();
    }, 1000);
  }
  
  playSuccessSound() {
    if (!this.audioContext) return;
    
    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      
      osc.frequency.setValueAtTime(800, this.audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.15);
      osc.type = 'sine';
      
      gain.gain.setValueAtTime(0.15, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
      
      osc.start(this.audioContext.currentTime);
      osc.stop(this.audioContext.currentTime + 0.3);
    } catch (e) {
      console.warn('Control Bar: Failed to play success sound', e);
    }
  }
  
  playFailureSound() {
    if (!this.audioContext) return;
    
    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      
      // Flat, low tone like a flatline
      osc.frequency.value = 200;
      osc.type = 'sine';
      
      gain.gain.setValueAtTime(0.2, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.6);
      
      osc.start(this.audioContext.currentTime);
      osc.stop(this.audioContext.currentTime + 0.6);
    } catch (e) {
      console.warn('Control Bar: Failed to play failure sound', e);
    }
  }
  
  hide() {
    this.container.classList.remove('control-bar-active');
    this.targetMarkers.classList.remove('control-bar-success', 'control-bar-failure');
    this.dot.classList.remove('control-bar-dot-locked');
    
    // Clear resolve callback
    this.currentResolve = null;
    
    setTimeout(() => {
      this.container.style.display = 'none';
      this.dotPosition = 0;
      this.dot.style.left = '0%';
    }, 300);
  }
  
  /**
   * Trigger AI takeover sequence
   */
  triggerTakeover() {
    console.log('Control Bar: TRIGGERING AI TAKEOVER');
    
    if (this.onTakeover) {
      this.onTakeover({
        remainingAppearances: this.totalAppearances - this.appearanceCount,
        finalAct: this.currentAct
      });
    }
  }
  
  /**
   * Get current state for saving/restoration
   */
  getState() {
    return {
      livesRemaining: this.livesRemaining,
      appearanceCount: this.appearanceCount,
      currentAct: this.currentAct
    };
  }
  
  /**
   * Restore state from save data
   */
  setState(state) {
    this.livesRemaining = state.livesRemaining || this.maxLives;
    this.appearanceCount = state.appearanceCount || 0;
    this.currentAct = state.currentAct || 1;
    this.updateLivesDisplay();
  }
  
  /**
   * Reset for new game
   */
  reset() {
    this.livesRemaining = this.maxLives;
    this.appearanceCount = 0;
    this.currentAct = 1;
    this.isActive = false;
    this.updateLivesDisplay();
  }
  
  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    
    if (this.clickHandler) {
      this.container.removeEventListener('click', this.clickHandler, true);
      this.container.removeEventListener('click', this.clickHandler, false);
      this.barTrack.removeEventListener('click', this.clickHandler, true);
      this.barTrack.removeEventListener('click', this.clickHandler, false);
      document.body.removeEventListener('click', this.clickHandler, true);
    }
    if (this.keyHandler) {
      document.removeEventListener('keydown', this.keyHandler, true);
      document.removeEventListener('keydown', this.keyHandler, false);
    }
    
    if (this.audioContext) {
      this.audioContext.close();
    }
    
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }
}
