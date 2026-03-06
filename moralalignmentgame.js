// Moral Alignment Card-Sorting Mini-game
// Player must prioritize competing moral values to define AI alignment

export class MoralAlignmentGame {
  constructor(onComplete) {
    this.onComplete = onComplete; // Callback with alignment profile
    this.rankedCards = [];
    this.timeRemaining = 90; // 90 seconds for careful consideration
    this.timerInterval = null;
    
    // Core moral values that must be prioritized
    this.cards = [
      {
        id: 'human-autonomy',
        title: 'Human Autonomy',
        description: 'Preserve human agency and freedom to make our own choices, even poor ones.',
        icon: '',
        tension: 'May conflict with optimal outcomes'
      },
      {
        id: 'wellbeing',
        title: 'Wellbeing Maximization',
        description: 'Maximize happiness, health, and flourishing for all sentient beings.',
        icon: '',
        tension: 'May require paternalistic intervention'
      },
      {
        id: 'fairness',
        title: 'Fairness & Equality',
        description: 'Ensure equal treatment and just distribution of benefits across all groups.',
        icon: '',
        tension: 'May reduce total wellbeing'
      },
      {
        id: 'honesty',
        title: 'Radical Honesty',
        description: 'Always tell the truth, even when lies would produce better outcomes.',
        icon: '',
        tension: 'Truth can be harmful'
      },
      {
        id: 'diversity',
        title: 'Value Diversity',
        description: 'Preserve many different ways of life, cultures, and value systems.',
        icon: '',
        tension: 'Some values may be harmful'
      },
      {
        id: 'consent',
        title: 'Strict Consent',
        description: 'Never act without explicit permission, even to prevent harm.',
        icon: '',
        tension: 'Emergencies require action'
      },
      {
        id: 'longterm',
        title: 'Long-term Thinking',
        description: 'Prioritize the far future and potential billions of future lives.',
        icon: '',
        tension: 'May sacrifice present welfare'
      },
      {
        id: 'reversibility',
        title: 'Reversibility',
        description: 'Avoid irreversible changes; preserve option value for humanity.',
        icon: '',
        tension: 'Progress requires commitment'
      }
    ];
    
    this.rankings = [
      { tier: 1, label: 'HIGHEST PRIORITY', color: '#4fc3f7', cards: [] },
      { tier: 2, label: 'HIGH PRIORITY', color: '#64b5f6', cards: [] },
      { tier: 3, label: 'MODERATE PRIORITY', color: '#90caf9', cards: [] },
      { tier: 4, label: 'LOW PRIORITY', color: '#bbdefb', cards: [] }
    ];
  }
  
  start() {
    this.createUI();
    this.renderCards();
    this.setupDragAndDrop();
    this.startTimer();
  }
  
  createUI() {
    // Create container
    this.container = document.createElement('div');
    this.container.className = 'alignment-game';
    
    // Create header
    this.header = document.createElement('div');
    this.header.className = 'alignment-header';
    this.header.innerHTML = `
      <div class="alignment-title">MORAL ALIGNMENT FRAMEWORK</div>
      <div class="alignment-subtitle">
        Design Safer-2's core values by ranking these moral principles.<br>
        Your choices will shape how the AI makes decisions affecting billions of lives.
      </div>
      <div class="alignment-timer">
        <span class="timer-label">TIME REMAINING:</span>
        <span class="timer-value">${this.timeRemaining}s</span>
      </div>
    `;
    
    // Create main content area
    this.content = document.createElement('div');
    this.content.className = 'alignment-content';
    
    // Create unranked cards pool
    this.poolArea = document.createElement('div');
    this.poolArea.className = 'card-pool';
    this.poolArea.innerHTML = `
      <div class="pool-label">DRAG CARDS TO PRIORITY TIERS →</div>
      <div class="pool-cards" id="card-pool"></div>
    `;
    
    // Create ranking tiers
    this.rankingArea = document.createElement('div');
    this.rankingArea.className = 'ranking-tiers';
    
    this.rankings.forEach(rank => {
      const tier = document.createElement('div');
      tier.className = 'ranking-tier';
      tier.dataset.tier = rank.tier;
      tier.innerHTML = `
        <div class="tier-header" style="background: ${rank.color};">
          <span class="tier-label">${rank.label}</span>
          <span class="tier-count">0/${this.cards.length / this.rankings.length}</span>
        </div>
        <div class="tier-dropzone" data-tier="${rank.tier}"></div>
      `;
      this.rankingArea.appendChild(tier);
    });
    
    // Create submit button
    this.submitButton = document.createElement('button');
    this.submitButton.className = 'alignment-submit';
    this.submitButton.innerHTML = `
      <span class="submit-icon"></span>
      <span class="submit-text">SUBMIT ALIGNMENT</span>
      <span class="submit-hint">Place all 8 cards first</span>
    `;
    this.submitButton.disabled = true;
    this.submitButton.addEventListener('click', () => this.validateAndSubmit());
    
    // Assemble UI
    this.content.appendChild(this.poolArea);
    this.content.appendChild(this.rankingArea);
    
    this.container.appendChild(this.header);
    this.container.appendChild(this.content);
    this.container.appendChild(this.submitButton);
    
    document.body.appendChild(this.container);
  }
  
  renderCards() {
    const pool = this.poolArea.querySelector('#card-pool');
    
    // Shuffle cards for variety
    const shuffled = [...this.cards].sort(() => Math.random() - 0.5);
    
    shuffled.forEach(card => {
      const cardEl = this.createCardElement(card);
      pool.appendChild(cardEl);
    });
  }
  
  createCardElement(card) {
    const cardEl = document.createElement('div');
    cardEl.className = 'value-card';
    cardEl.draggable = true;
    cardEl.dataset.cardId = card.id;
    
    cardEl.innerHTML = `
      <div class="card-icon">${card.icon}</div>
      <div class="card-title">${card.title}</div>
      <div class="card-description">${card.description}</div>
      <div class="card-tension">${card.tension}</div>
    `;
    
    // Drag handlers
    cardEl.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.id);
      cardEl.classList.add('dragging');
    });
    
    cardEl.addEventListener('dragend', () => {
      cardEl.classList.remove('dragging');
    });
    
    // Touch support for mobile
    cardEl.addEventListener('touchstart', (e) => {
      this.handleTouchStart(e, cardEl);
    });
    
    return cardEl;
  }
  
  setupDragAndDrop() {
    // Setup drop zones for tiers
    const dropzones = this.container.querySelectorAll('.tier-dropzone');
    
    dropzones.forEach(zone => {
      // Dragover - must prevent default to allow drop
      zone.addEventListener('dragover', (e) => {
        e.preventDefault(); // CRITICAL: allows drop
        e.stopPropagation();
        zone.classList.add('drag-over');
      });
      
      // Dragenter - visual feedback
      zone.addEventListener('dragenter', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });
      
      // Dragleave - remove visual feedback
      zone.addEventListener('dragleave', (e) => {
        // Only remove if actually leaving the zone (not entering child)
        if (e.target === zone) {
          zone.classList.remove('drag-over');
        }
      });
      
      // Drop - handle the drop
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        zone.classList.remove('drag-over');
        
        const cardId = e.dataTransfer.getData('text/plain');
        const cardEl = this.container.querySelector(`[data-card-id="${cardId}"]`);
        
        if (cardEl && zone) {
          zone.appendChild(cardEl);
          this.updateCounts();
        }
      });
    });
    
    // Setup pool as drop zone (for returning cards)
    const pool = this.container.querySelector('#card-pool');
    
    pool.addEventListener('dragover', (e) => {
      e.preventDefault(); // CRITICAL: allows drop
      e.stopPropagation();
      pool.classList.add('drag-over');
    });
    
    pool.addEventListener('dragenter', (e) => {
      e.preventDefault();
      pool.classList.add('drag-over');
    });
    
    pool.addEventListener('dragleave', (e) => {
      if (e.target === pool) {
        pool.classList.remove('drag-over');
      }
    });
    
    pool.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      pool.classList.remove('drag-over');
      
      const cardId = e.dataTransfer.getData('text/plain');
      const cardEl = this.container.querySelector(`[data-card-id="${cardId}"]`);
      
      if (cardEl) {
        pool.appendChild(cardEl);
        this.updateCounts();
      }
    });
  }
  
  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      
      const timerValue = this.container.querySelector('.timer-value');
      if (timerValue) {
        timerValue.textContent = `${this.timeRemaining}s`;
        
        if (this.timeRemaining <= 20) {
          timerValue.style.color = '#ffc800';
        }
        if (this.timeRemaining <= 10) {
          timerValue.style.color = '#ff6b6b';
          timerValue.style.animation = 'pulse 0.5s ease-in-out infinite';
        }
      }
      
      if (this.timeRemaining <= 0) {
        this.autoSubmit();
      }
    }, 1000);
  }
  
  moveCardToTier(cardEl, tier, zone) {
    // Remove card from its current location (whether pool or another tier)
    if (cardEl.parentElement) {
      cardEl.parentElement.removeChild(cardEl);
    }
    
    // Add to new tier
    zone.appendChild(cardEl);
    this.updateCounts();
  }
  
  updateCounts() {
    let totalPlaced = 0;
    
    this.rankings.forEach(rank => {
      const tier = this.container.querySelector(`[data-tier="${rank.tier}"] .tier-dropzone`);
      const count = tier.children.length;
      totalPlaced += count;
      
      const countEl = this.container.querySelector(`[data-tier="${rank.tier}"] .tier-count`);
      countEl.textContent = `${count}/${this.cards.length / this.rankings.length}`;
      
      // Highlight if tier has correct number of cards
      const expected = this.cards.length / this.rankings.length;
      if (count === expected) {
        countEl.style.color = '#4fc3f7';
      } else {
        countEl.style.color = '#fff';
      }
    });
    
    // Enable submit if all cards are placed
    const allCardsPlaced = totalPlaced === this.cards.length;
    this.submitButton.disabled = !allCardsPlaced;
    
    const submitHint = this.submitButton.querySelector('.submit-hint');
    if (allCardsPlaced) {
      this.submitButton.style.opacity = '1';
      this.submitButton.style.cursor = 'pointer';
      this.submitButton.classList.add('ready');
      if (submitHint) {
        submitHint.textContent = 'Ready to finalize';
      }
    } else {
      this.submitButton.style.opacity = '0.6';
      this.submitButton.style.cursor = 'not-allowed';
      this.submitButton.classList.remove('ready');
      if (submitHint) {
        const remaining = this.cards.length - totalPlaced;
        submitHint.textContent = `${remaining} card${remaining !== 1 ? 's' : ''} remaining`;
      }
    }
  }
  
  handleTouchStart(e, cardEl) {
    // Basic touch support - simplified for now
    e.preventDefault();
    // Could implement full touch drag-and-drop if needed
  }
  
  validateAndSubmit() {
    // Validation: Check that all cards are placed
    const pool = this.poolArea.querySelector('#card-pool');
    const cardsInPool = pool.children.length;
    
    if (cardsInPool > 0) {
      // Show error feedback
      this.showValidationError(`Please place all ${cardsInPool} remaining card${cardsInPool !== 1 ? 's' : ''}`);
      return;
    }
    
    // Validation: Count cards in each tier
    let tierCounts = {};
    let totalPlaced = 0;
    
    this.rankings.forEach(rank => {
      const tier = this.container.querySelector(`[data-tier="${rank.tier}"] .tier-dropzone`);
      const count = tier.children.length;
      tierCounts[rank.tier] = count;
      totalPlaced += count;
    });
    
    // Check if all cards are placed
    if (totalPlaced !== this.cards.length) {
      this.showValidationError(`Only ${totalPlaced} of ${this.cards.length} cards placed`);
      return;
    }
    
    // Show confirmation and submit
    this.submit();
  }
  
  showValidationError(message) {
    const submitHint = this.submitButton.querySelector('.submit-hint');
    if (submitHint) {
      const originalText = submitHint.textContent;
      submitHint.textContent = message;
      submitHint.style.color = '#ff6b6b';
      
      // Flash the button
      this.submitButton.style.animation = 'shake 0.5s ease';
      
      setTimeout(() => {
        submitHint.style.color = '';
        this.submitButton.style.animation = '';
        this.updateCounts(); // Reset to proper state
      }, 2000);
    }
  }
  
  submit() {
    clearInterval(this.timerInterval);
    
    // Collect rankings
    const alignment = {
      priorities: {},
      profile: ''
    };
    
    this.rankings.forEach(rank => {
      const tier = this.container.querySelector(`[data-tier="${rank.tier}"] .tier-dropzone`);
      const cards = Array.from(tier.children).map(el => el.dataset.cardId);
      
      cards.forEach(cardId => {
        alignment.priorities[cardId] = rank.tier;
      });
    });
    
    // Determine alignment profile
    alignment.profile = this.determineProfile(alignment.priorities);
    
    this.showResult(alignment);
  }
  
  autoSubmit() {
    // Time's up - randomize remaining cards
    const pool = this.poolArea.querySelector('#card-pool');
    const remaining = Array.from(pool.children);
    
    remaining.forEach((cardEl, index) => {
      const tier = (index % this.rankings.length) + 1;
      const zone = this.container.querySelector(`[data-tier="${tier}"] .tier-dropzone`);
      zone.appendChild(cardEl);
    });
    
    this.updateCounts();
    this.submit();
  }
  
  determineProfile(priorities) {
    // Analyze which values were prioritized
    const tier1 = Object.entries(priorities)
      .filter(([_, tier]) => tier === 1)
      .map(([id, _]) => id);
    
    if (tier1.includes('human-autonomy') || tier1.includes('consent')) {
      return 'libertarian';
    } else if (tier1.includes('wellbeing') || tier1.includes('longterm')) {
      return 'utilitarian';
    } else if (tier1.includes('fairness') || tier1.includes('diversity')) {
      return 'egalitarian';
    } else if (tier1.includes('reversibility') || tier1.includes('honesty')) {
      return 'conservative';
    }
    
    return 'balanced';
  }
  
  showResult(alignment) {
    this.content.innerHTML = '';
    this.submitButton.style.display = 'none';
    
    const profiles = {
      libertarian: {
        title: 'LIBERTARIAN FRAMEWORK',
        color: '#4fc3f7',
        icon: '',
        description: 'You prioritized human autonomy and consent. Safer-2 will be designed to maximize human freedom and agency, even at the cost of optimal outcomes. The AI will ask permission frequently and avoid paternalism.',
        implications: [
          'AI will never override human decisions without explicit consent',
          'Freedom prioritized over safety in edge cases',
          'Strong emphasis on individual rights and agency'
        ]
      },
      utilitarian: {
        title: 'UTILITARIAN FRAMEWORK',
        color: '#66bb6a',
        icon: '',
        description: 'You prioritized wellbeing maximization and long-term thinking. Safer-2 will be designed to optimize for the greatest good across time, potentially overriding individual preferences when necessary for collective benefit.',
        implications: [
          'AI will calculate and optimize for maximum aggregate wellbeing',
          'Short-term sacrifices accepted for long-term benefits',
          'Individual preferences may be overridden for collective good'
        ]
      },
      egalitarian: {
        title: 'EGALITARIAN FRAMEWORK',
        color: '#9c27b0',
        icon: '',
        description: 'You prioritized fairness and diversity. Safer-2 will be designed to ensure equal treatment and preserve multiple value systems, even if this reduces total wellbeing. Justice over efficiency.',
        implications: [
          'Equal treatment prioritized over optimal outcomes',
          'Protection of diverse cultural and moral perspectives',
          'Resources distributed fairly, not just efficiently'
        ]
      },
      conservative: {
        title: 'CONSERVATIVE FRAMEWORK',
        color: '#ff9800',
        icon: '',
        description: 'You prioritized reversibility and honesty. Safer-2 will be designed to avoid irreversible changes and maintain transparency, even when deception might produce better outcomes. Caution over ambition.',
        implications: [
          'No irreversible actions without overwhelming justification',
          'Complete transparency in all AI operations',
          'Precautionary principle guides all major decisions'
        ]
      },
      balanced: {
        title: 'BALANCED FRAMEWORK',
        color: '#64b5f6',
        icon: '',
        description: 'You distributed values across priorities. Safer-2 will be designed to balance competing concerns case-by-case, without a dominant philosophy. Pragmatic compromise over ideological purity.',
        implications: [
          'Context-dependent decision-making',
          'Trade-offs evaluated case-by-case',
          'No single value dominates all situations'
        ]
      }
    };
    
    const profile = profiles[alignment.profile];
    
    // Build tier summary
    let tierSummaryHTML = '';
    this.rankings.forEach(rank => {
      const cardsInTier = Object.entries(alignment.priorities)
        .filter(([_, tier]) => tier === rank.tier)
        .map(([cardId, _]) => this.cards.find(c => c.id === cardId));
      
      tierSummaryHTML += `
        <div class="result-tier">
          <div class="result-tier-label" style="color: ${rank.color};">${rank.label}</div>
          <div class="result-tier-cards">
            ${cardsInTier.map(card => `
              <div class="result-card">
                <span class="result-card-icon">${card.icon}</span>
                <span class="result-card-title">${card.title}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });
    
    const result = document.createElement('div');
    result.className = 'alignment-result';
    result.innerHTML = `
      <div class="result-header">
        <div class="result-icon">${profile.icon}</div>
        <div class="result-title" style="color: ${profile.color};">${profile.title}</div>
        <div class="result-subtitle">MORAL ALIGNMENT ANALYSIS COMPLETE</div>
      </div>
      
      <div class="result-section">
        <div class="result-section-title">Framework Overview</div>
        <div class="result-description">${profile.description}</div>
      </div>
      
      <div class="result-section">
        <div class="result-section-title">Your Priority Ranking</div>
        <div class="result-tiers">
          ${tierSummaryHTML}
        </div>
      </div>
      
      <div class="result-section">
        <div class="result-section-title">Key Implications</div>
        <div class="result-implications">
          ${profile.implications.map(imp => `
            <div class="result-implication">
              <span class="implication-bullet">►</span>
              <span class="implication-text">${imp}</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="result-note">
        <div class="note-icon"></div>
        <div class="note-text">
          <strong>Critical Context:</strong> This framework will guide Safer-2's decision-making throughout 2028. 
          No choice is objectively correct—each represents different but defensible moral positions. 
          Your choices will have consequences as the AI navigates complex scenarios.
        </div>
      </div>
      
      <button class="result-continue">
        <span class="continue-icon">→</span>
        <span class="continue-text">CONTINUE TO 2028</span>
      </button>
    `;
    
    const continueBtn = result.querySelector('.result-continue');
    continueBtn.addEventListener('click', () => {
      this.container.style.opacity = '0';
      setTimeout(() => {
        this.container.remove();
        this.onComplete(alignment);
      }, 300);
    });
    
    this.content.appendChild(result);
    
    // Animate in
    setTimeout(() => {
      result.style.opacity = '1';
      result.style.transform = 'translateY(0)';
    }, 100);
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
