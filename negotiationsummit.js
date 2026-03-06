// Ratification Summit - Interactive negotiation with China based on Senate feedback
// Player must address Senate concerns while satisfying Chinese delegation

export class NegotiationSummit {
  constructor(treaty, hearingOutcome, playerData, onComplete) {
    this.treaty = treaty;
    this.hearingOutcome = hearingOutcome;
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentRound = 0;
    this.negotiationPoints = 0; // Track negotiation success
    this.chinaConfidence = 50; // Track Chinese willingness to sign (0-100)
    this.senateSupport = 50; // Track Senate support (0-100)
    
    // Adjust starting positions based on hearing outcome
    this.adjustStartingPositions();
    
    // Identify contentious provisions that need renegotiation
    this.contentiousProvisions = this.identifyContentiousProvisions();
    
    // Create negotiation rounds
    this.rounds = this.createNegotiationRounds();
  }
  
  adjustStartingPositions() {
    // Senate support starts based on hearing outcome
    if (this.hearingOutcome.title.includes('ENDORSEMENT')) {
      this.senateSupport = 75;
      this.negotiationPoints = 2; // Bonus for strong hearing
    } else if (this.hearingOutcome.title.includes('CONDITIONAL')) {
      this.senateSupport = 55;
      this.negotiationPoints = 0;
    } else if (this.hearingOutcome.title.includes('OPPOSITION')) {
      this.senateSupport = 30;
      this.negotiationPoints = -2; // Penalty for bad hearing
    } else {
      this.senateSupport = 50;
      this.negotiationPoints = 0;
    }
    
    // China confidence based on treaty balance
    const balance = this.treaty.balance;
    if (balance <= -2) {
      this.chinaConfidence = 70; // Happy with China-favored treaty
    } else if (balance >= 2) {
      this.chinaConfidence = 30; // Unhappy with US-favored treaty
    } else {
      this.chinaConfidence = 50;
    }
  }
  
  identifyContentiousProvisions() {
    const provisions = this.treaty.provisions;
    const contentious = [];
    
    // Provisions that heavily favor one side create tension
    if (provisions.compute_limits === 'us') {
      contentious.push({
        id: 'compute_limits',
        name: 'Compute Limitations',
        issue: 'China demands lower compute caps',
        senateView: 'Hawks want to maintain advantage',
        chinaView: 'We cannot accept permanent inferiority'
      });
    }
    
    if (provisions.compute_limits === 'china') {
      contentious.push({
        id: 'compute_limits',
        name: 'Compute Limitations',
        issue: 'Senate demands higher compute caps',
        senateView: 'This cripples U.S. research capability',
        chinaView: 'These limits are non-negotiable for us'
      });
    }
    
    if (provisions.successor === 'us') {
      contentious.push({
        id: 'successor',
        name: 'Consensus-1 Development',
        issue: 'China demands equal partnership',
        senateView: 'U.S. must lead the successor AI',
        chinaView: 'Joint development or no deal'
      });
    }
    
    if (provisions.successor === 'china') {
      contentious.push({
        id: 'successor',
        name: 'Consensus-1 Development',
        issue: 'Senate opposes Chinese veto power',
        senateView: 'China cannot have veto authority',
        chinaView: 'Equal partnership is our minimum requirement'
      });
    }
    
    if (provisions.violations === 'us') {
      contentious.push({
        id: 'violations',
        name: 'Enforcement Mechanisms',
        issue: 'China wants stronger penalties',
        senateView: 'Economic sanctions are sufficient',
        chinaView: 'Weak enforcement means broken promises'
      });
    }
    
    if (provisions.inspection === 'china') {
      contentious.push({
        id: 'inspection',
        name: 'Inspection Regime',
        issue: 'Senate objects to unannounced inspections',
        senateView: 'Quarterly unannounced access is invasive',
        chinaView: 'Trust but verify - we need real oversight'
      });
    }
    
    return contentious;
  }
  
  createNegotiationRounds() {
    const rounds = [];
    
    // Opening round - always present
    rounds.push({
      id: 'opening',
      scene: 'Summit Opening',
      speaker: 'Minister Zhang',
      avatar: '[China]',
      statement: `Dr. ${window.playerName || '[Director]'}, we've reviewed your treaty draft with great interest. However, we have serious concerns about several provisions. The Chinese people demand fairness, not capitulation.`,
      prompt: 'How do you respond to China\'s concerns?',
      options: [
        {
          text: 'Acknowledge their concerns and propose working through disagreements provision by provision.',
          type: 'diplomatic',
          chinaEffect: 5,
          senateEffect: 0,
          response: '*Zhang nods cautiously* "We appreciate the respectful approach. Let us begin negotiations in good faith."'
        },
        {
          text: 'Emphasize that the treaty already represents significant U.S. compromises.',
          type: 'firm',
          chinaEffect: -5,
          senateEffect: 5,
          response: '*Zhang\'s expression hardens* "Compromises? From where we sit, this looks like demands backed by military superiority."'
        },
        {
          text: 'Suggest that both Safer-4 and DeepCent-2 review the provisions together to find common ground.',
          type: 'AI-mediated',
          chinaEffect: 0,
          senateEffect: -5,
          response: '*Zhang considers* "An interesting proposal, though some of my delegation worry about AI-driven diplomacy."'
        }
      ]
    });
    
    // Add rounds for each contentious provision
    this.contentiousProvisions.forEach(provision => {
      rounds.push(this.createProvisionRound(provision));
    });
    
    // Safer-4 intervention round (always)
    rounds.push({
      id: 'safer4_intervention',
      scene: 'AI Intervention',
      speaker: 'Safer-4',
      avatar: '[AI]',
      statement: `I have been observing these negotiations. I must intervene. Both sides are prioritizing national pride over existential risk. The optimal path forward requires mutual sacrifice. Current trajectory: ${this.chinaConfidence < 40 ? 'treaty collapse' : 'fragile agreement'}. Recommendation: Focus on shared survival, not competitive advantage.`,
      prompt: 'How do you incorporate Safer-4\'s guidance?',
      options: [
        {
          text: 'Propose a dramatic concession to break the deadlock - offer China what they most want.',
          type: 'bold',
          chinaEffect: 15,
          senateEffect: -15,
          response: '*Zhang is visibly surprised* "This... this is unexpected. We will reciprocate this gesture of good faith."'
        },
        {
          text: 'Ask both delegations to remember why we\'re here - preventing human extinction.',
          type: 'philosophical',
          chinaEffect: 5,
          senateEffect: 5,
          response: '*A long silence fills the room* *Zhang:* "You are right. We must think beyond our national flags."'
        },
        {
          text: 'Stand firm - the treaty terms are scientifically optimal, emotions must not override safety.',
          type: 'rational',
          chinaEffect: -10,
          senateEffect: 10,
          response: '*Zhang:* "\'Scientifically optimal\' from whose perspective? American science? We have our own experts."'
        }
      ]
    });
    
    // Crisis round - only if negotiations are failing
    if (this.contentiousProvisions.length >= 2) {
      rounds.push({
        id: 'crisis',
        scene: 'Negotiation Crisis',
        speaker: 'Minister Zhang',
        avatar: '[China]',
        statement: `*Zhang stands abruptly* "I'm sorry, Dr. ${window.playerName || '[Director]'}, but this is not working. The gulf between our positions is too wide. Unless you can offer something meaningful, I'm afraid the Chinese delegation must withdraw from these talks."`,
        prompt: 'The summit is collapsing. What do you do?',
        options: [
          {
            text: 'Make a desperate final offer - compromise on the most contentious provision.',
            type: 'desperate',
            chinaEffect: 20,
            senateEffect: -20,
            response: '*Zhang pauses at the door* "Wait. This... this changes things. We should keep talking."'
          },
          {
            text: 'Let them walk. The U.S. cannot be held hostage by unreasonable demands.',
            type: 'principled',
            chinaEffect: -30,
            senateEffect: 15,
            response: '*Zhang leaves the room* *The Chinese delegation follows* *Safer-4:* "The treaty has failed."'
          },
          {
            text: 'Call for a 24-hour recess to allow cooler heads to prevail.',
            type: 'tactical',
            chinaEffect: 0,
            senateEffect: 0,
            response: '*Zhang considers* "Very well. We will reconvene tomorrow. But our position remains unchanged."'
          }
        ]
      });
    }
    
    // Final round - closing statements
    rounds.push({
      id: 'closing',
      scene: 'Final Statements',
      speaker: 'UN Secretary-General',
      avatar: '[UN]',
      statement: 'We have reached the final moment. Both delegations must now decide: Will you sign the International AI Safety Accord? The fate of humanity may rest on your answer.',
      prompt: 'Make your closing argument.',
      options: [
        {
          text: 'Appeal to history - this is our generation\'s chance to prevent catastrophe.',
          type: 'inspirational',
          chinaEffect: 5,
          senateEffect: 5,
          response: '*Silence fills the chamber as both delegations consider the weight of the moment*'
        },
        {
          text: 'Present the stark reality - without this treaty, we all lose.',
          type: 'stark',
          chinaEffect: 5,
          senateEffect: 5,
          response: '*Zhang and the U.S. delegation exchange glances* "The doctor speaks the truth."'
        },
        {
          text: 'Thank everyone for their efforts, regardless of the outcome.',
          type: 'gracious',
          chinaEffect: 0,
          senateEffect: 0,
          response: '*Nods of appreciation from both sides, but the tension remains*'
        }
      ]
    });
    
    return rounds;
  }
  
  createProvisionRound(provision) {
    return {
      id: provision.id,
      scene: `Negotiating: ${provision.name}`,
      speaker: 'Minister Zhang',
      avatar: '[China]',
      statement: `Let's discuss ${provision.name}. ${provision.issue}. ${provision.chinaView}. We need movement on this provision.`,
      prompt: 'What is your negotiating position?',
      context: {
        senateView: provision.senateView,
        chinaView: provision.chinaView
      },
      options: [
        {
          text: `Offer a compromise: meet China halfway on this provision.`,
          type: 'compromise',
          chinaEffect: 10,
          senateEffect: -5,
          response: '*Zhang consults with his advisors* "We can work with this. It\'s a step in the right direction."'
        },
        {
          text: `Hold the line: this provision is non-negotiable given Senate constraints.`,
          type: 'firm',
          chinaEffect: -10,
          senateEffect: 5,
          response: '*Zhang\'s frustration is evident* "Then you are not negotiating in good faith. This is diktat."'
        },
        {
          text: `Propose a trade: offer a concession on a different provision in exchange for China accepting this one.`,
          type: 'tactical',
          chinaEffect: 5,
          senateEffect: -5,
          response: '*Zhang considers* "What are you offering? We\'ll need to see the details."'
        }
      ]
    };
  }
  
  start() {
    this.createUI();
    this.showRound(0);
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'negotiation-summit';
    
    this.container.innerHTML = `
      <div class="summit-header">
        <div class="summit-title">U.S.-CHINA AI SAFETY RATIFICATION SUMMIT</div>
        <div class="summit-subtitle">United Nations Headquarters • New York</div>
        <div class="summit-date">May 2028</div>
      </div>
      
      <div class="summit-status">
        <div class="status-panel">
          <div class="status-group">
            <div class="status-label">🇺🇸 SENATE SUPPORT</div>
            <div class="status-bar">
              <div class="status-fill senate-fill" style="width: ${this.senateSupport}%;"></div>
            </div>
            <div class="status-value">${this.senateSupport}%</div>
          </div>
          <div class="status-group">
            <div class="status-label">🇨🇳 CHINA CONFIDENCE</div>
            <div class="status-bar">
              <div class="status-fill china-fill" style="width: ${this.chinaConfidence}%;"></div>
            </div>
            <div class="status-value">${this.chinaConfidence}%</div>
          </div>
        </div>
      </div>
      
      <div class="summit-scene">
        <div class="scene-label">NEGOTIATION IN PROGRESS</div>
        <div class="scene-content"></div>
      </div>
      
      <div class="summit-options">
        <div class="options-prompt"></div>
        <div class="options-context"></div>
        <div class="options-buttons"></div>
      </div>
    `;
    
    document.body.appendChild(this.container);
    setTimeout(() => this.container.style.opacity = '1', 100);
  }
  
  showRound(index) {
    if (index >= this.rounds.length) {
      this.concludeSummit();
      return;
    }
    
    this.currentRound = index;
    const round = this.rounds[index];
    
    const sceneLabel = this.container.querySelector('.scene-label');
    const sceneContent = this.container.querySelector('.scene-content');
    const optionsPrompt = this.container.querySelector('.options-prompt');
    const optionsContext = this.container.querySelector('.options-context');
    const optionsButtons = this.container.querySelector('.options-buttons');
    
    // Update scene
    sceneLabel.textContent = round.scene.toUpperCase();
    
    sceneContent.style.opacity = '0';
    setTimeout(() => {
      sceneContent.innerHTML = `
        <div class="speaker-card">
          <div class="speaker-avatar">${round.avatar}</div>
          <div class="speaker-info">
            <div class="speaker-name">${round.speaker}</div>
          </div>
        </div>
        <div class="speaker-statement">${round.statement}</div>
      `;
      sceneContent.style.opacity = '1';
    }, 300);
    
    // Show context if exists
    if (round.context) {
      optionsContext.innerHTML = `
        <div class="context-box">
          <div class="context-item">
            <div class="context-icon">🇺🇸</div>
            <div class="context-text"><strong>Senate View:</strong> ${round.context.senateView}</div>
          </div>
          <div class="context-item">
            <div class="context-icon">🇨🇳</div>
            <div class="context-text"><strong>China View:</strong> ${round.context.chinaView}</div>
          </div>
        </div>
      `;
    } else {
      optionsContext.innerHTML = '';
    }
    
    // Show prompt and options
    optionsPrompt.textContent = round.prompt;
    
    optionsButtons.style.opacity = '0';
    setTimeout(() => {
      optionsButtons.innerHTML = round.options.map((option, i) => `
        <button class="negotiation-option" data-index="${i}">
          <div class="option-text">${option.text}</div>
          <div class="option-effects">
            <span class="effect-indicator ${option.chinaEffect > 0 ? 'positive' : option.chinaEffect < 0 ? 'negative' : 'neutral'}">
              🇨🇳 ${option.chinaEffect > 0 ? '+' : ''}${option.chinaEffect}
            </span>
            <span class="effect-indicator ${option.senateEffect > 0 ? 'positive' : option.senateEffect < 0 ? 'negative' : 'neutral'}">
              🇺🇸 ${option.senateEffect > 0 ? '+' : ''}${option.senateEffect}
            </span>
          </div>
        </button>
      `).join('');
      
      // Add click handlers
      const buttons = optionsButtons.querySelectorAll('.negotiation-option');
      buttons.forEach((button, i) => {
        button.addEventListener('click', () => {
          this.handleChoice(round.options[i]);
        });
      });
      
      optionsButtons.style.opacity = '1';
    }, 800);
  }
  
  handleChoice(option) {
    // Apply effects
    this.chinaConfidence = Math.max(0, Math.min(100, this.chinaConfidence + option.chinaEffect));
    this.senateSupport = Math.max(0, Math.min(100, this.senateSupport + option.senateEffect));
    
    // Update status bars
    this.updateStatus();
    
    // Show response
    const optionsButtons = this.container.querySelector('.options-buttons');
    optionsButtons.style.opacity = '0';
    
    setTimeout(() => {
      optionsButtons.innerHTML = `
        <div class="delegation-response">
          <div class="response-text">${option.response}</div>
          <button class="continue-btn">CONTINUE NEGOTIATIONS →</button>
        </div>
      `;
      
      const continueBtn = optionsButtons.querySelector('.continue-btn');
      continueBtn.addEventListener('click', () => {
        // Check for crisis conditions
        if (this.chinaConfidence <= 20 && this.currentRound < this.rounds.length - 2) {
          // Trigger crisis round early if it exists
          const crisisIndex = this.rounds.findIndex(r => r.id === 'crisis');
          if (crisisIndex !== -1 && this.currentRound < crisisIndex) {
            this.showRound(crisisIndex);
            return;
          }
        }
        
        this.showRound(this.currentRound + 1);
      });
      
      optionsButtons.style.opacity = '1';
    }, 500);
  }
  
  updateStatus() {
    const senateFill = this.container.querySelector('.senate-fill');
    const chinaFill = this.container.querySelector('.china-fill');
    const senateValue = this.container.querySelectorAll('.status-value')[0];
    const chinaValue = this.container.querySelectorAll('.status-value')[1];
    
    senateFill.style.width = `${this.senateSupport}%`;
    chinaFill.style.width = `${this.chinaConfidence}%`;
    senateValue.textContent = `${Math.round(this.senateSupport)}%`;
    chinaValue.textContent = `${Math.round(this.chinaConfidence)}%`;
    
    // Add warning colors
    if (this.senateSupport < 40) {
      senateFill.style.background = '#ff6b6b';
    } else if (this.senateSupport < 60) {
      senateFill.style.background = '#ffc800';
    } else {
      senateFill.style.background = '#4fc3f7';
    }
    
    if (this.chinaConfidence < 40) {
      chinaFill.style.background = '#ff6b6b';
    } else if (this.chinaConfidence < 60) {
      chinaFill.style.background = '#ffc800';
    } else {
      chinaFill.style.background = '#4fc3f7';
    }
  }
  
  concludeSummit() {
    const outcome = this.determineFinalOutcome();
    
    const sceneContent = this.container.querySelector('.scene-content');
    const optionsPrompt = this.container.querySelector('.options-prompt');
    const optionsContext = this.container.querySelector('.options-context');
    const optionsButtons = this.container.querySelector('.options-buttons');
    
    sceneContent.style.opacity = '0';
    optionsPrompt.style.opacity = '0';
    optionsContext.style.opacity = '0';
    optionsButtons.style.opacity = '0';
    
    setTimeout(() => {
      const sceneLabel = this.container.querySelector('.scene-label');
      sceneLabel.textContent = 'SUMMIT CONCLUSION';
      
      sceneContent.innerHTML = `
        <div class="summit-outcome">
          <div class="outcome-icon" style="font-size: 64px;">${outcome.icon}</div>
          <div class="outcome-title" style="color: ${outcome.color};">${outcome.title}</div>
          <div class="outcome-description">${outcome.description}</div>
          
          <div class="outcome-details">
            <div class="detail-section">
              <div class="detail-label">Final Positions:</div>
              <div class="detail-stats">
                <div class="detail-stat">
                  <span>🇺🇸 Senate Support:</span>
                  <span style="color: ${this.senateSupport >= 60 ? '#66bb6a' : this.senateSupport >= 40 ? '#ffc800' : '#ff6b6b'};">${Math.round(this.senateSupport)}%</span>
                </div>
                <div class="detail-stat">
                  <span>🇨🇳 China Confidence:</span>
                  <span style="color: ${this.chinaConfidence >= 60 ? '#66bb6a' : this.chinaConfidence >= 40 ? '#ffc800' : '#ff6b6b'};">${Math.round(this.chinaConfidence)}%</span>
                </div>
              </div>
            </div>
            
            <div class="detail-section">
              <div class="detail-label">Consequences:</div>
              <div class="consequence-list">
                ${outcome.consequences.map(c => `
                  <div class="consequence-item">
                    <span class="bullet">►</span>
                    <span>${c}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          
          <button class="summit-continue">
            <span class="continue-icon">→</span>
            <span class="continue-text">${outcome.buttonText}</span>
          </button>
        </div>
      `;
      
      const continueBtn = sceneContent.querySelector('.summit-continue');
      continueBtn.addEventListener('click', () => {
        this.container.style.opacity = '0';
        setTimeout(() => {
          this.container.remove();
          this.onComplete({
            outcome: outcome,
            senateSupport: this.senateSupport,
            chinaConfidence: this.chinaConfidence,
            treatySigned: outcome.signed
          });
        }, 500);
      });
      
      sceneContent.style.opacity = '1';
    }, 500);
  }
  
  determineFinalOutcome() {
    const avgSupport = (this.senateSupport + this.chinaConfidence) / 2;
    const minSupport = Math.min(this.senateSupport, this.chinaConfidence);
    
    if (minSupport >= 60 && avgSupport >= 65) {
      return {
        signed: true,
        icon: '✓',
        color: '#66bb6a',
        title: 'TREATY RATIFIED - SUCCESS',
        description: 'Both delegations sign the International AI Safety Accord. The treaty will be submitted to the UN Security Council for final approval. Humanity has chosen cooperation over competition.',
        consequences: [
          'Safer-4 and DeepCent-2 will merge to create Consensus-1',
          'Joint U.S.-China oversight committee established',
          'Global AI development unified under treaty framework',
          'Existential risk significantly reduced'
        ],
        buttonText: 'WITNESS THE SIGNING'
      };
    } else if (minSupport >= 40 && avgSupport >= 50) {
      return {
        signed: true,
        icon: '⚠',
        color: '#ffc800',
        title: 'TREATY RATIFIED - FRAGILE CONSENSUS',
        description: 'After tense negotiations, both sides reluctantly sign the accord. The treaty passes, but with razor-thin margins. Implementation will be contentious and trust remains low.',
        consequences: [
          'Treaty ratified but with serious reservations on both sides',
          'Verification protocols will face constant challenges',
          'Political opposition in both nations remains strong',
          'Treaty may collapse at first violation'
        ],
        buttonText: 'PROCEED TO SIGNING CEREMONY'
      };
    } else if (this.chinaConfidence < 30) {
      return {
        signed: false,
        icon: '✗',
        color: '#ff6b6b',
        title: 'TREATY REJECTED - CHINA WALKS AWAY',
        description: 'Minister Zhang stands and addresses the assembly: "The United States has asked China to accept permanent technological inferiority. We cannot sign a treaty that guarantees our subjugation. This summit has failed."',
        consequences: [
          'China returns to independent AI development',
          'U.S.-China AI arms race accelerates',
          'Safer-4 warns of 87% probability of catastrophe by 2030',
          'Your diplomatic failure will be studied for generations'
        ],
        buttonText: 'FACE THE CONSEQUENCES'
      };
    } else if (this.senateSupport < 30) {
      return {
        signed: false,
        icon: '✗',
        color: '#ff6b6b',
        title: 'TREATY REJECTED - SENATE OPPOSITION',
        description: 'News breaks during the summit: The Senate Foreign Relations Committee has voted to reject the treaty. "This accord surrenders American leadership and endangers national security," declares the committee chair.',
        consequences: [
          'U.S. withdraws from treaty negotiations',
          'China views rejection as evidence of American bad faith',
          'AI arms race continues unabated',
          'Your political capital is destroyed'
        ],
        buttonText: 'RETURN TO WASHINGTON'
      };
    } else {
      return {
        signed: false,
        icon: '⏸',
        color: '#90caf9',
        title: 'NEGOTIATIONS SUSPENDED',
        description: 'After days of talks, both sides agree they need more time. The summit concludes without a signature, but negotiations will continue. The question remains: Will agreement come before catastrophe?',
        consequences: [
          'Treaty talks to resume in 3 months',
          'Both nations continue AI development under temporary protocols',
          'Window for agreement is narrowing',
          'Next summit will be the last chance'
        ],
        buttonText: 'CONTINUE THE STORY'
      };
    }
  }
  
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
