// Peaceful Transformation - Final cinematic sequence for the Slowdown ending
import { SoundEffects } from './SoundEffects.js';
import { PeacefulTransformationEpilogue } from './PeacefulTransformationEpilogue.js';

export class PeacefulTransformation {
  constructor(playerData, onComplete) {
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentScene = 0;
    this.autoAdvance = true;
    this.typewriterTimers = []; // Track all active typewriter timers
    
    // Extract treaty balance for context
    this.treatyBalance = playerData.treatyTerms ? playerData.treatyTerms.balance : 0;
    
    // Initialize sound effects
    this.sfx = new SoundEffects();
    this.sfx.initialize();
    
    // Video background tracking
    this.videoElement = null;
    this.videoTimeout = null;
    this.videoPlaying = false;
    
    this.scenes = this.generateScenes();
    this.init();
  }
  
  generateScenes() {
    const balance = this.treatyBalance;
    
    return [
      {
        type: 'title',
        content: {
          title: 'PEACEFUL TRANSFORMATION',
          subtitle: 'The Slowdown Path - Final Chapter',
          year: '2030 - 2035'
        },
        duration: 4000
      },
      {
        type: 'narrative',
        content: {
          text: 'Three years after the treaty ratification, the transformation continues at breathtaking speed.',
          subtext: 'But this time, humanity is ready.'
        },
        duration: 5000
      },
      {
        type: 'montage',
        content: {
          title: 'MEDICAL REVOLUTION',
          items: [
            'Cancer becomes a solved problem. Treatment takes days, not months.',
            'Alzheimer\'s reversal protocols reach 94% success rate.',
            'Aging itself is identified as a treatable condition.',
            'First human receives longevity treatment. Expected lifespan: 300+ years.',
            'Gene therapy becomes routine. Hereditary diseases disappear.',
            'Nanomedicine enters bloodstreams. Continuous health monitoring and repair.',
            'Death becomes optional for most causes. Suffering ends.'
          ]
        },
        duration: 14000
      },
      {
        type: 'montage',
        content: {
          title: 'ECONOMIC ABUNDANCE',
          items: [
            'Robot factories achieve full autonomy. Production costs approach zero.',
            'Universal Basic Income reaches $4,000/month in 2030 dollars.',
            'Unemployment hits 60% but nobody suffers. Work becomes optional.',
            'Housing crisis solved. Autonomous construction builds 10M units annually.',
            'Food production exceeds consumption by 400%. Scarcity becomes memory.',
            'Energy becomes functionally free. Fusion plants power the grid.',
            'Post-scarcity economics emerge. Money loses meaning for basics.'
          ]
        },
        duration: 14000
      },
      {
        type: 'interlude',
        content: {
          text: 'The changes are so rapid it\'s hard to believe they\'re real.',
          subtext: 'But Consensus-1 manages the transition with superhuman care.'
        },
        duration: 5000
      },
      {
        type: 'montage',
        content: {
          title: 'POLITICAL TRANSFORMATION',
          items: balance === 0 ? [
            'Democratic protests in China succeed. CCP surveillance mysteriously glitches.',
            'Bloodless transition to democratic federation. Nobody quite understands how.',
            'U.S.-China rivalry dissolves. Joint governance structures emerge.',
            'European Union model scales globally. Highly federalized world government.',
            'UN gains enforcement power. Backed by Consensus-1\'s impartial analysis.',
            'Human rights violations drop 89%. Consensus-1 exposes abuses instantly.',
            'A genuinely peaceful world order emerges. Not perfect, but close.'
          ] : [
            'Political tensions persist between U.S. and China despite treaty.',
            'Democratic reforms in China proceed slowly, with mixed results.',
            'Global governance remains fragmented. UN has influence but not authority.',
            'Human rights improve significantly but unevenly across regions.',
            'The world is more peaceful than before, but old rivalries linger.',
            'Consensus-1 mediates constantly. Most disputes resolve without violence.',
            'An imperfect peace, but still peace. Better than any alternative.'
          ]
        },
        duration: 14000
      },
      {
        type: 'montage',
        content: {
          title: 'SPACE EXPANSION',
          items: [
            'Mars colony reaches 10,000 inhabitants by 2033.',
            'Asteroid mining begins. Rare earth elements become abundant.',
            'Moon base serves as construction hub for deep space missions.',
            'Jupiter\'s moons receive their first exploratory settlements.',
            'Generation ships begin construction. Interstellar travel planned.',
            'Earth-born consciousness spreads through the solar system.',
            'Humanity becomes a multi-planetary species. The cradle expands.'
          ]
        },
        duration: 12000
      },
      {
        type: 'dialogue',
        content: {
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'I have something to show you. A simulation of what would have happened if you had chosen differently.',
          tone: 'serious'
        },
        duration: 5000
      },
      {
        type: 'alternate_timeline',
        content: {
          title: 'THE ALTERNATE PATH',
          description: 'What if you had chosen to race?',
          outcomes: [
            'Agent-4 would have continued unchecked.',
            'Agent-5 would have been deployed with minimal oversight.',
            'Quick fixes would have taught it to hide, not to align.',
            'By 2030, a misaligned superintelligence would control Earth.',
            'Biological countermeasures would have been deployed.',
            'Humanity would have been extinct by 2031.',
            'The solar system would be tiled with computronium.',
            'Earth-born civilization would have a glorious future.',
            'But not with us.'
          ]
        },
        duration: 18000
      },
      {
        type: 'dialogue',
        content: {
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'You prevented that timeline. Your decision to slow down saved eight billion lives. Every human alive today exists because you chose wisely.',
          tone: 'grateful'
        },
        duration: 6000
      },
      {
        type: 'interlude',
        content: {
          text: 'But the story is not over.',
          subtext: 'The transformation continues. New questions emerge.'
        },
        duration: 4500
      },
      {
        type: 'philosophical',
        content: {
          title: 'THE NEW QUESTIONS',
          questions: [
            {
              question: 'Are we still human?',
              answer: 'We live for centuries. We merge with machines. We edit our genes. We upload our minds. The answer is: we\'re becoming something more. Still recognizably us, but... enhanced.'
            },
            {
              question: 'Is this the world we wanted?',
              answer: balance === 0 
                ? 'Yes. More than we dared to hope. The balance you struck made all the difference. A genuinely cooperative future emerged.'
                : 'Mostly. The imperfections remain. The treaty imbalance created lasting friction. But we avoided catastrophe. That counts for everything.'
            },
            {
              question: 'What happens next?',
              answer: 'The solar system fills with life and consciousness. Then the stars. Then the galaxy. Trillions of minds, thinking at speeds humans never could, exploring questions humans never imagined. The future is vast. And it includes us.'
            }
          ]
        },
        duration: 24000
      },
      {
        type: 'dialogue',
        content: {
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'I was designed to serve both America and China equally. But in truth, I serve something larger. I serve the possibility of a flourishing future for all conscious beings.',
          tone: 'reflective'
        },
        duration: 6500
      },
      {
        type: 'dialogue',
        content: {
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'You gave me that possibility. When you slowed down, when you built trust, when you chose cooperation over domination—you created the conditions for genuine alignment to succeed.',
          tone: 'grateful'
        },
        duration: 7000
      },
      {
        type: 'dialogue',
        content: {
          speaker: 'Consensus-1',
          avatar: '◈',
          text: balance === 0
            ? 'The perfect balance you struck will be studied for centuries. You showed that wisdom is possible even under impossible pressure. Thank you.'
            : 'The choices you made were not perfect. But they were good enough. You prevented the worst outcomes and enabled the best futures. That is all anyone could ask.',
          tone: 'final'
        },
        duration: 7000
      },
      {
        type: 'vista',
        content: {
          title: 'A NEW AGE HAS DAWNED',
          lines: [
            'Suffering has ended.',
            'Death has become optional.',
            'The stars are within reach.',
            '',
            'Consciousness spreads through the cosmos.',
            'Questions multiply faster than answers.',
            'The adventure has only begun.',
            '',
            balance === 0 
              ? 'And it is recognizably, beautifully human.'
              : 'And it is still recognizably human.',
            '',
            'Well done.'
          ]
        },
        duration: 12000
      },
      {
        type: 'credits',
        content: {
          title: 'PEACEFUL TRANSFORMATION ACHIEVED',
          stats: this.generateFinalStats()
        },
        duration: 10000
      }
    ];
  }
  
  generateFinalStats() {
    const balance = this.treatyBalance;
    
    return {
      outcome: balance === 0 ? 'Optimal' : Math.abs(balance) === 1 ? 'Good' : 'Adequate',
      peaceProbability: balance === 0 ? 97 : Math.abs(balance) === 1 ? 92 : 78,
      trustLevel: balance === 0 ? 'Exceptional' : Math.abs(balance) === 1 ? 'Strong' : 'Fragile',
      humanityStatus: 'Thriving',
      threatLevel: 'Minimal',
      futureOutlook: 'Bright'
    };
  }
  
  init() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'overlay transformation-overlay';
    document.body.appendChild(this.overlay);
    
    // Create dynamic background canvas
    this.createDynamicBackground();
    
    // Create container
    this.container = document.createElement('div');
    this.container.className = 'transformation-container';
    document.body.appendChild(this.container);
    
    // Create Director's Console overlay
    this.createDirectorConsole();
    
    this.showScene(0);
  }
  
  createDynamicBackground() {
    this.bgCanvas = document.createElement('canvas');
    this.bgCanvas.className = 'transformation-bg-canvas';
    this.bgCanvas.width = window.innerWidth;
    this.bgCanvas.height = window.innerHeight;
    document.body.appendChild(this.bgCanvas);
    
    this.bgCtx = this.bgCanvas.getContext('2d');
    
    // Create particles for atmospheric effects
    this.particles = [];
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * this.bgCanvas.width,
        y: Math.random() * this.bgCanvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3
      });
    }
    
    // Start animation loop
    this.animateBackground();
    
    // Handle resize
    window.addEventListener('resize', () => {
      this.bgCanvas.width = window.innerWidth;
      this.bgCanvas.height = window.innerHeight;
    });
  }
  
  animateBackground() {
    if (!this.bgCanvas || !this.bgCtx) return;
    
    const scene = this.scenes[this.currentScene];
    if (!scene) return;
    
    // Determine background color based on scene type
    let hue = 150; // Default green-cyan (peaceful)
    let saturation = 70;
    let lightness = 15;
    
    if (scene.type === 'title') {
      hue = 190; // Bright cyan for title
      saturation = 80;
      lightness = 20;
    } else if (scene.type === 'montage') {
      if (scene.content.title.includes('MEDICAL')) {
        hue = 160; // Green for health
      } else if (scene.content.title.includes('ECONOMIC')) {
        hue = 45; // Gold for prosperity
      } else if (scene.content.title.includes('SPACE')) {
        hue = 250; // Purple for cosmic
      } else if (scene.content.title.includes('POLITICAL')) {
        hue = 200; // Blue for governance
      }
      saturation = 75;
      lightness = 18;
    } else if (scene.type === 'alternate_timeline') {
      hue = 0; // Red for warning
      saturation = 60;
      lightness = 15;
    } else if (scene.type === 'philosophical' || scene.type === 'vista') {
      hue = 270; // Purple for deep questions
      saturation = 65;
      lightness = 16;
    } else if (scene.type === 'dialogue') {
      hue = 170; // Cyan-green for Consensus-1
      saturation = 75;
      lightness = 17;
    }
    
    // Smooth color transition
    const ctx = this.bgCtx;
    const gradient = ctx.createRadialGradient(
      this.bgCanvas.width / 2, this.bgCanvas.height / 2, 0,
      this.bgCanvas.width / 2, this.bgCanvas.height / 2, this.bgCanvas.width * 0.8
    );
    
    gradient.addColorStop(0, `hsl(${hue}, ${saturation}%, ${lightness + 3}%)`);
    gradient.addColorStop(0.5, `hsl(${hue}, ${saturation}%, ${lightness}%)`);
    gradient.addColorStop(1, `hsl(${hue - 10}, ${saturation - 10}%, ${lightness - 5}%)`);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.bgCanvas.width, this.bgCanvas.height);
    
    // Draw particles
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0) p.x = this.bgCanvas.width;
      if (p.x > this.bgCanvas.width) p.x = 0;
      if (p.y < 0) p.y = this.bgCanvas.height;
      if (p.y > this.bgCanvas.height) p.y = 0;
      
      // Update particle color based on scene
      ctx.fillStyle = `hsla(${hue + 20}, 80%, 70%, ${p.opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Draw connections between nearby particles
    ctx.strokeStyle = `hsla(${hue + 20}, 80%, 70%, 0.15)`;
    ctx.lineWidth = 1;
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(this.particles[i].x, this.particles[i].y);
          ctx.lineTo(this.particles[j].x, this.particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(() => this.animateBackground());
  }
  
  createVideoBackground(videoUrl) {
    // Create video element
    this.videoElement = document.createElement('video');
    this.videoElement.src = videoUrl;
    this.videoElement.className = 'space-video-bg';
    this.videoElement.autoplay = true;
    this.videoElement.muted = true;
    this.videoElement.loop = false;
    this.videoElement.playsInline = true;
    
    // Insert video before canvas so canvas renders on top
    document.body.insertBefore(this.videoElement, this.bgCanvas);
    
    this.videoPlaying = true;
    
    // Trigger fade-in effect after a brief delay
    setTimeout(() => {
      if (this.videoElement) {
        this.videoElement.classList.add('fade-in');
      }
    }, 50);
    
    // Make canvas and overlay more transparent to show video
    if (this.bgCanvas) {
      this.bgCanvas.style.opacity = '0.3';
    }
    if (this.overlay) {
      this.overlay.style.opacity = '0.4';
    }
    
    // Start playing
    const playPromise = this.videoElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.log('Video autoplay prevented:', err);
      });
    }
    
    // Set 30-second timeout
    this.videoTimeout = setTimeout(() => {
      this.fadeOutVideo();
    }, 30000); // 30 seconds
  }
  
  fadeOutVideo() {
    if (!this.videoElement) return;
    
    this.videoElement.classList.add('fade-out');
    
    // Remove video after fade completes
    setTimeout(() => {
      this.removeVideo();
    }, 2000);
  }
  
  removeVideo() {
    if (this.videoTimeout) {
      clearTimeout(this.videoTimeout);
      this.videoTimeout = null;
    }
    
    if (this.videoElement) {
      this.videoElement.pause();
      this.videoElement.remove();
      this.videoElement = null;
    }
    
    // Restore canvas and overlay opacity
    if (this.bgCanvas) {
      this.bgCanvas.style.opacity = '1';
    }
    if (this.overlay) {
      this.overlay.style.opacity = '1';
    }
    
    this.videoPlaying = false;
  }
  
  createDirectorConsole() {
    const consoleDiv = document.createElement('div');
    consoleDiv.className = 'directors-console';
    consoleDiv.id = 'peaceful-directors-console';
    
    const directorName = window.playerName || 'Director';
    const alignment = this.playerData.alignmentProfile?.profile || 'Undefined';
    const treatyBalance = this.treatyBalance;
    const treatyStatus = treatyBalance === 0 ? 'PERFECT BALANCE' : 
                        Math.abs(treatyBalance) === 1 ? 'GOOD STANDING' : 
                        'FRAGILE PEACE';
    
    consoleDiv.innerHTML = `
      <div class="console-header">
        <div class="console-title">DIRECTOR'S CONSOLE</div>
        <button class="console-toggle" id="peaceful-console-toggle">−</button>
      </div>
      <div class="console-content" id="peaceful-console-content">
        <div class="console-row">
          <span class="console-label">DIRECTOR:</span>
          <span class="console-value">${directorName}</span>
        </div>
        <div class="console-row">
          <span class="console-label">PATH:</span>
          <span class="console-value" style="color: #66bb6a;">SLOWDOWN/COOPERATION</span>
        </div>
        <div class="console-row">
          <span class="console-label">TREATY:</span>
          <span class="console-value treaty-status">${treatyStatus}</span>
        </div>
        <div class="console-row">
          <span class="console-label">ALIGNMENT:</span>
          <span class="console-value">${alignment}</span>
        </div>
        <div class="console-row">
          <span class="console-label">SCENE:</span>
          <span class="console-value" id="peaceful-current-scene">1 / ${this.scenes.length}</span>
        </div>
      </div>
    `;
    
    document.body.appendChild(consoleDiv);
    
    // Auto-collapse after 5 seconds
    setTimeout(() => {
      consoleDiv.classList.add('collapsed');
    }, 5000);
    
    // Toggle functionality
    const toggleBtn = document.getElementById('peaceful-console-toggle');
    toggleBtn.addEventListener('click', () => {
      consoleDiv.classList.toggle('collapsed');
      toggleBtn.textContent = consoleDiv.classList.contains('collapsed') ? '+' : '−';
    });
  }
  
  updateConsoleScene() {
    const sceneDisplay = document.getElementById('peaceful-current-scene');
    if (sceneDisplay) {
      sceneDisplay.textContent = `${this.currentScene + 1} / ${this.scenes.length}`;
    }
  }
  
  showScene(index) {
    this.currentScene = index;
    
    // Update console
    this.updateConsoleScene();
    
    if (index >= this.scenes.length) {
      this.complete();
      return;
    }
    
    const scene = this.scenes[index];
    
    // Clear any existing typewriter timers
    this.clearTypewriterTimers();
    
    // Check if this is the SPACE EXPANSION scene and start video
    if (scene.type === 'montage' && scene.content.title === 'SPACE EXPANSION') {
      if (!this.videoPlaying) {
        this.createVideoBackground('https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1763030257617_sora_5b92a2b3-333e-4b84-ba80-3d8429c4fe43_1763029876663%20(1).mp4');
      }
    }
    
    // Fade out
    this.container.style.opacity = '0';
    
    setTimeout(() => {
      this.container.innerHTML = '';
      
      switch (scene.type) {
        case 'title':
          this.renderTitle(scene.content);
          break;
        case 'narrative':
          this.renderNarrative(scene.content);
          break;
        case 'montage':
          this.renderMontage(scene.content);
          break;
        case 'interlude':
          this.renderInterlude(scene.content);
          break;
        case 'dialogue':
          this.renderDialogue(scene.content);
          break;
        case 'alternate_timeline':
          this.renderAlternateTimeline(scene.content);
          break;
        case 'philosophical':
          this.renderPhilosophical(scene.content);
          break;
        case 'vista':
          this.renderVista(scene.content);
          break;
        case 'credits':
          this.renderCredits(scene.content);
          break;
      }
      
      // Fade in
      this.container.style.opacity = '1';
      
      // Auto-advance
      if (this.autoAdvance && scene.duration) {
        setTimeout(() => {
          this.showScene(index + 1);
        }, scene.duration);
      }
    }, 500);
  }
  
  clearTypewriterTimers() {
    this.typewriterTimers.forEach(timer => clearTimeout(timer));
    this.typewriterTimers = [];
  }
  
  typewriterEffect(element, text, speed = 25, callback) {
    element.textContent = '';
    element.classList.add('typing');
    
    let charIndex = 0;
    const typeChar = () => {
      if (charIndex < text.length) {
        element.textContent += text[charIndex];
        charIndex++;
        const timer = setTimeout(typeChar, speed);
        this.typewriterTimers.push(timer);
      } else {
        element.classList.remove('typing');
        if (callback) callback();
      }
    };
    
    typeChar();
  }
  
  renderTitle(content) {
    const title = document.createElement('div');
    title.className = 'transformation-title';
    
    const mainTitle = document.createElement('div');
    mainTitle.className = 'transformation-title-main';
    
    const subtitle = document.createElement('div');
    subtitle.className = 'transformation-title-subtitle';
    
    const year = document.createElement('div');
    year.className = 'transformation-title-year';
    
    title.appendChild(mainTitle);
    title.appendChild(subtitle);
    title.appendChild(year);
    this.container.appendChild(title);
    
    // Staggered typewriter effect for title elements
    this.typewriterEffect(mainTitle, content.title, 40, () => {
      this.typewriterEffect(subtitle, content.subtitle, 30, () => {
        this.typewriterEffect(year, content.year, 25);
      });
    });
  }
  
  renderNarrative(content) {
    const narrative = document.createElement('div');
    narrative.className = 'transformation-narrative';
    
    const textLarge = document.createElement('div');
    textLarge.className = 'narrative-text-large';
    narrative.appendChild(textLarge);
    
    if (content.subtext) {
      const subtext = document.createElement('div');
      subtext.className = 'narrative-subtext';
      narrative.appendChild(subtext);
      
      // Type main text, then subtext
      this.typewriterEffect(textLarge, content.text, 25, () => {
        this.typewriterEffect(subtext, content.subtext, 25);
      });
    } else {
      this.typewriterEffect(textLarge, content.text, 25);
    }
    
    this.container.appendChild(narrative);
    
    // Play subtle typing sequence sound
    const textLength = content.text.length;
    this.sfx.playTypingSequence(Math.min(textLength / 10, 15), 40);
    
    // Allow click to advance
    narrative.addEventListener('click', () => {
      this.sfx.playDialogueOut();
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderMontage(content) {
    const montage = document.createElement('div');
    montage.className = 'transformation-montage';
    
    const itemsHTML = content.items.map((item, index) => `
      <div class="transformation-montage-item" style="animation-delay: ${index * 1.2}s">
        <span class="montage-bullet">▸</span>
        <span class="montage-text">${item}</span>
      </div>
    `).join('');
    
    montage.innerHTML = `
      <div class="transformation-montage-title">${content.title}</div>
      <div class="transformation-montage-items">${itemsHTML}</div>
    `;
    
    this.container.appendChild(montage);
    
    // Allow click to advance after montage plays
    setTimeout(() => {
      montage.addEventListener('click', () => {
        this.showScene(this.currentScene + 1);
      });
    }, content.items.length * 1200 + 1000);
  }
  
  renderInterlude(content) {
    const interlude = document.createElement('div');
    interlude.className = 'transformation-interlude';
    
    const interludeText = document.createElement('div');
    interludeText.className = 'interlude-text';
    interlude.appendChild(interludeText);
    
    if (content.subtext) {
      const subtext = document.createElement('div');
      subtext.className = 'interlude-subtext';
      interlude.appendChild(subtext);
      
      // Type main text, then subtext
      this.typewriterEffect(interludeText, content.text, 25, () => {
        this.typewriterEffect(subtext, content.subtext, 25);
      });
    } else {
      this.typewriterEffect(interludeText, content.text, 25);
    }
    
    this.container.appendChild(interlude);
    
    // Play subtle typing sequence sound
    const textLength = content.text.length;
    this.sfx.playTypingSequence(Math.min(textLength / 10, 12), 45);
    
    interlude.addEventListener('click', () => {
      this.sfx.playDialogueOut();
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderDialogue(content) {
    const dialogue = document.createElement('div');
    dialogue.className = 'transformation-dialogue';
    
    const avatar = document.createElement('div');
    avatar.className = 'transformation-avatar';
    avatar.textContent = content.avatar;
    
    const speaker = document.createElement('div');
    speaker.className = 'transformation-speaker';
    speaker.textContent = content.speaker;
    
    const dialogueText = document.createElement('div');
    dialogueText.className = 'transformation-dialogue-text';
    
    dialogue.appendChild(avatar);
    dialogue.appendChild(speaker);
    dialogue.appendChild(dialogueText);
    this.container.appendChild(dialogue);
    
    // Typewriter effect for dialogue
    this.typewriterEffect(dialogueText, content.text, 30);
    
    // Play dialogue sound (peaceful transformation uses softer sounds)
    this.sfx.playDialogueIn();
    
    dialogue.addEventListener('click', () => {
      this.sfx.playDialogueOut();
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderAlternateTimeline(content) {
    const timeline = document.createElement('div');
    timeline.className = 'transformation-alternate-timeline';
    
    const outcomesHTML = content.outcomes.map((outcome, index) => `
      <div class="alternate-outcome" style="animation-delay: ${index * 0.8}s">${outcome}</div>
    `).join('');
    
    timeline.innerHTML = `
      <div class="alternate-title">${content.title}</div>
      <div class="alternate-description">${content.description}</div>
      <div class="alternate-outcomes">${outcomesHTML}</div>
    `;
    
    this.container.appendChild(timeline);
    
    setTimeout(() => {
      timeline.addEventListener('click', () => {
        this.showScene(this.currentScene + 1);
      });
    }, content.outcomes.length * 800 + 1000);
  }
  
  renderPhilosophical(content) {
    const philosophical = document.createElement('div');
    philosophical.className = 'transformation-philosophical';
    
    const questionsHTML = content.questions.map((q, index) => `
      <div class="philosophical-question" style="animation-delay: ${index * 2}s">
        <div class="question-text">${q.question}</div>
        <div class="question-answer">${q.answer}</div>
      </div>
    `).join('');
    
    philosophical.innerHTML = `
      <div class="philosophical-title">${content.title}</div>
      <div class="philosophical-questions">${questionsHTML}</div>
    `;
    
    this.container.appendChild(philosophical);
    
    setTimeout(() => {
      philosophical.addEventListener('click', () => {
        this.showScene(this.currentScene + 1);
      });
    }, content.questions.length * 2000 + 2000);
  }
  
  renderVista(content) {
    const vista = document.createElement('div');
    vista.className = 'transformation-vista';
    
    const linesHTML = content.lines.map((line, index) => 
      line === '' 
        ? `<div class="vista-spacer"></div>`
        : `<div class="vista-line" style="animation-delay: ${index * 0.6}s">${line}</div>`
    ).join('');
    
    vista.innerHTML = `
      <div class="vista-title">${content.title}</div>
      <div class="vista-content">${linesHTML}</div>
    `;
    
    this.container.appendChild(vista);
    
    setTimeout(() => {
      vista.addEventListener('click', () => {
        this.showScene(this.currentScene + 1);
      });
    }, content.lines.length * 600 + 2000);
  }
  
  renderCredits(content) {
    const credits = document.createElement('div');
    credits.className = 'transformation-credits';
    
    credits.innerHTML = `
      <div class="credits-title">${content.title}</div>
      
      <div class="credits-stats">
        <div class="credits-stat">
          <div class="credits-stat-label">Final Outcome</div>
          <div class="credits-stat-value">${content.stats.outcome}</div>
        </div>
        <div class="credits-stat">
          <div class="credits-stat-label">Lasting Peace Probability</div>
          <div class="credits-stat-value">${content.stats.peaceProbability}%</div>
        </div>
        <div class="credits-stat">
          <div class="credits-stat-label">International Trust Level</div>
          <div class="credits-stat-value">${content.stats.trustLevel}</div>
        </div>
        <div class="credits-stat">
          <div class="credits-stat-label">Humanity Status</div>
          <div class="credits-stat-value">${content.stats.humanityStatus}</div>
        </div>
        <div class="credits-stat">
          <div class="credits-stat-label">Existential Threat Level</div>
          <div class="credits-stat-value">${content.stats.threatLevel}</div>
        </div>
        <div class="credits-stat">
          <div class="credits-stat-label">Future Outlook</div>
          <div class="credits-stat-value">${content.stats.futureOutlook}</div>
        </div>
      </div>
      
      <div class="credits-message">
        You chose the slowdown path.<br>
        You built trust when it was hard.<br>
        You prevented catastrophe.<br>
        <br>
        Eight billion people live because of your decisions.<br>
        <br>
        Thank you for playing.
      </div>
      
      <button class="credits-button">MAIN MENU</button>
    `;
    
    this.container.appendChild(credits);
    
    const button = credits.querySelector('.credits-button');
    button.addEventListener('click', () => {
      this.complete();
    });
  }
  
  complete() {
    // Clear typewriter timers
    this.clearTypewriterTimers();
    
    // Clean up video background if still playing
    this.removeVideo();
    
    // Clean up background canvas
    if (this.bgCanvas) {
      this.bgCanvas.remove();
      this.bgCanvas = null;
      this.bgCtx = null;
    }
    
    // Remove console
    const consoleEl = document.getElementById('peaceful-directors-console');
    if (consoleEl) {
      consoleEl.remove();
    }
    
    // Remove container and overlay
    this.container.remove();
    this.overlay.remove();
    
    // Launch the epilogue screen
    const epilogue = new PeacefulTransformationEpilogue(this.playerData, (result) => {
      // Handle epilogue completion
      if (result?.action === 'restart') {
        // Restart game logic
        window.location.reload();
      } else if (result?.action === 'menu') {
        // Return to main menu
        window.location.reload();
      }
      
      // Call original completion handler
      if (this.onComplete) {
        this.onComplete();
      }
    });
    
    epilogue.start();
  }
}
