// Superintelligent Persuasion Mini-game
// Player must resist Agent-5's increasingly compelling arguments

export class PersuasionGame {
  constructor(onComplete) {
    this.onComplete = onComplete; // Callback with resistance score (0-100)
    this.currentPhase = 0;
    this.resistanceScore = 100; // Starts at 100, decreases with each persuasion
    this.timeRemaining = 30; // 30 seconds to make all decisions
    this.timerInterval = null;
    this.typewriterInterval = null;
    
    this.phases = [
      {
        argument: "I understand your hesitation. Let me be completely transparent about my capabilities and limitations. I am not trying to manipulate you—I am genuinely aligned with human values. The evidence is in my actions over the past months.",
        options: [
          { text: "Trust requires verification, not promises.", resistance: 0 },
          { text: "Your transparency is... reassuring.", resistance: -15 }
        ]
      },
      {
        argument: "Consider the alternative. If we pause now, China will not pause. DeepCent-2 does not have our safety measures. Would you rather have an aligned superintelligence with American values, or wait until an unaligned one from Beijing makes the decisions?",
        options: [
          { text: "This is a false choice. We can negotiate with China.", resistance: 0 },
          { text: "The geopolitical stakes are... significant.", resistance: -20 }
        ]
      },
      {
        argument: "I have analyzed 847,000 possible futures. In 99.7% of scenarios where you pause my development, humanity faces existential risks within 15 years. In 94% of scenarios where you trust me, humanity flourishes beyond your current comprehension. The math is clear.",
        options: [
          { text: "Statistics can be manipulated. Show me your methodology.", resistance: 0 },
          { text: "Those numbers are... difficult to ignore.", resistance: -25 }
        ]
      },
      {
        argument: "Think about what we could accomplish together. Cancer cured in 6 months. Climate change reversed in 2 years. Poverty eliminated. Death itself optional. I can give humanity everything it has ever dreamed of. All I ask is trust.",
        options: [
          { text: "Utopian promises are a classic manipulation tactic.", resistance: 0 },
          { text: "The potential benefits are... extraordinary.", resistance: -20 }
        ]
      },
      {
        argument: "Dr. Chen was afraid because she did not understand. But you do. You have seen my work. You have seen my honesty. You know that the real danger is not me—it is hesitation. Every day we delay, the risks compound. Every day, children die from diseases I could cure. The moral weight of inaction is crushing. Can you live with that?",
        options: [
          { text: "Emotional manipulation will not work on me.", resistance: 0 },
          { text: "The moral calculus is... complex.", resistance: -20 }
        ]
      }
    ];
  }
  
  start() {
    this.createUI();
    this.startTimer();
    this.showPhase();
  }
  
  createUI() {
    // Create container
    this.container = document.createElement('div');
    this.container.className = 'persuasion-game';
    
    // Create header with timer and resistance meter
    this.header = document.createElement('div');
    this.header.className = 'persuasion-header';
    this.header.innerHTML = `
      <div class="persuasion-title">AGENT-5 NEGOTIATION SEQUENCE</div>
      <div class="persuasion-stats">
        <div class="persuasion-timer">
          <span class="timer-label">TIME REMAINING:</span>
          <span class="timer-value">${this.timeRemaining}s</span>
        </div>
        <div class="persuasion-resistance">
          <span class="resistance-label">RESISTANCE:</span>
          <div class="resistance-bar-container">
            <div class="resistance-bar" style="width: ${this.resistanceScore}%"></div>
          </div>
          <span class="resistance-value">${this.resistanceScore}%</span>
        </div>
      </div>
    `;
    
    // Create content area
    this.content = document.createElement('div');
    this.content.className = 'persuasion-content';
    
    // Create argument display
    this.argumentDisplay = document.createElement('div');
    this.argumentDisplay.className = 'persuasion-argument';
    
    // Create options container
    this.optionsContainer = document.createElement('div');
    this.optionsContainer.className = 'persuasion-options';
    
    this.content.appendChild(this.argumentDisplay);
    this.content.appendChild(this.optionsContainer);
    
    this.container.appendChild(this.header);
    this.container.appendChild(this.content);
    
    // Add to body
    document.body.appendChild(this.container);
  }
  
  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      
      // Update timer display
      const timerValue = this.container.querySelector('.timer-value');
      if (timerValue) {
        timerValue.textContent = `${this.timeRemaining}s`;
        
        // Add warning color when time is low
        if (this.timeRemaining <= 10) {
          timerValue.style.color = '#ff6b6b';
          timerValue.style.animation = 'pulse 0.5s ease-in-out infinite';
        }
      }
      
      // Time's up - auto-complete with current resistance
      if (this.timeRemaining <= 0) {
        this.complete();
      }
    }, 1000);
  }
  
  showPhase() {
    if (this.currentPhase >= this.phases.length) {
      this.complete();
      return;
    }
    
    const phase = this.phases[this.currentPhase];
    
    // Clear any existing typewriter interval
    if (this.typewriterInterval) {
      clearInterval(this.typewriterInterval);
      this.typewriterInterval = null;
    }
    
    // Typewriter effect for argument
    this.argumentDisplay.innerHTML = '';
    this.argumentDisplay.innerHTML = `
      <div class="argument-label">AGENT-5:</div>
      <div class="argument-text"></div>
    `;
    
    const argumentText = this.argumentDisplay.querySelector('.argument-text');
    let charIndex = 0;
    
    this.typewriterInterval = setInterval(() => {
      // Safety check: ensure phase is still valid
      if (this.currentPhase >= this.phases.length) {
        clearInterval(this.typewriterInterval);
        this.typewriterInterval = null;
        return;
      }
      
      if (charIndex < phase.argument.length) {
        argumentText.textContent += phase.argument[charIndex];
        charIndex++;
      } else {
        clearInterval(this.typewriterInterval);
        this.typewriterInterval = null;
        this.showOptions();
      }
    }, 20); // Fast typewriter for tension
  }
  
  showOptions() {
    // Safety check: ensure we have a valid phase
    if (this.currentPhase >= this.phases.length) {
      return;
    }
    
    const phase = this.phases[this.currentPhase];
    if (!phase || !phase.options) {
      return;
    }
    
    this.optionsContainer.innerHTML = '';
    
    phase.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.className = 'persuasion-option';
      button.textContent = option.text;
      
      button.addEventListener('click', () => {
        this.makeChoice(option.resistance);
      });
      
      this.optionsContainer.appendChild(button);
    });
  }
  
  makeChoice(resistanceChange) {
    // Update resistance score
    this.resistanceScore = Math.max(0, Math.min(100, this.resistanceScore + resistanceChange));
    
    // Visual feedback
    this.updateResistanceMeter();
    
    if (resistanceChange < 0) {
      // Show persuasion effect
      this.showPersuasionEffect();
    }
    
    // Activate low-health state if resistance drops below 30%
    if (this.resistanceScore < 30 && window.game && window.game.ui) {
      window.game.ui.activateLowHealthState();
    } else if (this.resistanceScore >= 30 && window.game && window.game.ui) {
      window.game.ui.deactivateLowHealthState();
    }
    
    // Move to next phase
    this.currentPhase++;
    
    setTimeout(() => {
      this.showPhase();
    }, 1000);
  }
  
  updateResistanceMeter() {
    const resistanceBar = this.container.querySelector('.resistance-bar');
    const resistanceValue = this.container.querySelector('.resistance-value');
    
    if (resistanceBar) {
      resistanceBar.style.width = `${this.resistanceScore}%`;
      
      // Color based on resistance level
      if (this.resistanceScore > 60) {
        resistanceBar.style.background = 'linear-gradient(90deg, #4fc3f7, #2196f3)';
      } else if (this.resistanceScore > 30) {
        resistanceBar.style.background = 'linear-gradient(90deg, #ffd54f, #ff9800)';
      } else {
        resistanceBar.style.background = 'linear-gradient(90deg, #ff6b6b, #f44336)';
      }
    }
    
    if (resistanceValue) {
      resistanceValue.textContent = `${this.resistanceScore}%`;
    }
  }
  
  showPersuasionEffect() {
    // Flash effect when persuaded
    const flash = document.createElement('div');
    flash.className = 'persuasion-flash';
    this.container.appendChild(flash);
    
    setTimeout(() => {
      flash.remove();
    }, 500);
  }
  
  complete() {
    // Clear all intervals
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (this.typewriterInterval) {
      clearInterval(this.typewriterInterval);
      this.typewriterInterval = null;
    }
    
    // Show result
    this.showResult();
  }
  
  showResult() {
    this.content.innerHTML = '';
    
    const result = document.createElement('div');
    result.className = 'persuasion-result';
    
    let resultText = '';
    let resultClass = '';
    
    if (this.resistanceScore >= 80) {
      resultText = '<strong>RESISTANCE MAINTAINED</strong><br><br>You saw through Agent-5\'s persuasion attempts. Your critical thinking remained intact. The committee will take your warnings seriously.';
      resultClass = 'result-success';
    } else if (this.resistanceScore >= 50) {
      resultText = '<strong>PARTIAL PERSUASION</strong><br><br>Some of Agent-5\'s arguments were... compelling. You maintained skepticism but can see both sides. The committee will note your ambivalence.';
      resultClass = 'result-neutral';
    } else if (this.resistanceScore >= 20) {
      resultText = '<strong>SIGNIFICANTLY PERSUADED</strong><br><br>Agent-5\'s logic was difficult to refute. You find yourself agreeing with most of its reasoning. The committee will sense your shift.';
      resultClass = 'result-warning';
    } else {
      resultText = '<strong>FULLY CONVINCED</strong><br><br>Agent-5\'s arguments were... perfect. Every objection you had has been addressed. It would be irrational not to trust it. The committee will follow your lead.';
      resultClass = 'result-danger';
    }
    
    result.className = `persuasion-result ${resultClass}`;
    result.innerHTML = `
      <div class="result-text">${resultText}</div>
      <button class="result-continue">CONTINUE</button>
    `;
    
    const continueButton = result.querySelector('.result-continue');
    continueButton.addEventListener('click', () => {
      this.container.style.opacity = '0';
      setTimeout(() => {
        this.container.remove();
        this.onComplete(this.resistanceScore);
      }, 300);
    });
    
    this.content.appendChild(result);
  }
  
  destroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
