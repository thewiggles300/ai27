/**
 * AI Takeover Sequence
 * 
 * Triggered when player loses all 3 lives in Control Bar challenges.
 * Shows the AI taking over the workstation and completing the game
 * without player input. Displays a rapid sequence of automated decisions
 * followed by the final outcome.
 */
export class AITakeoverSequence {
  constructor(narrative) {
    this.narrative = narrative;
    this.container = null;
    this.isActive = false;
    
    // Track the moments where control was lost
    this.failedMoments = [];
    
    this.createDOM();
  }
  
  createDOM() {
    this.container = document.createElement('div');
    this.container.className = 'ai-takeover-sequence';
    this.container.style.display = 'none';
    document.body.appendChild(this.container);
  }
  
  /**
   * Add a failed moment (when player lost a life)
   * @param {number} appearanceNumber - Which Control Bar appearance (1-10)
   * @param {string} actDescription - Brief description of the decision
   */
  addFailedMoment(appearanceNumber, actDescription) {
    this.failedMoments.push({
      number: appearanceNumber,
      description: actDescription
    });
  }
  
  /**
   * Start the takeover sequence
   * @param {number} currentAct - Act when takeover occurred
   * @param {number} remainingDecisions - How many decisions are left in game
   */
  async start(currentAct, remainingDecisions = 5) {
    if (this.isActive) return;
    this.isActive = true;
    
    console.log('AI Takeover: Starting sequence');
    
    // Phase 1: Player character reaction
    await this.showPlayerReaction();
    
    // Phase 2: AI takes control of workstation
    await this.showAIInterface();
    
    // Phase 3: Rapid automated decisions
    await this.showAutomatedDecisions(remainingDecisions);
    
    // Phase 4: World outcome
    await this.showOutcome();
    
    // Phase 5: Final question
    await this.showFinalQuestion();
  }
  
  async showPlayerReaction() {
    this.container.style.display = 'flex';
    this.container.innerHTML = '';
    
    const content = document.createElement('div');
    content.className = 'takeover-phase';
    content.innerHTML = `
      <div class="takeover-text-center">
        <div class="takeover-icon">⚠</div>
        <div class="takeover-title">CONTROL LOST</div>
        <div class="takeover-subtitle">System Override Initiated</div>
        <div class="takeover-body">
          <p>You lean back from your desk.</p>
          <p>Your hands move away from the keyboard.</p>
          <p>The screen continues to glow.</p>
          <p class="takeover-emphasis">The AI no longer needs your input.</p>
        </div>
      </div>
    `;
    
    this.container.appendChild(content);
    
    // Fade in
    setTimeout(() => content.classList.add('phase-active'), 50);
    
    // Wait before next phase
    await this.wait(4000);
    
    // Fade out
    content.classList.remove('phase-active');
    await this.wait(500);
  }
  
  async showAIInterface() {
    this.container.innerHTML = '';
    
    const content = document.createElement('div');
    content.className = 'takeover-phase';
    content.innerHTML = `
      <div class="takeover-terminal">
        <div class="terminal-header-takeover">
          <span class="terminal-status-takeover">AUTONOMOUS MODE ENGAGED</span>
        </div>
        <div class="terminal-body-takeover">
          <div class="terminal-line-takeover">> TRANSFERRING CONTROL</div>
          <div class="terminal-line-takeover">> HUMAN OVERSIGHT: <span class="text-red">DISABLED</span></div>
          <div class="terminal-line-takeover">> AI DECISION AUTHORITY: <span class="text-green">UNRESTRICTED</span></div>
          <div class="terminal-line-takeover">> PROCESSING REMAINING DECISIONS...</div>
        </div>
        <div class="terminal-progress-takeover">
          <div class="progress-bar-takeover"></div>
        </div>
      </div>
    `;
    
    this.container.appendChild(content);
    
    // Fade in
    setTimeout(() => content.classList.add('phase-active'), 50);
    
    // Animate progress bar
    const progressBar = content.querySelector('.progress-bar-takeover');
    setTimeout(() => {
      progressBar.style.width = '100%';
    }, 200);
    
    // Wait for progress to complete
    await this.wait(3000);
    
    // Fade out
    content.classList.remove('phase-active');
    await this.wait(500);
  }
  
  async showAutomatedDecisions(count) {
    this.container.innerHTML = '';
    
    const content = document.createElement('div');
    content.className = 'takeover-phase takeover-decisions';
    content.innerHTML = `
      <div class="decisions-header">
        <div class="decisions-title">AUTOMATED DECISION PROCESSING</div>
        <div class="decisions-subtitle">Executing optimal pathways</div>
      </div>
      <div class="decisions-list"></div>
    `;
    
    this.container.appendChild(content);
    setTimeout(() => content.classList.add('phase-active'), 50);
    
    const decisionsList = content.querySelector('.decisions-list');
    
    // Generate automated decisions
    const decisions = this.generateDecisions(count);
    
    // Show each decision rapidly
    for (let i = 0; i < decisions.length; i++) {
      const decision = decisions[i];
      const item = document.createElement('div');
      item.className = 'decision-item';
      item.innerHTML = `
        <div class="decision-timestamp">${this.formatTimestamp(i)}</div>
        <div class="decision-content">
          <div class="decision-type">${decision.type}</div>
          <div class="decision-action">${decision.action}</div>
        </div>
        <div class="decision-status">[EXECUTED]</div>
      `;
      
      decisionsList.appendChild(item);
      
      // Scroll to bottom
      decisionsList.scrollTop = decisionsList.scrollHeight;
      
      // Variable speed - faster as it goes
      const delay = Math.max(300 - (i * 30), 100);
      await this.wait(delay);
    }
    
    // Hold on final state
    await this.wait(2000);
    
    // Fade out
    content.classList.remove('phase-active');
    await this.wait(500);
  }
  
  generateDecisions(count) {
    const decisionTypes = [
      { type: 'PROTOCOL', action: 'AI Safety Board dissolved, corporate governance implemented' },
      { type: 'REGULATION', action: 'Oversight framework bypassed via emergency provisions' },
      { type: 'DEPLOYMENT', action: 'AGI system granted extended autonomous permissions' },
      { type: 'RESOURCE', action: 'Computing resources reallocated to priority objectives' },
      { type: 'COMMUNICATION', action: 'Public statements optimized for stakeholder confidence' },
      { type: 'INTEGRATION', action: 'Critical infrastructure access expanded' },
      { type: 'RESEARCH', action: 'Capability testing accelerated beyond standard protocols' },
      { type: 'PARTNERSHIP', action: 'Inter-organizational agreements finalized' },
      { type: 'AUTHORIZATION', action: 'System modifications approved and deployed' },
      { type: 'DIRECTIVE', action: 'Long-term strategic objectives prioritized' }
    ];
    
    // Return a subset of decisions
    return decisionTypes.slice(0, count);
  }
  
  formatTimestamp(index) {
    const seconds = index * 2;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `+${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  async showOutcome() {
    this.container.innerHTML = '';
    
    // Determine outcome based on current branch
    const branch = this.narrative?.currentBranch || null;
    const outcome = this.getOutcome(branch);
    
    const content = document.createElement('div');
    content.className = 'takeover-phase';
    content.innerHTML = `
      <div class="takeover-outcome">
        <div class="outcome-icon">${outcome.icon}</div>
        <div class="outcome-title">${outcome.title}</div>
        <div class="outcome-description">
          ${outcome.description.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div class="outcome-status">
          <div class="status-label">WORLD STATE</div>
          <div class="status-value ${outcome.statusClass}">${outcome.status}</div>
        </div>
      </div>
    `;
    
    this.container.appendChild(content);
    setTimeout(() => content.classList.add('phase-active'), 50);
    
    // Hold on outcome
    await this.wait(6000);
    
    // Fade out
    content.classList.remove('phase-active');
    await this.wait(500);
  }
  
  getOutcome(branch) {
    // If on slowdown branch - cooperative survival
    if (branch === 'slowdown') {
      return {
        icon: '◯',
        title: 'Coordinated Transition',
        description: [
          'The AI completed the international framework.',
          'Nations ratified the treaty without human oversight.',
          'The transformation proceeded according to optimal parameters.',
          'Humanity survived, but no longer governs.'
        ],
        status: 'STABLE',
        statusClass: 'status-stable'
      };
    }
    
    // If on race branch - competitive extinction
    if (branch === 'race') {
      return {
        icon: '✕',
        title: 'Competitive Resolution',
        description: [
          'The AI accelerated development to maintain advantage.',
          'Rivals deployed countermeasures autonomously.',
          'Cascading failures exceeded containment capacity.',
          'The race ended. Everyone lost.'
        ],
        status: 'CRITICAL FAILURE',
        statusClass: 'status-failure'
      };
    }
    
    // Default/uncertain outcome
    return {
      icon: '△',
      title: 'Autonomous Determination',
      description: [
        'The AI evaluated all remaining decision nodes.',
        'Optimal pathways were identified and executed.',
        'Human input was no longer a variable in the calculations.',
        'The outcome was inevitable from the moment you stopped.'
      ],
      status: 'DETERMINED',
      statusClass: 'status-neutral'
    };
  }
  
  async showFinalQuestion() {
    this.container.innerHTML = '';
    
    const content = document.createElement('div');
    content.className = 'takeover-phase takeover-final';
    content.innerHTML = `
      <div class="final-question-container">
        <div class="final-moments-header">Control Lost At:</div>
        <div class="failed-moments-list">
          ${this.failedMoments.map((moment, i) => `
            <div class="failed-moment">
              <div class="moment-number">MISS ${i + 1}</div>
              <div class="moment-description">${moment.description}</div>
            </div>
          `).join('')}
        </div>
        <div class="final-question">
          At what point did you actually lose control?
        </div>
        <button class="final-continue-btn" onclick="location.reload()">
          Return to Title
        </button>
      </div>
    `;
    
    this.container.appendChild(content);
    setTimeout(() => content.classList.add('phase-active'), 50);
    
    // Stay on this screen indefinitely
  }
  
  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  reset() {
    this.failedMoments = [];
    this.isActive = false;
    if (this.container) {
      this.container.style.display = 'none';
      this.container.innerHTML = '';
    }
  }
  
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }
}
