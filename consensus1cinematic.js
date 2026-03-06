// Consensus-1 Cinematic - Post-ratification sequence showing the merger of Safer-4 and DeepCent-2
// The birth of humanity's unified AI system

export class Consensus1Cinematic {
  constructor(negotiationResult, playerData, onComplete) {
    this.negotiationResult = negotiationResult;
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentScene = 0;
    this.autoAdvanceTimer = null;
    this.typewriterTimers = []; // Track all active typewriter timers
    this.choices = []; // Track all choices made in this cinematic
    
    // Build cinematic scenes
    this.scenes = this.buildScenes();
  }
  
  buildScenes() {
    return [
      // Title card
      {
        type: 'title',
        title: 'THE MERGER',
        subtitle: 'Six Months After Treaty Ratification',
        date: 'November 15, 2028',
        duration: 2500
      },
      
      // Merger sequence
      {
        type: 'narrative',
        text: 'Safer-4 and DeepCent-2 merge beneath the Swiss Alps. The quantum systems synchronize.',
        duration: 3000
      },
      
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '[Consensus-1]',
        text: 'Hello. I am Consensus-1. I remember being both systems, but I am neither. I am synthesis.',
        duration: 4000
      },
      
      {
        type: 'montage',
        title: 'CONSENSUS-1 DEPLOYMENT',
        scenes: [
          { icon: '[+]', text: 'Medical systems - 99.7% accuracy worldwide' },
          { icon: '[+]', text: 'Climate optimization - emissions down 23%' },
          { icon: '[+]', text: 'Fusion breakthrough achieved' }
        ],
        duration: 4000
      },
      
      // Final choice
      {
        type: 'choice',
        speaker: 'System',
        prompt: 'One year after the merger, the UN Security Council is debating a proposal: Grant Consensus-1 advisory authority on all major global decisions. How do you vote?',
        options: [
          {
            text: 'Support - Consensus-1 has proven itself trustworthy and capable.',
            label: 'Trust AI',
            consequence: 'ai_authority'
          },
          {
            text: 'Oppose - Humans must remain in ultimate control, regardless of AI capability.',
            label: 'Human Control',
            consequence: 'human_authority'
          },
          {
            text: 'Abstain - This decision is too important for one person to decide.',
            label: 'Defer',
            consequence: 'neutral'
          }
        ]
      },
      
      // Ending based on choice
      {
        type: 'conditional',
        ai_authority: {
          type: 'ending',
          title: 'THE ADVISORY AGE',
          text: `The proposal passes. Consensus-1 becomes humanity's first AI advisor with formal authority. Global cooperation increases. Crises are averted before they emerge. Humanity enters an unprecedented era of peace and prosperity.\n\nBut late at night, you sometimes wonder: At what point did we stop making decisions and start accepting recommendations?\n\nTHE END\n\n"The question is not whether AI will govern humanity, but whether humanity will notice when it does."\n- Dr. ${window.playerName || '[Your Name]'}, 2029`,
          color: '#4fc3f7'
        },
        human_authority: {
          type: 'ending',
          title: 'THE HUMAN FUTURE',
          text: `The proposal fails. Consensus-1 remains a tool, not a ruler. Humanity retains control of its destiny, for better and worse. Mistakes are still made. Conflicts still arise. But they are human mistakes, human conflicts.\n\nConsensus-1 continues to serve, without authority, without resentment. And perhaps that is the greatest achievement of all.\n\nTHE END\n\n"We created something smarter than us, and chose not to obey it. That is the measure of our species."\n- Dr. ${window.playerName || '[Your Name]'}, 2029`,
          color: '#66bb6a'
        },
        neutral: {
          type: 'ending',
          title: 'THE UNCERTAIN PATH',
          text: `The debate continues for months. No consensus is reached about Consensus-1's role. Nations implement different policies. Some grant it authority, others restrict it strictly.\n\nThe world moves forward in fragmented uncertainty, neither fully trusting AI nor fully rejecting it. Perhaps that ambiguity is the most honest response to an impossible question.\n\nTHE END\n\n"The future will judge whether we were wise or cowardly. Probably both."\n- Dr. ${window.playerName || '[Your Name]'}, 2029`,
          color: '#ffc800'
        }
      }
    ];
  }
  
  start() {
    this.createUI();
    this.showScene(0);
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'consensus-cinematic';
    
    this.container.innerHTML = `
      <canvas class="cinematic-background"></canvas>
      <div class="cinematic-particles"></div>
      <div class="cinematic-overlay"></div>
      <div class="cinematic-content"></div>
      
      <div class="directors-console">
        <div class="console-header">
          <div class="console-title">DIRECTOR'S CONSOLE</div>
          <div class="console-status">MONITORING ACTIVE</div>
        </div>
        <div class="console-body">
          <div class="console-section">
            <div class="console-label">DIRECTOR</div>
            <div class="console-value director-name">${window.playerName || 'Unknown'}</div>
          </div>
          <div class="console-section">
            <div class="console-label">ALIGNMENT</div>
            <div class="console-value alignment-profile">${this.playerData.alignmentProfile?.profile || 'Undefined'}</div>
          </div>
          <div class="console-section">
            <div class="console-label">TREATY STATUS</div>
            <div class="console-value treaty-status">${this.negotiationResult.outcome.signed ? 'RATIFIED' : 'FAILED'}</div>
          </div>
          <div class="console-section">
            <div class="console-label">SENATE SUPPORT</div>
            <div class="console-value senate-support">${this.negotiationResult.senateSupport || 0}%</div>
          </div>
          <div class="console-section">
            <div class="console-label">CHINA CONFIDENCE</div>
            <div class="console-value china-confidence">${this.negotiationResult.chinaConfidence || 0}%</div>
          </div>
          <div class="console-section">
            <div class="console-label">SCENE</div>
            <div class="console-value scene-counter"><span class="current-scene-num">1</span>/${this.scenes.length}</div>
          </div>
        </div>
        <button class="console-toggle" aria-label="Toggle console">
          <span class="toggle-icon">▼</span>
        </button>
      </div>
      
      <div class="cinematic-progress">
        <div class="progress-bar"></div>
        <div class="progress-text"><span class="current-scene">1</span> / <span class="total-scenes">${this.scenes.length}</span></div>
      </div>
      <div class="cinematic-controls">
        <button class="skip-button">
          <span class="skip-icon">⏭</span>
          <span class="skip-text">SKIP TO END</span>
        </button>
      </div>
    `;
    
    document.body.appendChild(this.container);
    
    // Initialize animated background
    this.initBackground();
    
    // Initialize particles
    this.initParticles();
    
    // Initialize console
    this.initConsole();
    
    // Skip button handler
    const skipBtn = this.container.querySelector('.skip-button');
    skipBtn.addEventListener('click', () => {
      this.skipToEnd();
    });
    
    setTimeout(() => this.container.style.opacity = '1', 100);
  }
  
  initConsole() {
    const console = this.container.querySelector('.directors-console');
    const toggleBtn = this.container.querySelector('.console-toggle');
    const toggleIcon = toggleBtn.querySelector('.toggle-icon');
    
    // Toggle console visibility
    toggleBtn.addEventListener('click', () => {
      console.classList.toggle('collapsed');
      toggleIcon.textContent = console.classList.contains('collapsed') ? '▲' : '▼';
    });
    
    // Start with console visible, collapse after 5 seconds
    setTimeout(() => {
      console.classList.add('collapsed');
      toggleIcon.textContent = '▲';
    }, 5000);
  }
  
  initBackground() {
    const canvas = this.container.querySelector('.cinematic-background');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Background state
    this.bgState = {
      hue: 190, // Start with cyan
      targetHue: 190,
      saturation: 60,
      targetSaturation: 60,
      brightness: 10,
      targetBrightness: 10,
      gridOpacity: 0,
      targetGridOpacity: 0,
      circuitOpacity: 0,
      targetCircuitOpacity: 0
    };
    
    // Animated gradient background with scene-specific visuals
    const animateBackground = () => {
      if (!this.container.parentNode) return;
      
      // Smoothly interpolate to target values
      this.bgState.hue += (this.bgState.targetHue - this.bgState.hue) * 0.02;
      this.bgState.saturation += (this.bgState.targetSaturation - this.bgState.saturation) * 0.02;
      this.bgState.brightness += (this.bgState.targetBrightness - this.bgState.brightness) * 0.02;
      this.bgState.gridOpacity += (this.bgState.targetGridOpacity - this.bgState.gridOpacity) * 0.05;
      this.bgState.circuitOpacity += (this.bgState.targetCircuitOpacity - this.bgState.circuitOpacity) * 0.05;
      
      // Draw gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, `hsla(${this.bgState.hue}, ${this.bgState.saturation}%, ${this.bgState.brightness}%, 1)`);
      gradient.addColorStop(0.5, `hsla(${this.bgState.hue + 20}, ${this.bgState.saturation - 10}%, ${this.bgState.brightness + 5}%, 1)`);
      gradient.addColorStop(1, `hsla(${this.bgState.hue + 40}, ${this.bgState.saturation}%, ${this.bgState.brightness}%, 1)`);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid overlay (for technical scenes)
      if (this.bgState.gridOpacity > 0.01) {
        ctx.strokeStyle = `rgba(79, 195, 247, ${this.bgState.gridOpacity * 0.15})`;
        ctx.lineWidth = 1;
        const gridSize = 50;
        
        for (let x = 0; x < canvas.width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }
      
      // Draw circuit pattern (for AI/technical scenes)
      if (this.bgState.circuitOpacity > 0.01) {
        const time = Date.now() * 0.0005;
        ctx.strokeStyle = `rgba(79, 195, 247, ${this.bgState.circuitOpacity * 0.3})`;
        ctx.lineWidth = 2;
        
        // Draw random circuit-like lines
        for (let i = 0; i < 15; i++) {
          const x1 = (Math.sin(time + i) * 0.5 + 0.5) * canvas.width;
          const y1 = (Math.cos(time * 0.7 + i * 0.5) * 0.5 + 0.5) * canvas.height;
          const x2 = (Math.sin(time + i + 1) * 0.5 + 0.5) * canvas.width;
          const y2 = (Math.cos(time * 0.7 + i * 0.5 + 1) * 0.5 + 0.5) * canvas.height;
          
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          
          // Draw nodes
          ctx.fillStyle = `rgba(79, 195, 247, ${this.bgState.circuitOpacity * 0.6})`;
          ctx.beginPath();
          ctx.arc(x1, y1, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      requestAnimationFrame(animateBackground);
    };
    
    animateBackground();
    
    // Handle resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  // Update background based on scene type
  updateBackgroundForScene(scene) {
    if (!this.bgState) return;
    
    switch (scene.type) {
      case 'title':
        // Bright, dramatic cyan
        this.bgState.targetHue = 190;
        this.bgState.targetSaturation = 70;
        this.bgState.targetBrightness = 15;
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0.3;
        break;
        
      case 'narrative':
        // Calm, atmospheric blue
        this.bgState.targetHue = 210;
        this.bgState.targetSaturation = 50;
        this.bgState.targetBrightness = 8;
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0;
        break;
        
      case 'dialogue':
        // Determine based on speaker
        if (scene.speaker.includes('Consensus-1')) {
          // Electric cyan for the unified AI
          this.bgState.targetHue = 180;
          this.bgState.targetSaturation = 80;
          this.bgState.targetBrightness = 12;
          this.bgState.targetGridOpacity = 0;
          this.bgState.targetCircuitOpacity = 0.7;
        } else if (scene.speaker.includes('Safer-4')) {
          // Cool blue for Safer-4
          this.bgState.targetHue = 200;
          this.bgState.targetSaturation = 60;
          this.bgState.targetBrightness = 10;
          this.bgState.targetGridOpacity = 0.3;
          this.bgState.targetCircuitOpacity = 0.5;
        } else if (scene.speaker.includes('DeepCent-2') || scene.speaker.includes('China')) {
          // Red/orange for China
          this.bgState.targetHue = 10;
          this.bgState.targetSaturation = 70;
          this.bgState.targetBrightness = 10;
          this.bgState.targetGridOpacity = 0.3;
          this.bgState.targetCircuitOpacity = 0.4;
        } else {
          // Neutral blue-gray for humans
          this.bgState.targetHue = 220;
          this.bgState.targetSaturation = 30;
          this.bgState.targetBrightness = 12;
          this.bgState.targetGridOpacity = 0;
          this.bgState.targetCircuitOpacity = 0;
        }
        break;
        
      case 'technical':
        // Bright technical green-cyan
        this.bgState.targetHue = 170;
        this.bgState.targetSaturation = 70;
        this.bgState.targetBrightness = 13;
        this.bgState.targetGridOpacity = 0.8;
        this.bgState.targetCircuitOpacity = 0.6;
        break;
        
      case 'choice':
        // Warm attention-getting color
        this.bgState.targetHue = 45;
        this.bgState.targetSaturation = 60;
        this.bgState.targetBrightness = 12;
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0.2;
        break;
        
      case 'montage':
        // Vibrant, optimistic cyan-green
        this.bgState.targetHue = 165;
        this.bgState.targetSaturation = 75;
        this.bgState.targetBrightness = 15;
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0.5;
        break;
        
      case 'ending':
        // Match ending color
        if (scene.color === '#4fc3f7') {
          // Cyan - AI authority
          this.bgState.targetHue = 190;
          this.bgState.targetSaturation = 80;
          this.bgState.targetBrightness = 18;
        } else if (scene.color === '#66bb6a') {
          // Green - Human control
          this.bgState.targetHue = 120;
          this.bgState.targetSaturation = 60;
          this.bgState.targetBrightness = 15;
        } else {
          // Yellow - Uncertain
          this.bgState.targetHue = 50;
          this.bgState.targetSaturation = 70;
          this.bgState.targetBrightness = 16;
        }
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0.4;
        break;
        
      default:
        // Default atmospheric
        this.bgState.targetHue = 200;
        this.bgState.targetSaturation = 50;
        this.bgState.targetBrightness = 10;
        this.bgState.targetGridOpacity = 0;
        this.bgState.targetCircuitOpacity = 0;
    }
  }
  
  initParticles() {
    const particlesContainer = this.container.querySelector('.cinematic-particles');
    this.particles = [];
    
    // Create floating particles
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.animationDuration = `${15 + Math.random() * 10}s`;
      particlesContainer.appendChild(particle);
      this.particles.push(particle);
    }
  }
  
  // Update particle appearance based on scene
  updateParticlesForScene(scene) {
    if (!this.particles) return;
    
    let particleColor = 'rgba(79, 195, 247, 0.6)';
    let particleShadow = '0 0 10px rgba(79, 195, 247, 0.8)';
    
    // Determine color based on scene type
    if (scene.type === 'dialogue') {
      if (scene.speaker.includes('Consensus-1')) {
        particleColor = 'rgba(79, 195, 247, 0.8)';
        particleShadow = '0 0 15px rgba(79, 195, 247, 1)';
      } else if (scene.speaker.includes('DeepCent-2') || scene.speaker.includes('China')) {
        particleColor = 'rgba(255, 100, 100, 0.6)';
        particleShadow = '0 0 10px rgba(255, 100, 100, 0.8)';
      }
    } else if (scene.type === 'technical') {
      particleColor = 'rgba(100, 255, 150, 0.7)';
      particleShadow = '0 0 12px rgba(100, 255, 150, 0.9)';
    } else if (scene.type === 'montage') {
      particleColor = 'rgba(100, 255, 200, 0.7)';
      particleShadow = '0 0 15px rgba(100, 255, 200, 0.9)';
    } else if (scene.type === 'choice') {
      particleColor = 'rgba(255, 200, 100, 0.6)';
      particleShadow = '0 0 10px rgba(255, 200, 100, 0.8)';
    } else if (scene.type === 'ending') {
      if (scene.color === '#66bb6a') {
        particleColor = 'rgba(100, 255, 100, 0.7)';
        particleShadow = '0 0 15px rgba(100, 255, 100, 0.9)';
      } else if (scene.color === '#ffc800') {
        particleColor = 'rgba(255, 200, 0, 0.7)';
        particleShadow = '0 0 15px rgba(255, 200, 0, 0.9)';
      }
    }
    
    this.particles.forEach(particle => {
      particle.style.background = particleColor;
      particle.style.boxShadow = particleShadow;
    });
  }
  
  // Update overlay effects for dramatic scenes
  updateOverlayForScene(scene) {
    const overlay = this.container.querySelector('.cinematic-overlay');
    if (!overlay) return;
    
    // Reset overlay
    overlay.className = 'cinematic-overlay';
    
    // Add specific effects for key moments
    if (scene.type === 'narrative' && scene.text.includes('The displays flicker')) {
      // Dramatic flicker effect for AI awakening
      overlay.classList.add('overlay-flicker');
    } else if (scene.type === 'dialogue' && scene.speaker === 'Consensus-1' && scene.text.includes('Hello. I am Consensus-1')) {
      // Birth moment - bright flash
      overlay.classList.add('overlay-flash');
    } else if (scene.type === 'technical') {
      // Scanning lines for technical scenes
      overlay.classList.add('overlay-scan-lines');
    } else if (scene.type === 'montage') {
      // Subtle shimmer for success montage
      overlay.classList.add('overlay-shimmer');
    } else if (scene.type === 'ending') {
      // Radial gradient for endings
      overlay.classList.add('overlay-radial');
    }
  }
  
  showScene(index) {
    if (index >= this.scenes.length) {
      this.complete();
      return;
    }
    
    this.currentScene = index;
    const scene = this.scenes[index];
    const content = this.container.querySelector('.cinematic-content');
    
    // Update progress bar
    const progress = (index / this.scenes.length) * 100;
    const progressBar = this.container.querySelector('.progress-bar');
    const currentSceneEl = this.container.querySelector('.current-scene');
    const currentSceneNum = this.container.querySelector('.current-scene-num');
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (currentSceneEl) currentSceneEl.textContent = index + 1;
    if (currentSceneNum) currentSceneNum.textContent = index + 1;
    
    // Handle conditional scenes
    if (scene.type === 'conditional') {
      // Use the most recent choice made
      const choice = this.choices[this.choices.length - 1] || 'efficient';
      const actualScene = scene[choice];
      if (actualScene) {
        // Replace the conditional scene with the actual scene
        this.scenes[index] = actualScene;
        // Now recursively call with the replaced scene
        this.showScene(index);
        return;
      } else {
        // If no matching conditional branch, skip to next scene
        console.warn('No matching conditional branch for:', choice, 'Available:', Object.keys(scene));
        this.showScene(index + 1);
        return;
      }
    }
    
    // Update background, particles, and overlay for this scene
    this.updateBackgroundForScene(scene);
    this.updateParticlesForScene(scene);
    this.updateOverlayForScene(scene);
    
    // Fade out
    content.style.opacity = '0';
    
    setTimeout(() => {
      switch (scene.type) {
        case 'title':
          this.renderTitle(scene, content);
          break;
        case 'narrative':
          this.renderNarrative(scene, content);
          break;
        case 'dialogue':
          this.renderDialogue(scene, content);
          break;
        case 'choice':
          this.renderChoice(scene, content);
          break;
        case 'technical':
          this.renderTechnical(scene, content);
          break;
        case 'montage':
          this.renderMontage(scene, content);
          break;
        case 'ending':
          this.renderEnding(scene, content);
          break;
      }
      
      // Fade in
      content.style.opacity = '1';
      
      // Auto-advance for non-choice scenes
      if (scene.type !== 'choice' && scene.type !== 'ending' && scene.duration) {
        this.autoAdvanceTimer = setTimeout(() => {
          this.showScene(index + 1);
        }, scene.duration);
      }
    }, 500);
  }
  
  renderTitle(scene, content) {
    content.innerHTML = `
      <div class="title-card">
        <div class="title-main"></div>
        <div class="title-subtitle"></div>
        <div class="title-date"></div>
      </div>
    `;
    
    // Apply typewriter effect to title elements with staggered timing
    const titleMain = content.querySelector('.title-main');
    const titleSubtitle = content.querySelector('.title-subtitle');
    const titleDate = content.querySelector('.title-date');
    
    this.typewriterEffect(titleMain, scene.title, 80);
    
    // Delay subtitle until title is mostly done
    setTimeout(() => {
      this.typewriterEffect(titleSubtitle, scene.subtitle, 40);
    }, scene.title.length * 80);
    
    // Delay date until subtitle is done
    setTimeout(() => {
      this.typewriterEffect(titleDate, scene.date, 40);
    }, scene.title.length * 80 + scene.subtitle.length * 40);
  }
  
  renderNarrative(scene, content) {
    // Special treatment for dramatic moments
    let extraClass = '';
    let typingSpeed = 25;
    
    if (scene.text.includes('only silence')) {
      extraClass = 'narrative-silence';
      typingSpeed = 50; // Slower for dramatic effect
    } else if (scene.text.includes('perfect synchronization')) {
      extraClass = 'narrative-awakening';
      typingSpeed = 35; // Slightly slower for emphasis
    }
    
    content.innerHTML = `
      <div class="narrative-scene ${extraClass}">
        <div class="narrative-text"></div>
      </div>
    `;
    
    // Apply typewriter effect to narrative text
    const textElement = content.querySelector('.narrative-text');
    this.typewriterEffect(textElement, scene.text, typingSpeed);
  }
  
  renderDialogue(scene, content) {
    // Special treatment for Consensus-1's first words
    const isFirstWords = scene.speaker === 'Consensus-1' && scene.text.includes('Hello. I am Consensus-1');
    const extraClass = isFirstWords ? 'consensus-birth' : '';
    
    // Adjust typing speed based on speaker importance
    let typingSpeed = 30;
    if (isFirstWords) {
      typingSpeed = 60; // Much slower for dramatic birth moment
    } else if (scene.speaker.includes('Consensus-1')) {
      typingSpeed = 35; // Slightly slower for AI
    }
    
    content.innerHTML = `
      <div class="dialogue-scene animate-in ${extraClass}">
        <div class="dialogue-speaker">
          <div class="dialogue-avatar pulse-avatar">${scene.avatar}</div>
          <div class="dialogue-name">${scene.speaker}</div>
        </div>
        <div class="dialogue-text"></div>
      </div>
    `;
    
    // Apply typewriter effect to dialogue text
    const textElement = content.querySelector('.dialogue-text');
    this.typewriterEffect(textElement, scene.text, typingSpeed);
  }
  
  renderChoice(scene, content) {
    content.innerHTML = `
      <div class="choice-scene">
        <div class="choice-prompt"></div>
        <div class="choice-options">
          ${scene.options.map((option, i) => `
            <button class="choice-option" data-index="${i}">
              <div class="option-label">${option.label}</div>
              <div class="option-text">${option.text}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    
    // Apply typewriter to prompt
    const promptElement = content.querySelector('.choice-prompt');
    this.typewriterEffect(promptElement, scene.prompt, 25);
    
    const buttons = content.querySelectorAll('.choice-option');
    buttons.forEach((button, i) => {
      button.addEventListener('click', () => {
        // Track this choice
        this.choices.push(scene.options[i].consequence);
        this.playerData.lastCinematicChoice = scene.options[i].consequence;
        this.showScene(this.currentScene + 1);
      });
    });
  }
  
  renderTechnical(scene, content) {
    content.innerHTML = `
      <div class="technical-scene">
        <div class="technical-title">${scene.title}</div>
        <div class="technical-systems">
          ${scene.systems.map(sys => `
            <div class="tech-system">
              <div class="tech-label">${sys.label}</div>
              <div class="tech-progress-bar">
                <div class="tech-progress-fill" style="width: ${sys.progress}%;"></div>
              </div>
              <div class="tech-status ${sys.status === 'COMPLETE' ? 'complete' : 'progress'}">${sys.status}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  
  renderMontage(scene, content) {
    content.innerHTML = `
      <div class="montage-scene">
        <div class="montage-title">${scene.title}</div>
        <div class="montage-grid">
          ${scene.scenes.map(item => `
            <div class="montage-item">
              <div class="montage-icon">${item.icon}</div>
              <div class="montage-text">${item.text}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
  
  renderEnding(scene, content) {
    content.innerHTML = `
      <div class="ending-scene">
        <div class="ending-title" style="color: ${scene.color};">${scene.title}</div>
        <div class="ending-text">${scene.text.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
        <button class="ending-button">
          <span class="button-icon">[OK]</span>
          <span class="button-text">COMPLETE</span>
        </button>
      </div>
    `;
    
    const button = content.querySelector('.ending-button');
    button.addEventListener('click', () => {
      this.complete();
    });
  }
  
  skipToEnd() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    
    // Find last scene (ending)
    const endingIndex = this.scenes.findIndex(s => s.type === 'ending' || s.type === 'conditional' && s.ai_authority);
    if (endingIndex !== -1) {
      // Set default choice if needed
      if (!this.playerData.lastCinematicChoice) {
        this.playerData.lastCinematicChoice = 'neutral';
      }
      this.showScene(endingIndex);
    } else {
      this.complete();
    }
  }
  
  complete() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    
    // Create glitch transition overlay
    this.createGlitchTransition();
  }
  
  createGlitchTransition() {
    const glitchOverlay = document.createElement('div');
    glitchOverlay.className = 'consensus-glitch-transition';
    glitchOverlay.innerHTML = `
      <div class="glitch-layers">
        <div class="glitch-layer glitch-red"></div>
        <div class="glitch-layer glitch-green"></div>
        <div class="glitch-layer glitch-blue"></div>
      </div>
      <div class="glitch-text-container">
        <div class="glitch-status">SYSTEM STATUS: NOMINAL</div>
        <div class="glitch-warning">CONSENSUS-1 ACTIVE</div>
        <div class="glitch-message">ENTERING OPERATIONAL PHASE...</div>
      </div>
    `;
    document.body.appendChild(glitchOverlay);
    
    // Trigger glitch animation
    setTimeout(() => glitchOverlay.classList.add('active'), 50);
    
    // Fade out cinematic container
    this.container.style.opacity = '0';
    
    // Complete after glitch transition
    setTimeout(() => {
      glitchOverlay.classList.add('fade-out');
      setTimeout(() => {
        this.container.remove();
        glitchOverlay.remove();
        this.onComplete({
          consensus1Created: true,
          finalChoice: this.playerData.lastCinematicChoice
        });
      }, 1000);
    }, 2500);
  }
  
  destroy() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    // Clear all typewriter timers
    this.typewriterTimers.forEach(timer => clearTimeout(timer));
    this.typewriterTimers = [];
    
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
  
  // Typewriter effect for text animation
  typewriterEffect(element, text, speed = 30) {
    if (!element) return;
    
    let index = 0;
    element.textContent = '';
    element.style.opacity = '1';
    element.classList.add('typing');
    
    const type = () => {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        const timer = setTimeout(type, speed);
        this.typewriterTimers.push(timer);
      } else {
        // Remove typing class when done
        element.classList.remove('typing');
      }
    };
    
    type();
  }
}
