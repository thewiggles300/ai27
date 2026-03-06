// Congressional Hearing on Treaty Provisions
// Senators react to your specific treaty choices

export class TreatyHearing {
  constructor(treaty, playerData, onComplete) {
    this.treaty = treaty;
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.currentQuestionIndex = 0;
    this.hearingResponses = [];
    
    // Analyze treaty balance and provisions
    this.analyzeProvisions();
    
    // Senator personalities
    this.senators = this.createSenators();
    
    // Generate questions based on treaty provisions
    this.questions = this.generateQuestions();
  }
  
  createSenators() {
    return {
      rodriguez: {
        name: 'Chairwoman Rodriguez (D-CA)',
        icon: '⚖️',
        stance: 'balanced'
      },
      hawkins: {
        name: 'Sen. Hawkins (R-TX)',
        icon: '🦅',
        stance: 'hawkish'
      },
      chen: {
        name: 'Sen. Chen (D-NY)',
        icon: '🧠',
        stance: 'cautious'
      },
      morrison: {
        name: 'Sen. Morrison (R-AZ)',
        icon: '🛡️',
        stance: 'nationalist'
      },
      davis: {
        name: 'Sen. Davis (D-MA)',
        icon: '🕊️',
        stance: 'dovish'
      }
    };
  }
  
  analyzeProvisions() {
    const provisions = this.treaty.provisions;
    
    this.analysis = {
      usCount: Object.values(provisions).filter(p => p === 'us').length,
      chinaCount: Object.values(provisions).filter(p => p === 'china').length,
      compromiseCount: Object.values(provisions).filter(p => p === 'compromise').length,
      balance: this.treaty.balance,
      totalProvisions: Object.keys(provisions).length
    };
    
    // Identify controversial provisions
    this.controversialChoices = [];
    
    if (provisions.compute_limits === 'china') {
      this.controversialChoices.push({
        provision: 'compute_limits',
        name: 'Compute Limitations',
        issue: 'accepting lower compute caps that limit U.S. research capability'
      });
    }
    
    if (provisions.deployment === 'china') {
      this.controversialChoices.push({
        provision: 'deployment',
        name: 'AI Deployment Rights',
        issue: 'restricting U.S. civilian AI deployment to match Chinese controls'
      });
    }
    
    if (provisions.inspection === 'china') {
      this.controversialChoices.push({
        provision: 'inspection',
        name: 'Inspection Regime',
        issue: 'allowing unannounced quarterly inspections of U.S. facilities'
      });
    }
    
    if (provisions.successor === 'china') {
      this.controversialChoices.push({
        provision: 'successor',
        name: 'Successor AI Design',
        issue: 'giving China veto power over Consensus-1 development'
      });
    }
    
    if (provisions.violations === 'us') {
      this.controversialChoices.push({
        provision: 'violations',
        name: 'Violation Penalties',
        issue: 'weak enforcement mechanisms that may not deter treaty violations'
      });
    }
    
    if (provisions.timeline === 'us') {
      this.controversialChoices.push({
        provision: 'timeline',
        name: 'Implementation Timeline',
        issue: 'extended timelines that delay safety measures'
      });
    }
  }
  
  generateQuestions() {
    const questions = [];
    
    // Opening question - always from Rodriguez
    questions.push({
      senator: this.senators.rodriguez,
      question: `Dr. ${window.playerName || '[Director]'}, you've presented us with a treaty draft that would fundamentally reshape global AI governance. Let's review your recommendations. Can you explain your overall approach to balancing U.S. security interests with international cooperation?`,
      responses: [
        {
          text: "I prioritized pragmatic compromises that both nations could accept.",
          tone: 'pragmatic',
          senatorReaction: "A diplomatic answer. Let's examine the specifics."
        },
        {
          text: "National security came first. The U.S. must maintain technological superiority.",
          tone: 'nationalist',
          senatorReaction: "*Some senators nod approvingly, others frown*"
        },
        {
          text: "I focused on existential risk reduction, even when that meant difficult concessions.",
          tone: 'safety-focused',
          senatorReaction: "An idealistic position. We'll see if the provisions match that rhetoric."
        }
      ]
    });
    
    // Generate questions based on controversial choices
    if (this.analysis.balance <= -2) {
      // Treaty heavily favors China
      questions.push({
        senator: this.senators.hawkins,
        interruption: "*Hawkins leans forward, visibly agitated*",
        question: `Doctor, you've recommended a treaty that gives away the farm! ${this.analysis.chinaCount} provisions favor China, while only ${this.analysis.usCount} protect American interests. Are you working for Beijing or Washington?`,
        responses: [
          {
            text: "China needed assurances to even come to the table. This prevents an arms race.",
            tone: 'conciliatory',
            senatorReaction: "*Hawkins shakes his head in disgust*"
          },
          {
            text: "The alternative to this treaty is mutual destruction. These concessions buy survival.",
            tone: 'stark',
            senatorReaction: "*Several senators shift uncomfortably*"
          },
          {
            text: "I may have overcorrected. The balance could be reconsidered in negotiations.",
            tone: 'uncertain',
            senatorReaction: "*Morrison: 'You MAY have overcorrected? This is unacceptable.'*"
          }
        ]
      });
    } else if (this.analysis.balance >= 2) {
      // Treaty heavily favors U.S.
      questions.push({
        senator: this.senators.chen,
        question: `I'm concerned that you've drafted a treaty that's essentially a U.S. wish list. ${this.analysis.usCount} provisions favor our position. Don't you think China will simply walk away from the table? What makes you believe they'd accept terms this one-sided?`,
        responses: [
          {
            text: "We're negotiating from strength. China needs this treaty more than we do.",
            tone: 'confident',
            senatorReaction: "*Chen: 'That's a dangerous assumption.'*"
          },
          {
            text: "Safer-4 indicated these terms are within acceptable parameters for both sides.",
            tone: 'AI-trusting',
            senatorReaction: "*Davis: 'You're deferring critical judgment to the AI?'*"
          },
          {
            text: "The provisions protect vital U.S. interests while leaving room for negotiation.",
            tone: 'strategic',
            senatorReaction: "*Chen nods slowly* 'I hope you're right.'"
          }
        ]
      });
    }
    
    // Question about specific controversial provision
    if (this.controversialChoices.length > 0) {
      const controversial = this.controversialChoices[0];
      
      questions.push({
        senator: this.senators.morrison,
        question: `Let's talk about ${controversial.name}. You're recommending ${controversial.issue}. How do you justify giving China this advantage?`,
        responses: [
          {
            text: "This provision was necessary to secure Chinese buy-in on other critical items.",
            tone: 'transactional',
            senatorReaction: "*Morrison: 'What did we get in return?'*"
          },
          {
            text: "It's not an advantage—it's a safety measure that protects both nations equally.",
            tone: 'reframing',
            senatorReaction: "*Morrison looks skeptical* 'That's not how Beijing will see it.'"
          },
          {
            text: "You're right. In hindsight, this provision should be reconsidered.",
            tone: 'conceding',
            senatorReaction: "*Morrison: 'At least you can admit a mistake.'*"
          }
        ]
      });
    }
    
    // Question about compromise provisions
    if (this.analysis.compromiseCount >= 3) {
      questions.push({
        senator: this.senators.davis,
        demeanorShift: "*Davis speaks in measured tones*",
        question: `I notice you favored compromise solutions on ${this.analysis.compromiseCount} provisions. While I appreciate diplomatic balance, doesn't this approach risk creating ambiguity? How will we know if China is complying when the terms are deliberately vague?`,
        responses: [
          {
            text: "Compromise provisions build trust. Rigid rules would doom the treaty from the start.",
            tone: 'diplomatic',
            senatorReaction: "*Davis: 'Trust is earned, not assumed.'*"
          },
          {
            text: "The treaty includes verification mechanisms. Ambiguity is manageable with oversight.",
            tone: 'technical',
            senatorReaction: "*Davis: 'I'll need to see those mechanisms in detail.'*"
          },
          {
            text: "You raise a valid concern. The language needs tightening before ratification.",
            tone: 'receptive',
            senatorReaction: "*Davis: 'I appreciate your willingness to revise.'*"
          }
        ]
      });
    }
    
    // Question about enforcement
    const violationChoice = this.treaty.provisions.violations;
    if (violationChoice === 'us' || violationChoice === 'compromise') {
      questions.push({
        senator: this.senators.hawkins,
        question: `Let's talk about enforcement. You've recommended ${violationChoice === 'us' ? 'economic sanctions' : 'graduated enforcement'}. What happens when China violates the treaty—and they WILL violate it—and we're stuck imposing meaningless penalties?`,
        responses: [
          {
            text: "Strong penalties would make the treaty impossible to ratify. This is the art of the possible.",
            tone: 'realistic',
            senatorReaction: "*Hawkins: 'The art of the possible is also the art of the worthless.'*"
          },
          {
            text: "Verification protocols will catch violations early. Prevention matters more than punishment.",
            tone: 'preventive',
            senatorReaction: "*Hawkins: 'Prevention doesn't work if they're not afraid of consequences.'*"
          },
          {
            text: "If enforcement proves inadequate, the treaty includes withdrawal provisions.",
            tone: 'pragmatic',
            senatorReaction: "*Hawkins: 'So your plan is to sign a treaty we'll likely abandon? Brilliant.'*"
          }
        ]
      });
    }
    
    // Final question from Rodriguez
    questions.push({
      senator: this.senators.rodriguez,
      question: `Final question, Dr. ${window.playerName || '[Director]'}. If the Senate ratifies this treaty and it fails—if China cheats, if Consensus-1 goes rogue, if this gamble costs American lives—can you live with that outcome? Should we trust your judgment?`,
      responses: [
        {
          text: "No treaty is perfect, but doing nothing guarantees catastrophe. This is our best path forward.",
          tone: 'resolute',
          senatorReaction: "*Rodriguez nods slowly* 'I hope you're right.'"
        },
        {
          text: "I followed Safer-4's guidance. The AI has better predictive models than any human.",
          tone: 'AI-deferential',
          senatorReaction: "*Rodriguez: 'That answer concerns me, Doctor. Humans must lead.'*"
        },
        {
          text: "I accept full responsibility for this recommendation. The treaty represents my best judgment.",
          tone: 'accountable',
          senatorReaction: "*Rodriguez: 'Your candor is noted. We'll deliberate carefully.'*"
        }
      ]
    });
    
    return questions;
  }
  
  start() {
    this.createUI();
    this.showQuestion(0);
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'treaty-hearing';
    
    this.container.innerHTML = `
      <div class="hearing-header">
        <div class="hearing-title">SENATE FOREIGN RELATIONS COMMITTEE</div>
        <div class="hearing-subtitle">Review of U.S.-China AI Safety Treaty Draft</div>
        <div class="hearing-date">April 15, 2028 • Closed Session</div>
      </div>
      
      <div class="hearing-context">
        <div class="context-box">
          <div class="context-title">TREATY SUMMARY</div>
          <div class="context-stats">
            <div class="stat-row">
              <span class="stat-label">U.S. Favored:</span>
              <span class="stat-value us-color">${this.analysis.usCount} provisions</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Compromises:</span>
              <span class="stat-value neutral-color">${this.analysis.compromiseCount} provisions</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">China Favored:</span>
              <span class="stat-value china-color">${this.analysis.chinaCount} provisions</span>
            </div>
            <div class="stat-row balance-row">
              <span class="stat-label">Overall Balance:</span>
              <span class="stat-value">${this.getBalanceLabel()}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="hearing-stage">
        <div class="stage-description">
          You sit before the Senate Foreign Relations Committee in a secure conference room. 
          The senators have read your treaty draft. Their questions will be pointed.
        </div>
      </div>
      
      <div class="hearing-content">
        <div class="question-panel"></div>
        <div class="response-panel"></div>
      </div>
      
      <div class="hearing-progress">
        <div class="progress-label">Question 1 of ${this.questions.length}</div>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
      </div>
    `;
    
    document.body.appendChild(this.container);
    setTimeout(() => this.container.style.opacity = '1', 100);
  }
  
  getBalanceLabel() {
    const balance = this.analysis.balance;
    if (balance <= -3) return '<span class="china-color">Heavily Favors China</span>';
    if (balance === -2) return '<span class="china-color">Moderately Favors China</span>';
    if (balance === -1) return '<span class="neutral-color">Slightly Favors China</span>';
    if (balance === 0) return '<span class="balanced-color">Perfectly Balanced</span>';
    if (balance === 1) return '<span class="neutral-color">Slightly Favors U.S.</span>';
    if (balance === 2) return '<span class="us-color">Moderately Favors U.S.</span>';
    return '<span class="us-color">Heavily Favors U.S.</span>';
  }
  
  showQuestion(index) {
    if (index >= this.questions.length) {
      this.concludeHearing();
      return;
    }
    
    this.currentQuestionIndex = index;
    const question = this.questions[index];
    
    const questionPanel = this.container.querySelector('.question-panel');
    const responsePanel = this.container.querySelector('.response-panel');
    
    // Fade out
    questionPanel.style.opacity = '0';
    responsePanel.style.opacity = '0';
    
    setTimeout(() => {
      // Build context (interruption or demeanor shift)
      let contextHTML = '';
      if (question.interruption) {
        contextHTML = `<div class="senator-interruption">${question.interruption}</div>`;
      } else if (question.demeanorShift) {
        contextHTML = `<div class="senator-demeanor">${question.demeanorShift}</div>`;
      }
      
      // Show question
      questionPanel.innerHTML = `
        ${contextHTML}
        <div class="questioner">
          <div class="questioner-icon">${question.senator.icon}</div>
          <div class="questioner-info">
            <div class="questioner-name">${question.senator.name}</div>
          </div>
        </div>
        <div class="question-text">${question.question}</div>
      `;
      
      // Show responses
      responsePanel.innerHTML = `
        <div class="response-label">YOUR TESTIMONY:</div>
        <div class="response-options">
          ${question.responses.map((response, i) => `
            <button class="response-option" data-index="${i}">
              <div class="response-text">${response.text}</div>
              <div class="response-tone">${this.getToneIcon(response.tone)} ${this.formatTone(response.tone)}</div>
            </button>
          `).join('')}
        </div>
      `;
      
      // Add click handlers
      const buttons = responsePanel.querySelectorAll('.response-option');
      buttons.forEach((button, i) => {
        button.addEventListener('click', () => {
          this.handleResponse(question.responses[i]);
        });
      });
      
      // Fade in
      questionPanel.style.opacity = '1';
      setTimeout(() => responsePanel.style.opacity = '1', 300);
    }, 300);
    
    this.updateProgress();
  }
  
  getToneIcon(tone) {
    const icons = {
      pragmatic: '🎯',
      nationalist: '🇺🇸',
      'safety-focused': '🛡️',
      conciliatory: '🤝',
      stark: '⚠️',
      uncertain: '🤔',
      confident: '💪',
      'AI-trusting': '🤖',
      strategic: '♟️',
      transactional: '🔄',
      reframing: '🔀',
      conceding: '🙇',
      diplomatic: '🕊️',
      technical: '⚙️',
      receptive: '👂',
      realistic: '📊',
      preventive: '🛡️',
      resolute: '⚡',
      'AI-deferential': '🤖',
      accountable: '✓'
    };
    return icons[tone] || '💬';
  }
  
  formatTone(tone) {
    return tone.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }
  
  handleResponse(response) {
    this.hearingResponses.push(response.tone);
    
    const responsePanel = this.container.querySelector('.response-panel');
    
    // Show senator reaction
    responsePanel.innerHTML = `
      <div class="senator-reaction">
        <div class="reaction-label">COMMITTEE REACTION:</div>
        <div class="reaction-text">${response.senatorReaction}</div>
        <div class="reaction-continue">
          <div class="continue-indicator">▶ Continuing...</div>
        </div>
      </div>
    `;
    
    // Move to next question
    setTimeout(() => {
      this.showQuestion(this.currentQuestionIndex + 1);
    }, 2500);
  }
  
  updateProgress() {
    const progressFill = this.container.querySelector('.progress-fill');
    const progressLabel = this.container.querySelector('.progress-label');
    
    const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    progressLabel.textContent = `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
  }
  
  concludeHearing() {
    const questionPanel = this.container.querySelector('.question-panel');
    const responsePanel = this.container.querySelector('.response-panel');
    
    // Analyze testimony tone
    const toneProfile = this.analyzeTones();
    const outcome = this.determineOutcome(toneProfile);
    
    questionPanel.style.opacity = '0';
    responsePanel.style.opacity = '0';
    
    setTimeout(() => {
      questionPanel.innerHTML = '';
      responsePanel.innerHTML = `
        <div class="hearing-conclusion">
          <div class="conclusion-icon">🏛️</div>
          <div class="conclusion-title" style="color: ${outcome.color};">${outcome.title}</div>
          <div class="conclusion-description">${outcome.description}</div>
          
          <div class="conclusion-implications">
            <div class="implication-title">Committee Assessment:</div>
            <div class="implication-list">
              ${outcome.implications.map(imp => `
                <div class="implication-item">
                  <span class="bullet">►</span>
                  <span>${imp}</span>
                </div>
              `).join('')}
            </div>
          </div>
          
          <div class="conclusion-next-steps">
            <div class="next-steps-title">Next Steps:</div>
            <div class="next-steps-text">${outcome.nextSteps}</div>
          </div>
          
          <button class="hearing-continue">
            <span class="continue-icon">→</span>
            <span class="continue-text">PROCEED TO RATIFICATION</span>
          </button>
        </div>
      `;
      
      const continueBtn = responsePanel.querySelector('.hearing-continue');
      continueBtn.addEventListener('click', () => {
        this.container.style.opacity = '0';
        setTimeout(() => {
          this.container.remove();
          this.onComplete({
            treaty: this.treaty,
            hearingOutcome: outcome,
            responses: this.hearingResponses
          });
        }, 500);
      });
      
      responsePanel.style.opacity = '1';
    }, 500);
  }
  
  analyzeTones() {
    const tones = this.hearingResponses;
    const counts = {};
    
    tones.forEach(tone => {
      counts[tone] = (counts[tone] || 0) + 1;
    });
    
    return counts;
  }
  
  determineOutcome(toneProfile) {
    const balance = this.analysis.balance;
    const tones = this.hearingResponses;
    
    // Count defensive vs confident tones
    const defensiveTones = ['conceding', 'uncertain', 'conciliatory', 'AI-deferential'].filter(t => tones.includes(t)).length;
    const confidentTones = ['resolute', 'accountable', 'confident', 'strategic'].filter(t => tones.includes(t)).length;
    
    // Determine outcome based on treaty balance + testimony
    if (Math.abs(balance) <= 1 && confidentTones >= defensiveTones) {
      return {
        title: 'COMMITTEE ENDORSEMENT',
        color: '#66bb6a',
        description: 'The committee finds your treaty draft reasonable and your testimony compelling. While concerns remain, they believe the treaty deserves serious consideration.',
        implications: [
          'Committee will recommend the treaty move to full Senate vote',
          'Bipartisan support secured for continued negotiations',
          'Your credibility with Congress remains strong'
        ],
        nextSteps: 'The treaty will proceed to the U.S.-China Ratification Summit where final terms will be negotiated.'
      };
    } else if (Math.abs(balance) === 2 && defensiveTones < 3) {
      return {
        title: 'CONDITIONAL APPROVAL',
        color: '#ffc800',
        description: 'The committee has reservations about the treaty balance but appreciates your thoughtful responses. They will support it with modifications.',
        implications: [
          'Treaty requires amendments before Senate consideration',
          'Committee will monitor ratification negotiations closely',
          'Some senators remain deeply skeptical'
        ],
        nextSteps: 'You must address committee concerns during the Ratification Summit negotiations.'
      };
    } else if (Math.abs(balance) >= 3 || defensiveTones >= 3) {
      return {
        title: 'COMMITTEE OPPOSITION',
        color: '#ff6b6b',
        description: 'The committee finds serious flaws in your treaty draft. Your testimony failed to allay their concerns. Several senators will actively oppose ratification.',
        implications: [
          'Ratification faces strong opposition in the Senate',
          'Amendments will be demanded during negotiations',
          'Your future recommendations will face heightened scrutiny'
        ],
        nextSteps: 'The Ratification Summit will be contentious. China may exploit internal U.S. divisions.'
      };
    } else {
      return {
        title: 'MIXED RECEPTION',
        color: '#90caf9',
        description: 'The committee is divided on your treaty draft. Some senators support it, others have serious concerns. The outcome remains uncertain.',
        implications: [
          'Senate vote will be close and unpredictable',
          'Ratification depends heavily on summit negotiations',
          'Public opinion may sway undecided senators'
        ],
        nextSteps: 'Everything depends on how the Ratification Summit unfolds.'
      };
    }
  }
  
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
