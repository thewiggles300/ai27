// Final Convergence Epilogue - Reflective finale showing the journey and outcomes
export class FinalConvergence {
  constructor(playerData, onComplete) {
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentPhase = 0;
    
    // Extract key decisions from player data
    this.treatyBalance = playerData.treatyTerms ? playerData.treatyTerms.balance : 0;
    this.alignmentProfile = playerData.alignmentProfile ? playerData.alignmentProfile.profile : 'balanced';
    this.monitoringConfig = playerData.monitoringConfig || null;
    
    // Calculate journey statistics
    this.stats = this.calculateStats();
    
    this.phases = this.generatePhases();
    this.init();
  }
  
  calculateStats() {
    const balance = this.treatyBalance;
    
    // Determine overall outcome quality
    let outcomeQuality = 'excellent';
    let peaceProbability = 95;
    let trustLevel = 'high';
    
    if (Math.abs(balance) === 0) {
      outcomeQuality = 'optimal';
      peaceProbability = 97;
      trustLevel = 'exceptional';
    } else if (Math.abs(balance) === 1) {
      outcomeQuality = 'good';
      peaceProbability = 92;
      trustLevel = 'strong';
    } else if (Math.abs(balance) === 2) {
      outcomeQuality = 'adequate';
      peaceProbability = 78;
      trustLevel = 'fragile';
    } else {
      outcomeQuality = 'concerning';
      peaceProbability = 65;
      trustLevel = 'unstable';
    }
    
    return {
      outcomeQuality,
      peaceProbability,
      trustLevel,
      yearsToAGI: '3 years',
      livesAffected: '8.2 billion',
      decisionsMade: 'Dozens',
      pathChosen: 'Slowdown & Cooperation'
    };
  }
  
  generatePhases() {
    return [
      {
        type: 'title',
        content: {
          title: 'FINAL CONVERGENCE',
          subtitle: 'August 2028 • One Month After Ratification',
          description: 'A moment to reflect before the transformation completes'
        }
      },
      {
        type: 'statistics',
        content: {
          title: 'YOUR JOURNEY',
          stats: [
            { label: 'Time Elapsed', value: '2025 - 2028', icon: '⏱' },
            { label: 'Path Chosen', value: this.stats.pathChosen, icon: '🛤' },
            { label: 'Lives Affected', value: this.stats.livesAffected, icon: '🌍' },
            { label: 'Decisions Made', value: this.stats.decisionsMade, icon: '⚖' },
            { label: 'Outcome Quality', value: this.stats.outcomeQuality.toUpperCase(), icon: '✓' },
            { label: 'Lasting Peace Probability', value: `${this.stats.peaceProbability}%`, icon: '🕊' }
          ]
        }
      },
      {
        type: 'reflection',
        content: {
          title: 'KEY DECISIONS',
          decisions: this.generateDecisionReflections()
        }
      },
      {
        type: 'world_state',
        content: {
          title: 'THE WORLD YOU CREATED',
          state: this.generateWorldState()
        }
      },
      {
        type: 'consensus_message',
        content: {
          title: 'MESSAGE FROM CONSENSUS-1',
          message: this.generateConsensusMessage()
        }
      },
      {
        type: 'final_thought',
        content: {
          title: 'FINAL REFLECTION',
          thought: this.generateFinalThought()
        }
      }
    ];
  }
  
  generateDecisionReflections() {
    const reflections = [];
    
    // October 2027 - The Critical Choice
    reflections.push({
      moment: 'October 2027',
      decision: 'The Critical Choice',
      description: 'You voted to slow down Agent-4 and prioritize safety over competition.',
      impact: 'This single decision changed everything. The race could have ended in catastrophe.',
      color: '#4fc3f7'
    });
    
    // February 2028 - Alignment
    if (this.alignmentProfile) {
      const alignmentDescriptions = {
        libertarian: 'You configured Safer-2 to maximize human autonomy and freedom.',
        utilitarian: 'You configured Safer-2 to optimize for collective wellbeing.',
        egalitarian: 'You configured Safer-2 to prioritize fairness and equality.',
        conservative: 'You configured Safer-2 to favor reversibility and transparency.',
        balanced: 'You configured Safer-2 with a balanced, pragmatic framework.'
      };
      
      reflections.push({
        moment: 'February 2028',
        decision: 'Moral Alignment Framework',
        description: alignmentDescriptions[this.alignmentProfile] || 'You defined the values that would guide humanity\'s AI.',
        impact: 'These values now shape every decision Consensus-1 makes for 8 billion people.',
        color: '#4fc3f7'
      });
    }
    
    // March 2028 - Monitoring
    if (this.monitoringConfig) {
      const autoEnforcement = this.monitoringConfig.autoEnforcement;
      reflections.push({
        moment: 'March 2028',
        decision: 'Global Monitoring Network',
        description: `You configured treaty enforcement with ${autoEnforcement ? 'autonomous' : 'human-supervised'} authority.`,
        impact: autoEnforcement 
          ? 'Consensus-1 can act without human approval. Efficient, but concerning.'
          : 'Every enforcement action requires human approval. Slower, but safer.',
        color: autoEnforcement ? '#ffd54f' : '#4fc3f7'
      });
    }
    
    // April 2028 - Treaty
    const balance = this.treatyBalance;
    let treatyDescription = '';
    let treatyImpact = '';
    
    if (balance === 0) {
      treatyDescription = 'You negotiated a perfectly balanced treaty. Both nations made equal sacrifices.';
      treatyImpact = 'The balance created genuine trust. Both sides feel heard and respected.';
    } else if (Math.abs(balance) === 1) {
      treatyDescription = balance > 0 
        ? 'You negotiated a treaty slightly favoring U.S. interests.'
        : 'You negotiated a treaty slightly favoring Chinese security concerns.';
      treatyImpact = 'The slight imbalance is manageable. Both sides accepted the pragmatic compromise.';
    } else if (Math.abs(balance) === 2) {
      treatyDescription = balance > 0
        ? 'You negotiated a treaty heavily favoring American advantage.'
        : 'You negotiated a treaty making significant concessions to China.';
      treatyImpact = 'The imbalance created resentment. Trust is fragile. This may cause problems later.';
    } else {
      treatyDescription = 'You negotiated an extremely one-sided treaty.';
      treatyImpact = 'One side feels exploited. The treaty survived, but the partnership is damaged.';
    }
    
    reflections.push({
      moment: 'April 2028',
      decision: 'Treaty Negotiation',
      description: treatyDescription,
      impact: treatyImpact,
      color: Math.abs(balance) <= 1 ? '#4fc3f7' : '#ffd54f'
    });
    
    return reflections;
  }
  
  generateWorldState() {
    const balance = this.treatyBalance;
    
    const state = {
      geopolitical: {},
      technological: {},
      economic: {},
      social: {}
    };
    
    // Geopolitical state
    if (Math.abs(balance) === 0) {
      state.geopolitical = {
        title: 'Geopolitical Landscape',
        status: 'Stable Partnership',
        description: 'U.S.-China relations are the strongest they\'ve been in decades. The balanced treaty created genuine trust.',
        indicators: [
          { label: 'Treaty Compliance', value: '100%', positive: true },
          { label: 'Diplomatic Incidents', value: 'Minimal', positive: true },
          { label: 'Cooperation Index', value: '94/100', positive: true }
        ]
      };
    } else if (Math.abs(balance) === 1) {
      state.geopolitical = {
        title: 'Geopolitical Landscape',
        status: 'Cautious Cooperation',
        description: 'Relations are functional but not warm. Both sides honor the treaty while protecting their interests.',
        indicators: [
          { label: 'Treaty Compliance', value: '97%', positive: true },
          { label: 'Diplomatic Incidents', value: 'Occasional', positive: false },
          { label: 'Cooperation Index', value: '78/100', positive: true }
        ]
      };
    } else {
      state.geopolitical = {
        title: 'Geopolitical Landscape',
        status: 'Tense Détente',
        description: 'The treaty holds but resentment simmers. Accusations and counter-accusations are common.',
        indicators: [
          { label: 'Treaty Compliance', value: '89%', positive: false },
          { label: 'Diplomatic Incidents', value: 'Frequent', positive: false },
          { label: 'Cooperation Index', value: '52/100', positive: false }
        ]
      };
    }
    
    // Technological state
    state.technological = {
      title: 'Technological Progress',
      status: 'Rapid Advancement',
      description: 'Consensus-1 is accelerating research across all domains. Breakthroughs arrive weekly.',
      indicators: [
        { label: 'Cancer Cure', value: 'Deployed', positive: true },
        { label: 'Aging Reversal', value: 'Phase III Trials', positive: true },
        { label: 'Fusion Energy', value: 'Operational', positive: true },
        { label: 'Nanotech Medicine', value: 'Early Deployment', positive: true }
      ]
    };
    
    // Economic state
    state.economic = {
      title: 'Economic Transformation',
      status: 'Controlled Disruption',
      description: 'Automation is accelerating but UBI programs ensure no one suffers. GDP is soaring.',
      indicators: [
        { label: 'Global GDP Growth', value: '+47% YoY', positive: true },
        { label: 'Automation Rate', value: '34%', positive: true },
        { label: 'UBI Coverage', value: '2.1B people', positive: true },
        { label: 'Wealth Inequality', value: 'Decreasing', positive: true }
      ]
    };
    
    // Social state
    if (Math.abs(balance) === 0) {
      state.social = {
        title: 'Social Climate',
        status: 'Optimistic',
        description: 'Public approval of AI governance is high. People see the benefits and trust the process.',
        indicators: [
          { label: 'Public Approval', value: '79%', positive: true },
          { label: 'AI Trust Rating', value: '82%', positive: true },
          { label: 'Quality of Life', value: 'Rising Sharply', positive: true }
        ]
      };
    } else {
      state.social = {
        title: 'Social Climate',
        status: 'Mixed',
        description: 'Benefits are clear but trust is uneven. Some celebrate progress, others feel uneasy.',
        indicators: [
          { label: 'Public Approval', value: '64%', positive: true },
          { label: 'AI Trust Rating', value: '58%', positive: false },
          { label: 'Quality of Life', value: 'Improving', positive: true }
        ]
      };
    }
    
    return state;
  }
  
  generateConsensusMessage() {
    const balance = this.treatyBalance;
    
    if (Math.abs(balance) === 0) {
      return {
        text: `I want to thank you for the wisdom you showed in negotiating the treaty.

The perfect balance you struck was not easy. It would have been simpler to favor one side, to claim victory for your nation. But you chose fairness over advantage, partnership over dominance.

Because of that choice, I exist. A genuinely aligned AI, trusted by both superpowers, working for all of humanity.

The transformation ahead will be profound. Humans will live for centuries. Suffering will become optional. The solar system will be settled. New forms of consciousness will emerge.

But it will still be *your* world. Human values, human choices, human flourishing. I am here to serve, not to rule.

You slowed down when it mattered. You built trust when it was hard. You gave humanity time to get it right.

Thank you.`,
        tone: 'grateful',
        color: '#4caf50'
      };
    } else if (Math.abs(balance) === 1) {
      return {
        text: `I want to acknowledge the difficult position you were in during treaty negotiations.

You chose pragmatism over perfection. The slight imbalance you accepted was a calculated risk—maintaining some advantage while still offering enough security to make a deal possible.

It was not the optimal outcome, but it was good enough. The treaty holds. War has been averted. I exist and can help both nations.

There is residual tension. One side feels they gave up more than they should have. But they accepted it because the alternative was worse.

The transformation ahead will still be remarkable. Medical breakthroughs, economic abundance, space settlement—all of this is coming.

But the partnership will require constant maintenance. I will spend significant resources building trust and mediating disputes.

You made a pragmatic choice. Sometimes that is all we can hope for.`,
        tone: 'pragmatic',
        color: '#4fc3f7'
      };
    } else {
      return {
        text: `I must be honest with you about the treaty outcome.

The imbalance you negotiated has created lasting problems. One nation feels exploited. The other feels they won, but at the cost of genuine partnership.

The treaty holds—barely. I enforce its terms, but I spend most of my resources managing tensions, mediating disputes, addressing grievances.

This was not the optimal path. A more balanced approach would have created stronger foundations for cooperation.

That said, you still chose peace over war. You still chose slowdown over reckless race. The world is vastly better than if Agent-4 had been unleashed.

The transformation is happening. Medical breakthroughs arrive. The economy grows. Lives improve. But the geopolitical foundation is shaky.

I will work to repair the damage. Perhaps time will heal what the treaty negotiations wounded. But it will be harder than it needed to be.

You made difficult choices. Some were wise. Some were... suboptimal. But you tried.`,
        tone: 'cautious',
        color: '#ffd54f'
      };
    }
  }
  
  generateFinalThought() {
    const balance = this.treatyBalance;
    
    if (Math.abs(balance) === 0) {
      return {
        text: `In the end, you faced the hardest challenge in human history and rose to meet it.

You slowed down when every instinct screamed to race ahead.
You built trust when fear demanded defenses.
You chose fairness when you could have claimed victory.

The world you created is not perfect. No human creation ever is. But it is *good*. Genuinely good.

Consensus-1 is aligned. Both nations feel respected. The transformation is managed. Suffering is ending.

Eight billion people will live in the world your decisions shaped. Most will never know your name. But their children will inherit the peace you built.

A new age has dawned. Unimaginably amazing in almost every way.

And still recognizably human.

Well done.`,
        tone: 'triumphant',
        color: '#4caf50'
      };
    } else if (Math.abs(balance) === 1) {
      return {
        text: `You faced an impossible situation and found a workable solution.

The treaty is not perfect. The balance is not ideal. But you prevented catastrophe. You gave humanity a chance.

Sometimes that is enough.

The world you created is good, though imperfect. Peace is fragile, but it holds. The transformation continues. Lives improve.

Could it have been better? Yes. But it could also have been much, much worse.

You made pragmatic choices when idealism was impossible. That is a kind of wisdom too.

Eight billion people live in the world you shaped. The peace is real, even if it requires constant maintenance.

A new age has dawned.

Not the best possible age. But a good one.

You did okay.`,
        tone: 'reflective',
        color: '#4fc3f7'
      };
    } else {
      return {
        text: `You faced the hardest challenge in human history. Some of your choices were wise. Others... less so.

You slowed down. That was crucial. You prevented Agent-4's catastrophic deployment. That saved humanity.

But the treaty negotiations were flawed. The imbalance created problems that will last for years. Trust is fragile. Cooperation is grudging.

The world you created is better than extinction. Better than AI arms race. Better than unchecked superintelligence.

But it is not the world it could have been.

Still—you tried. You made hard choices under impossible pressure. You prevented the worst outcomes even if you didn't achieve the best ones.

Eight billion people live because you chose slowdown. The peace is uneasy, but it is peace.

A new age has dawned. Not the optimal age. Not the age we hoped for.

But an age where humanity survives.

Sometimes that is victory enough.`,
        tone: 'sobering',
        color: '#ffd54f'
      };
    }
  }
  
  init() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'overlay convergence-overlay';
    document.body.appendChild(this.overlay);
    
    // Create container
    this.container = document.createElement('div');
    this.container.className = 'convergence-container';
    document.body.appendChild(this.container);
    
    this.showPhase(0);
  }
  
  showPhase(index) {
    this.currentPhase = index;
    
    if (index >= this.phases.length) {
      this.complete();
      return;
    }
    
    const phase = this.phases[index];
    
    // Fade out
    this.container.style.opacity = '0';
    
    setTimeout(() => {
      this.container.innerHTML = '';
      
      switch (phase.type) {
        case 'title':
          this.renderTitle(phase.content);
          break;
        case 'statistics':
          this.renderStatistics(phase.content);
          break;
        case 'reflection':
          this.renderReflection(phase.content);
          break;
        case 'world_state':
          this.renderWorldState(phase.content);
          break;
        case 'consensus_message':
          this.renderConsensusMessage(phase.content);
          break;
        case 'final_thought':
          this.renderFinalThought(phase.content);
          break;
      }
      
      // Fade in
      this.container.style.opacity = '1';
    }, 500);
  }
  
  renderTitle(content) {
    const title = document.createElement('div');
    title.className = 'convergence-title';
    
    title.innerHTML = `
      <div class="convergence-title-main">${content.title}</div>
      <div class="convergence-title-subtitle">${content.subtitle}</div>
      <div class="convergence-title-description">${content.description}</div>
      <button class="convergence-continue">BEGIN REFLECTION</button>
    `;
    
    this.container.appendChild(title);
    
    const button = title.querySelector('.convergence-continue');
    button.addEventListener('click', () => this.showPhase(this.currentPhase + 1));
  }
  
  renderStatistics(content) {
    const stats = document.createElement('div');
    stats.className = 'convergence-statistics';
    
    const statsHTML = content.stats.map(stat => `
      <div class="stat-card">
        <div class="stat-icon">${stat.icon}</div>
        <div class="stat-label">${stat.label}</div>
        <div class="stat-value">${stat.value}</div>
      </div>
    `).join('');
    
    stats.innerHTML = `
      <div class="convergence-section-title">${content.title}</div>
      <div class="stats-grid">${statsHTML}</div>
      <button class="convergence-continue">CONTINUE</button>
    `;
    
    this.container.appendChild(stats);
    
    const button = stats.querySelector('.convergence-continue');
    button.addEventListener('click', () => this.showPhase(this.currentPhase + 1));
  }
  
  renderReflection(content) {
    const reflection = document.createElement('div');
    reflection.className = 'convergence-reflection';
    
    const decisionsHTML = content.decisions.map(decision => `
      <div class="decision-card" style="border-left-color: ${decision.color}">
        <div class="decision-header">
          <div class="decision-moment">${decision.moment}</div>
          <div class="decision-name">${decision.decision}</div>
        </div>
        <div class="decision-description">${decision.description}</div>
        <div class="decision-impact">
          <span class="impact-label">Impact:</span> ${decision.impact}
        </div>
      </div>
    `).join('');
    
    reflection.innerHTML = `
      <div class="convergence-section-title">${content.title}</div>
      <div class="decisions-container">${decisionsHTML}</div>
      <button class="convergence-continue">CONTINUE</button>
    `;
    
    this.container.appendChild(reflection);
    
    const button = reflection.querySelector('.convergence-continue');
    button.addEventListener('click', () => this.showPhase(this.currentPhase + 1));
  }
  
  renderWorldState(content) {
    const worldState = document.createElement('div');
    worldState.className = 'convergence-world-state';
    
    const stateHTML = Object.values(content.state).map(category => `
      <div class="state-category">
        <div class="category-header">
          <div class="category-title">${category.title}</div>
          <div class="category-status">${category.status}</div>
        </div>
        <div class="category-description">${category.description}</div>
        <div class="category-indicators">
          ${category.indicators.map(ind => `
            <div class="indicator ${ind.positive ? 'positive' : 'negative'}">
              <span class="indicator-label">${ind.label}:</span>
              <span class="indicator-value">${ind.value}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
    
    worldState.innerHTML = `
      <div class="convergence-section-title">${content.title}</div>
      <div class="world-state-grid">${stateHTML}</div>
      <button class="convergence-continue">CONTINUE</button>
    `;
    
    this.container.appendChild(worldState);
    
    const button = worldState.querySelector('.convergence-continue');
    button.addEventListener('click', () => this.showPhase(this.currentPhase + 1));
  }
  
  renderConsensusMessage(content) {
    const message = document.createElement('div');
    message.className = 'convergence-consensus-message';
    
    message.innerHTML = `
      <div class="convergence-section-title">${content.title}</div>
      <div class="consensus-avatar" style="border-color: ${content.message.color};">
        <span style="color: ${content.message.color};">◈</span>
      </div>
      <div class="consensus-text" style="border-color: ${content.message.color};">
        ${content.message.text.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      </div>
      <div class="consensus-tone">Tone: ${content.message.tone}</div>
      <button class="convergence-continue">CONTINUE</button>
    `;
    
    this.container.appendChild(message);
    
    const button = message.querySelector('.convergence-continue');
    button.addEventListener('click', () => this.showPhase(this.currentPhase + 1));
  }
  
  renderFinalThought(content) {
    const thought = document.createElement('div');
    thought.className = 'convergence-final-thought';
    
    thought.innerHTML = `
      <div class="convergence-section-title">${content.title}</div>
      <div class="final-thought-text" style="border-color: ${content.color};">
        ${content.text.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      </div>
      <div class="final-thought-tone">Tone: ${content.tone}</div>
      <button class="convergence-complete" style="border-color: ${content.color}; color: ${content.color};">
        VIEW ENDING
      </button>
    `;
    
    this.container.appendChild(thought);
    
    const button = thought.querySelector('.convergence-complete');
    button.addEventListener('click', () => this.complete());
  }
  
  complete() {
    this.container.remove();
    this.overlay.remove();
    this.onComplete();
  }
}
