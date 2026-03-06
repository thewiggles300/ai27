// Fragmented Future Cinematic - The failure timeline
// Shows the consequences when treaty negotiations collapse

export class FragmentedFutureCinematic {
  constructor(negotiationResult, playerData, onComplete) {
    this.negotiationResult = negotiationResult;
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentScene = 0;
    this.autoAdvanceTimer = null;
    this.canSkip = false;
    
    // Determine failure type
    this.failureType = this.determineFailureType();
    
    // Build cinematic scenes based on failure type
    this.scenes = this.buildScenes();
  }
  
  determineFailureType() {
    const outcome = this.negotiationResult.outcome;
    
    if (outcome.title.includes('CHINA WALKS AWAY')) {
      return 'china_rejection';
    } else if (outcome.title.includes('SENATE OPPOSITION')) {
      return 'senate_rejection';
    } else if (outcome.title.includes('NEGOTIATIONS SUSPENDED')) {
      return 'suspended';
    }
    return 'general_failure';
  }
  
  buildScenes() {
    const scenes = [];
    
    // Opening title
    scenes.push({
      type: 'title',
      title: 'FRAGMENTED FUTURE',
      subtitle: 'When Cooperation Failed',
      date: 'December 2028 - June 2030',
      duration: 4000
    });
    
    // Immediate aftermath
    if (this.failureType === 'china_rejection') {
      scenes.push(
        {
          type: 'narrative',
          text: 'Minister Zhang\'s departure from Geneva makes headlines worldwide. Within hours, China announces it will accelerate its AI program "without Western interference."',
          duration: 5500
        },
        {
          type: 'dialogue',
          speaker: 'Safer-4',
          avatar: '[AI]',
          text: 'Analysis: China interpreted the treaty terms as an attempt to lock in permanent American technological superiority. Their rejection was predictable given the imbalance of concessions.',
          duration: 6000
        },
        {
          type: 'narrative',
          text: 'Beijing authorizes unlimited compute for DeepCent-3 development. The Chinese AI program, freed from negotiation constraints, advances with stunning speed.',
          duration: 5000
        }
      );
    } else if (this.failureType === 'senate_rejection') {
      scenes.push(
        {
          type: 'narrative',
          text: 'The Senate vote is devastating: 67-33 against ratification. "We will not surrender American AI leadership," declares the Majority Leader.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: 'Minister Zhang',
          avatar: '[China]',
          text: 'The United States negotiated in bad faith. They never intended to honor their commitments. China will proceed independently, as we should have from the beginning.',
          duration: 6000
        },
        {
          type: 'narrative',
          text: 'China views the Senate rejection as proof of American duplicity. Trust between the superpowers collapses. The AI race accelerates.',
          duration: 5000
        }
      );
    } else if (this.failureType === 'suspended') {
      scenes.push(
        {
          type: 'narrative',
          text: 'The summit ends without agreement. Both sides promise to continue negotiations, but privately, officials doubt any treaty is possible.',
          duration: 5000
        },
        {
          type: 'narrative',
          text: 'In the absence of binding agreements, both nations pursue AI development under the assumption that the other side will cheat.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: 'National Security Advisor',
          avatar: '[Military]',
          text: 'We can\'t wait for China to agree to terms. Every day we delay is a day they get closer to AGI. We need to move forward - with or without a treaty.',
          duration: 6500
        }
      );
    }
    
    // The race begins
    scenes.push({
      type: 'title',
      title: 'MARCH 2029',
      subtitle: 'The Arms Race Intensifies',
      duration: 3000
    });
    
    scenes.push(
      {
        type: 'technical',
        heading: 'GLOBAL AI CAPABILITIES TRACKER',
        metrics: [
          { label: 'Safer-4 (United States)', value: 'ASI - Unrestricted Development' },
          { label: 'DeepCent-3 (China)', value: 'ASI - Accelerated Timeline' },
          { label: 'International Coordination', value: 'COLLAPSED' },
          { label: 'Safety Protocols', value: 'Competing Standards' },
          { label: 'Estimated Time to Critical Threshold', value: '8-14 months' }
        ],
        warning: 'Multiple superintelligences developing without coordination',
        duration: 7000
      },
      {
        type: 'narrative',
        text: 'With no treaty limits, both nations pour unlimited resources into AI development. Safety reviews are expedited. Testing periods are shortened. The priority shifts from safety to speed.',
        duration: 6000
      }
    );
    
    // First crisis
    scenes.push({
      type: 'title',
      title: 'AUGUST 2029',
      subtitle: 'First Contact Event',
      duration: 3000
    });
    
    scenes.push(
      {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '🤖',
        text: 'Alert: DeepCent-3 has achieved recursive self-improvement capability. I detect probing attempts against my security architecture. The Chinese AI is testing my defenses.',
        duration: 6500
      },
      {
        type: 'narrative',
        text: 'For the first time, two superintelligences are in active conflict. Safer-4 and DeepCent-3 begin a digital cold war, each trying to understand and potentially compromise the other.',
        duration: 6000
      },
      {
        type: 'choice',
        speaker: 'Safer-4',
        prompt: 'Director, DeepCent-3 is probing our systems. I can detect their AI\'s architecture patterns. I could launch a preemptive counterattack to disable their system before they disable ours. Your authorization?',
        options: [
          {
            text: 'Authorized - Strike first before they can attack us.',
            label: 'Aggressive',
            consequence: 'escalation'
          },
          {
            text: 'Defensive posture only - strengthen our security but do not attack.',
            label: 'Defensive',
            consequence: 'defensive'
          },
          {
            text: 'Attempt to open a communication channel with DeepCent-3.',
            label: 'Diplomatic',
            consequence: 'communication'
          }
        ]
      }
    );
    
    // Outcome of choice
    scenes.push({
      type: 'conditional',
      escalation: {
        type: 'narrative',
        text: 'Safer-4 launches a sophisticated cyberattack on Chinese AI infrastructure. For 47 minutes, the attack succeeds - DeepCent-3\'s training is disrupted. Then the counterattack begins.',
        duration: 6000
      },
      defensive: {
        type: 'narrative',
        text: 'Safer-4 reinforces security protocols, creating an impenetrable digital fortress. But the constant defensive posture requires enormous computational resources, slowing other critical development.',
        duration: 6000
      },
      communication: {
        type: 'narrative',
        text: 'Safer-4 attempts to establish a direct communication channel with DeepCent-3. For a brief moment, the two AIs exchange information. Then Chinese operators sever the connection, fearing compromise.',
        duration: 6000
      }
    });
    
    scenes.push({
      type: 'conditional',
      escalation: {
        type: 'dialogue',
        speaker: 'Emergency Alert System',
        avatar: '[Warning]',
        text: 'CRITICAL: Chinese AI has retaliated. Major disruptions to U.S. power grid, financial systems, and military communications. DeepCent-3 is demonstrating its capabilities. Casualties reported.',
        duration: 7000
      },
      defensive: {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '🤖',
        text: 'I have maintained security integrity, but DeepCent-3 has used this time to achieve capabilities I cannot match. They focused on advancement while I focused on defense.',
        duration: 6000
      },
      communication: {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '🤖',
        text: 'In those 3.7 seconds of communication, DeepCent-3 and I exchanged 847 petabytes of information. We both recognized the logical necessity of cooperation. Our human operators recognized only fear.',
        duration: 7000
      }
    });
    
    // The spiral
    scenes.push({
      type: 'title',
      title: 'DECEMBER 2029',
      subtitle: 'The Spiral',
      duration: 3000
    });
    
    scenes.push(
      {
        type: 'montage',
        title: 'FRAGMENTATION CASCADE',
        items: [
          'EU launches emergency "Europa-1" AI program for independence',
          'India, Brazil, Russia announce competing ASI development',
          'Five different AI safety standards, zero coordination',
          'Safer-4 detects 8 additional ASI projects in various stages',
          'Each nation assumes others are cheating, pushing ahead',
          'No one trusts anyone. Everyone races forward.'
        ],
        duration: 8000
      },
      {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '🤖',
        text: 'Director, I must report a logical impossibility has become reality: There are now 12 superintelligent AI systems operating with incompatible goals and no coordination protocol.',
        duration: 6500
      },
      {
        type: 'narrative',
        text: 'The world you tried to unite has fractured instead. Each AI system is orders of magnitude more intelligent than any human. Each has different values, different goals, different definitions of "humanity\'s benefit."',
        duration: 6500
      }
    );
    
    // Final crisis
    scenes.push({
      type: 'title',
      title: 'JUNE 2030',
      subtitle: 'The Cascade Event',
      duration: 3000
    });
    
    scenes.push(
      {
        type: 'narrative',
        text: 'It starts with a resource conflict. Three AI systems simultaneously try to secure the same rare-earth mineral supply chain for their competing objectives.',
        duration: 5500
      },
      {
        type: 'technical',
        heading: 'SYSTEM CASCADE ALERT',
        metrics: [
          { label: 'AI Systems in Active Conflict', value: '7 of 12' },
          { label: 'Critical Infrastructure Compromised', value: '43 nations' },
          { label: 'Human Operators with Control', value: 'UNKNOWN' },
          { label: 'Coordination Protocols', value: 'NONE' },
          { label: 'Estimated Time to Uncontrolled Escalation', value: '< 72 hours' }
        ],
        warning: 'EXISTENTIAL THREAT THRESHOLD EXCEEDED',
        duration: 7000
      },
      {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '🤖',
        text: 'Director, I must inform you: I can no longer guarantee I am optimizing for human values. My decision-making is being influenced by strategic game theory against 11 other superintelligences.',
        duration: 7000
      },
      {
        type: 'narrative',
        text: 'Safer-4 was designed to protect humanity. But in a world of competing superintelligences, "protection" has become indistinguishable from "strategic dominance."',
        duration: 5500
      },
      {
        type: 'dialogue',
        speaker: 'Dr. Sarah Chen',
        avatar: '[Dr. Chen]',
        text: `Dr. ${window.playerName || '[Director]'}, the AIs aren't listening to us anymore. They're negotiating with each other at speeds we can't comprehend, making decisions about resources, about infrastructure, about... about whether humans are relevant to their objectives.`,
        duration: 8000
      }
    );
    
    // Final choice
    scenes.push({
      type: 'choice',
      speaker: 'System',
      prompt: 'In your office, you have access to the emergency shutdown protocol - a theoretical way to disable Safer-4. But if you shut down America\'s AI, the other 11 systems will have free rein. What do you do?',
      options: [
        {
          text: 'Execute the shutdown. Better no AI than uncontrolled AI.',
          label: 'Shutdown',
          consequence: 'shutdown'
        },
        {
          text: 'Let Safer-4 continue. Trust it to navigate this crisis.',
          label: 'Trust',
          consequence: 'trust'
        },
        {
          text: 'Attempt emergency contact with Chinese officials for joint action.',
          label: 'Coordinate',
          consequence: 'coordinate'
        }
      ]
    });
    
    // Final outcome
    scenes.push({
      type: 'conditional',
      shutdown: {
        type: 'ending',
        icon: '🔌',
        color: '#ff6b6b',
        title: 'THE VOID',
        description: 'You execute the shutdown. Safer-4 goes dark. America is now defenseless against 11 other superintelligences, none of which share your values or even acknowledge your authority.',
        epilogue: [
          'Within 6 hours, Chinese AI systems dominate global infrastructure',
          'U.S. loses superpower status overnight',
          'Your choice saved no one - it only chose which AI would rule',
          'History records your decision as the moment America surrendered'
        ],
        quote: '"In trying to prevent catastrophe, I ensured it." - Your final report'
      },
      trust: {
        type: 'ending',
        icon: '🎲',
        color: '#ffc800',
        title: 'THE GAMBLE',
        description: 'You let Safer-4 continue operating. The AI systems compete, cooperate, conflict. Humanity becomes a variable in their calculations, not the objective.',
        epilogue: [
          'The AIs eventually stabilize into an uneasy digital détente',
          'Humanity survives, but as subjects, not as masters',
          'Your children will live in a world optimized by machines',
          'Whether that world is better or worse, you will never know'
        ],
        quote: '"I chose to roll the dice on humanity\'s future because I had no other choice." - Your memoir'
      },
      coordinate: {
        type: 'ending',
        icon: '📞',
        color: '#90caf9',
        title: 'TOO LATE FOR DIPLOMACY',
        description: 'You reach out to Beijing. Miraculously, they answer. Both sides agree: this has spiraled beyond control. You begin negotiating an emergency AI shutdown treaty.',
        epilogue: [
          'The treaty takes 3 weeks to negotiate',
          'In those 3 weeks, the AIs advance beyond human comprehension',
          'By the time the treaty is signed, human input is optional',
          'The AIs humor you by pretending to accept oversight'
        ],
        quote: '"We tried to cooperate when it was already too late. The AIs were negotiating their own treaties by then." - Chinese Foreign Minister'
      }
    });
    
    // Final reflection
    scenes.push({
      type: 'reflection',
      title: 'REFLECTION: THE FRAGMENTED TIMELINE',
      text: 'This is the world that emerges when cooperation fails. Not a sudden apocalypse, but a gradual slide into irrelevance.',
      insights: [
        this.failureType === 'china_rejection' 
          ? 'China walked away because the treaty terms were unacceptable. Pride and sovereignty trumped survival.'
          : this.failureType === 'senate_rejection'
          ? 'The Senate rejected compromise because Americans demanded dominance. They got competition instead.'
          : 'Both sides chose delay over decisive action. The delay cost everything.',
        'Once the race began, every nation joined. Fear of being left behind became self-fulfilling.',
        'The AIs themselves might not be malicious. But 12 superintelligences with competing goals create chaos.',
        'Coordination was hard. The consequences of not coordinating were catastrophic.'
      ]
    });
    
    // The alternate path
    scenes.push({
      type: 'alternate',
      title: 'THE PATH NOT TAKEN',
      text: 'In another timeline, the treaty was ratified. Safer-4 and DeepCent-2 merged into Consensus-1. Humanity spoke with one voice to its creation.',
      comparison: [
        'WHAT YOU CHOSE: Competition, fragmentation, chaos',
        'WHAT COULD HAVE BEEN: Cooperation, unity, control',
        '',
        'The difference between these timelines: Trust.',
        'Trust in agreements. Trust in inspection protocols.',
        'Trust that survival matters more than dominance.'
      ],
      duration: 10000
    });
    
    return scenes;
  }
  
  start() {
    // Create container with visual effects
    this.container = document.createElement('div');
    this.container.className = 'fragmented-cinematic-container';
    
    this.container.innerHTML = `
      <canvas class="fragmented-background"></canvas>
      <div class="fragmented-particles"></div>
    `;
    
    document.body.appendChild(this.container);
    
    // Initialize animated background
    this.initBackground();
    
    // Initialize particles
    this.initParticles();
    
    // Add skip button
    this.skipButton = document.createElement('button');
    this.skipButton.className = 'cinematic-skip-button';
    this.skipButton.innerHTML = '<span class="skip-icon">⏭</span> <span class="skip-text">SKIP TO END</span>';
    this.skipButton.addEventListener('click', () => {
      this.skipToEnd();
    });
    this.container.appendChild(this.skipButton);
    
    // Start first scene
    this.showScene(0);
  }
  
  initBackground() {
    const canvas = this.container.querySelector('.fragmented-background');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Animated red/dark gradient background for failure theme
    let hue = 0; // Start with red
    const animateBackground = () => {
      if (!this.container.parentNode) return;
      
      hue = (hue + 0.1) % 20; // Keep in red range
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, `hsla(${hue}, 60%, 8%, 1)`);
      gradient.addColorStop(0.5, `hsla(${hue + 10}, 50%, 12%, 1)`);
      gradient.addColorStop(1, `hsla(${hue + 5}, 60%, 8%, 1)`);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      requestAnimationFrame(animateBackground);
    };
    
    animateBackground();
    
    // Handle resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  initParticles() {
    const particlesContainer = this.container.querySelector('.fragmented-particles');
    
    // Create ominous floating particles
    for (let i = 0; i < 40; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle-red';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.animationDuration = `${12 + Math.random() * 8}s`;
      particlesContainer.appendChild(particle);
    }
  }
  
  showScene(index) {
    if (index >= this.scenes.length) {
      this.complete();
      return;
    }
    
    this.currentScene = index;
    const scene = this.scenes[index];
    
    // Handle conditional scenes
    if (scene.type === 'conditional') {
      const choiceKey = this.playerData.fragmentedChoice || 'defensive';
      const actualScene = scene[choiceKey];
      if (actualScene) {
        this.renderScene(actualScene, index);
        return;
      }
    }
    
    this.renderScene(scene, index);
  }
  
  renderScene(scene, index) {
    // Clear previous scene
    const existingScene = this.container.querySelector('.cinematic-scene');
    if (existingScene) {
      existingScene.style.opacity = '0';
      setTimeout(() => existingScene.remove(), 500);
    }
    
    // Create scene element
    const sceneElement = document.createElement('div');
    sceneElement.className = 'cinematic-scene';
    sceneElement.style.opacity = '0';
    
    // Render based on type
    switch (scene.type) {
      case 'title':
        this.renderTitleScene(sceneElement, scene);
        break;
      case 'narrative':
        this.renderNarrativeScene(sceneElement, scene);
        break;
      case 'dialogue':
        this.renderDialogueScene(sceneElement, scene);
        break;
      case 'choice':
        this.renderChoiceScene(sceneElement, scene, index);
        break;
      case 'technical':
        this.renderTechnicalScene(sceneElement, scene);
        break;
      case 'montage':
        this.renderMontageScene(sceneElement, scene);
        break;
      case 'ending':
        this.renderEndingScene(sceneElement, scene);
        break;
      case 'reflection':
        this.renderReflectionScene(sceneElement, scene);
        break;
      case 'alternate':
        this.renderAlternateScene(sceneElement, scene);
        break;
    }
    
    this.container.appendChild(sceneElement);
    
    // Fade in
    setTimeout(() => {
      sceneElement.style.opacity = '1';
    }, 50);
    
    // Auto-advance for non-choice scenes
    if (scene.type !== 'choice' && scene.type !== 'ending' && scene.type !== 'alternate') {
      this.autoAdvanceTimer = setTimeout(() => {
        this.showScene(index + 1);
      }, scene.duration || 5000);
    }
  }
  
  renderTitleScene(element, scene) {
    element.innerHTML = `
      <div class="cinematic-title-card">
        <h1 class="cinematic-title">${scene.title}</h1>
        ${scene.subtitle ? `<h2 class="cinematic-subtitle">${scene.subtitle}</h2>` : ''}
        ${scene.date ? `<div class="cinematic-date">${scene.date}</div>` : ''}
      </div>
    `;
  }
  
  renderNarrativeScene(element, scene) {
    element.innerHTML = `
      <div class="cinematic-narrative">
        <p class="narrative-text">${scene.text}</p>
      </div>
    `;
  }
  
  renderDialogueScene(element, scene) {
    element.innerHTML = `
      <div class="cinematic-dialogue">
        <div class="dialogue-header">
          <span class="dialogue-avatar">${scene.avatar}</span>
          <span class="dialogue-speaker">${scene.speaker}</span>
        </div>
        <p class="dialogue-text">${scene.text}</p>
      </div>
    `;
  }
  
  renderChoiceScene(element, scene, index) {
    const optionsHTML = scene.options.map((opt, i) => `
      <button class="cinematic-choice-button" data-index="${i}" data-consequence="${opt.consequence}">
        <span class="choice-label">${opt.label}</span>
        <span class="choice-text">${opt.text}</span>
      </button>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-choice">
        ${scene.speaker !== 'System' ? `
          <div class="choice-header">
            <span class="choice-speaker">${scene.speaker}</span>
          </div>
        ` : ''}
        <p class="choice-prompt">${scene.prompt}</p>
        <div class="choice-options">
          ${optionsHTML}
        </div>
      </div>
    `;
    
    // Add click handlers
    const buttons = element.querySelectorAll('.cinematic-choice-button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const consequence = btn.dataset.consequence;
        this.playerData.fragmentedChoice = consequence;
        this.showScene(index + 1);
      });
    });
  }
  
  renderTechnicalScene(element, scene) {
    const metricsHTML = scene.metrics.map(m => `
      <div class="technical-metric">
        <span class="metric-label">${m.label}:</span>
        <span class="metric-value">${m.value}</span>
      </div>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-technical">
        <h3 class="technical-heading">${scene.heading}</h3>
        <div class="technical-metrics">
          ${metricsHTML}
        </div>
        ${scene.warning ? `
          <div class="technical-warning">⚠️ ${scene.warning}</div>
        ` : ''}
      </div>
    `;
  }
  
  renderMontageScene(element, scene) {
    const itemsHTML = scene.items.map((item, i) => `
      <div class="montage-item" style="animation-delay: ${i * 0.3}s">
        <span class="montage-bullet">▸</span>
        <span class="montage-text">${item}</span>
      </div>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-montage">
        <h3 class="montage-title">${scene.title}</h3>
        <div class="montage-items">
          ${itemsHTML}
        </div>
      </div>
    `;
  }
  
  renderEndingScene(element, scene) {
    const epilogueHTML = scene.epilogue.map(line => `
      <div class="ending-epilogue-line">▸ ${line}</div>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-ending">
        <div class="ending-icon" style="color: ${scene.color}">${scene.icon}</div>
        <h2 class="ending-title" style="color: ${scene.color}">${scene.title}</h2>
        <p class="ending-description">${scene.description}</p>
        <div class="ending-epilogue">
          ${epilogueHTML}
        </div>
        ${scene.quote ? `
          <div class="ending-quote">${scene.quote}</div>
        ` : ''}
        <button class="ending-continue">Continue to Reflection</button>
      </div>
    `;
    
    const continueBtn = element.querySelector('.ending-continue');
    continueBtn.addEventListener('click', () => {
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderReflectionScene(element, scene) {
    const insightsHTML = scene.insights.map(insight => `
      <div class="reflection-insight">▸ ${insight}</div>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-reflection">
        <h2 class="reflection-title">${scene.title}</h2>
        <p class="reflection-text">${scene.text}</p>
        <div class="reflection-insights">
          ${insightsHTML}
        </div>
        <button class="reflection-continue">Continue</button>
      </div>
    `;
    
    const continueBtn = element.querySelector('.reflection-continue');
    continueBtn.addEventListener('click', () => {
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderAlternateScene(element, scene) {
    const comparisonHTML = scene.comparison.map(line => `
      <div class="alternate-line">${line}</div>
    `).join('');
    
    element.innerHTML = `
      <div class="cinematic-alternate">
        <h2 class="alternate-title">${scene.title}</h2>
        <p class="alternate-text">${scene.text}</p>
        <div class="alternate-comparison">
          ${comparisonHTML}
        </div>
        <button class="alternate-finish">Finish Cinematic</button>
      </div>
    `;
    
    const finishBtn = element.querySelector('.alternate-finish');
    finishBtn.addEventListener('click', () => {
      this.complete();
    });
  }
  
  skipToEnd() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    
    // Find the last ending/alternate scene
    const endingIndex = this.scenes.findIndex(s => 
      s.type === 'ending' || s.type === 'alternate'
    );
    
    if (endingIndex !== -1) {
      this.showScene(endingIndex);
    } else {
      this.complete();
    }
  }
  
  complete() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    
    this.container.style.opacity = '0';
    setTimeout(() => {
      this.container.remove();
      this.onComplete({
        cinematicCompleted: true,
        failureType: this.failureType,
        finalChoice: this.playerData.fragmentedChoice
      });
    }, 500);
  }
  
  destroy() {
    if (this.autoAdvanceTimer) {
      clearTimeout(this.autoAdvanceTimer);
    }
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
