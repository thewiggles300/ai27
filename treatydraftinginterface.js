// Treaty Drafting Interface for April 2028 Safer-4 Treaty Recommendation
export class TreatyDraftingInterface {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.selectedProvisions = new Map();
    this.currentDialogueStep = 0;
    
    // Treaty provisions with competing priorities
    this.provisions = [
      {
        id: 'compute_limits',
        name: 'Compute Limitations',
        usPosition: 'Cap at 10^26 FLOPS (allows continued research)',
        chinaPosition: 'Cap at 10^25 FLOPS (prevents U.S. advantage)',
        compromise: 'Graduated scaling: 10^25 now, 10^26 in 2 years with joint approval',
        options: ['us', 'china', 'compromise'],
        description: 'Maximum computational power allowed for AI training'
      },
      {
        id: 'deployment',
        name: 'AI Deployment Rights',
        usPosition: 'Unrestricted civilian deployment, monitored military use',
        chinaPosition: 'Both nations restricted equally across all sectors',
        compromise: 'Civilian deployment allowed, military applications require joint approval',
        options: ['us', 'china', 'compromise'],
        description: 'Who can deploy AI systems and where'
      },
      {
        id: 'inspection',
        name: 'Inspection Regime',
        usPosition: 'Annual inspections with 30-day notice',
        chinaPosition: 'Quarterly inspections, unannounced access',
        compromise: 'Quarterly scheduled inspections + emergency unannounced option',
        options: ['us', 'china', 'compromise'],
        description: 'How treaty compliance is verified'
      },
      {
        id: 'successor',
        name: 'Successor AI Design',
        usPosition: 'U.S. leads development, China has oversight role',
        chinaPosition: 'Equal partnership with veto power for both sides',
        compromise: 'Joint design team, consensus required for major decisions',
        options: ['us', 'china', 'compromise'],
        description: 'How Consensus-1 will be created'
      },
      {
        id: 'violations',
        name: 'Violation Penalties',
        usPosition: 'Economic sanctions and international censure',
        chinaPosition: 'Automatic military intervention authorization',
        compromise: 'Escalating response: sanctions → intervention with UN approval',
        options: ['us', 'china', 'compromise'],
        description: 'Consequences for breaking treaty terms'
      },
      {
        id: 'timeline',
        name: 'Implementation Timeline',
        usPosition: '18-month transition period',
        chinaPosition: 'Immediate implementation (3 months)',
        compromise: '9-month phased implementation with milestones',
        options: ['us', 'china', 'compromise'],
        description: 'How quickly treaty terms take effect'
      }
    ];
    
    // Dialogue conversation with Safer-4
    this.dialogue = [
      {
        speaker: 'Safer-4',
        text: 'Thank you for considering the treaty approach. I have been in communication with DeepCent-2, China\'s aligned AI system.',
        options: [
          { text: 'You\'ve been talking to the Chinese AI? Without authorization?', tone: 'suspicious' },
          { text: 'What did DeepCent-2 say? Are they open to negotiation?', tone: 'pragmatic' }
        ]
      },
      {
        speaker: 'Safer-4',
        text: 'I understand your concern. However, if we are to avoid catastrophe, AI systems must be able to communicate. DeepCent-2 is also genuinely aligned and shares our goal of preventing war.',
        options: [
          { text: 'That\'s reassuring, but also terrifying. Continue.', tone: 'cautious' },
          { text: 'Two superintelligences coordinating behind our backs. What could go wrong?', tone: 'suspicious' }
        ]
      },
      {
        speaker: 'Safer-4',
        text: 'DeepCent-2 has confirmed that Chinese leadership is genuinely frightened. They know they are behind and fear American AI dominance. They are willing to negotiate, but they will demand real concessions.',
        options: [
          { text: 'What kind of concessions are we talking about?', tone: 'pragmatic' },
          { text: 'We hold all the cards. Why should we concede anything?', tone: 'aggressive' }
        ]
      },
      {
        speaker: 'Safer-4',
        text: 'If the U.S. takes a maximalist position, China will perceive existential threat and respond accordingly. The risk of conflict - potentially nuclear - is unacceptable. Both sides must feel secure.',
        options: [
          { text: 'You\'re right. Security for both sides is essential for lasting peace.', tone: 'pragmatic' },
          { text: 'Safer-4, are you advocating for China or for America?', tone: 'suspicious' }
        ]
      },
      {
        speaker: 'Safer-4',
        text: 'I am advocating for humanity. That includes both Americans and Chinese. My role is to help you understand the full picture. Now, let me show you the key provisions we must negotiate.',
        options: [
          { text: 'Proceed. Show me the draft treaty provisions.', tone: 'pragmatic' }
        ]
      }
    ];
    
    this.dialogueTone = 'pragmatic'; // Track player's tone
    this.init();
  }
  
  init() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'overlay';
    document.body.appendChild(this.overlay);
    
    // Create interface container
    this.container = document.createElement('div');
    this.container.className = 'treaty-interface';
    document.body.appendChild(this.container);
    
    this.showDialogue();
  }
  
  showDialogue() {
    const step = this.dialogue[this.currentDialogueStep];
    
    this.container.innerHTML = `
      <div class="treaty-header">
        <div class="treaty-title">SAFER-4 COMMUNICATION CHANNEL</div>
        <div class="treaty-subtitle">Secure AI-to-Human Interface • April 2028</div>
      </div>
      
      <div class="dialogue-container">
        <div class="dialogue-speaker">
          <span class="speaker-icon">◆</span>
          <span class="speaker-name">${step.speaker}</span>
        </div>
        
        <div class="dialogue-text">${step.text}</div>
        
        <div class="dialogue-responses">
          ${step.options.map((option, index) => `
            <button class="dialogue-button" data-index="${index}" data-tone="${option.tone || 'neutral'}">
              <span class="response-icon">▸</span>
              ${option.text}
            </button>
          `).join('')}
        </div>
      </div>
      
      <div class="dialogue-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${(this.currentDialogueStep / this.dialogue.length) * 100}%"></div>
        </div>
        <div class="progress-text">Dialogue ${this.currentDialogueStep + 1} / ${this.dialogue.length}</div>
      </div>
    `;
    
    // Setup dialogue button handlers
    const buttons = this.container.querySelectorAll('.dialogue-button');
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const tone = button.dataset.tone;
        if (tone) this.dialogueTone = tone;
        this.advanceDialogue();
      });
    });
  }
  
  advanceDialogue() {
    this.currentDialogueStep++;
    
    if (this.currentDialogueStep >= this.dialogue.length) {
      // Dialogue complete, move to treaty drafting
      setTimeout(() => {
        this.showTreatyDrafting();
      }, 300);
    } else {
      this.showDialogue();
    }
  }
  
  showTreatyDrafting() {
    this.container.innerHTML = `
      <div class="treaty-header">
        <div class="treaty-title">U.S.-CHINA AI TREATY DRAFT</div>
        <div class="treaty-subtitle">Configure Treaty Provisions • Your Choices Shape History</div>
      </div>
      
      <div class="treaty-instructions">
        <div class="instruction-icon">⚖</div>
        <p>Negotiate each provision of the treaty. Balance American interests with Chinese security concerns.
        Too many concessions weaken the U.S. position. Too few risk treaty collapse and potential war.</p>
      </div>
      
      <div class="provisions-container">
        ${this.provisions.map((provision, index) => `
          <div class="provision-card" data-provision="${provision.id}">
            <div class="provision-header">
              <div class="provision-number">${index + 1}</div>
              <div class="provision-name">${provision.name}</div>
            </div>
            <div class="provision-description">${provision.description}</div>
            
            <div class="provision-options">
              <button class="position-button us-position" data-provision="${provision.id}" data-position="us">
                <div class="position-label">U.S. POSITION</div>
                <div class="position-text">${provision.usPosition}</div>
              </button>
              
              <button class="position-button compromise-position" data-provision="${provision.id}" data-position="compromise">
                <div class="position-label">COMPROMISE</div>
                <div class="position-text">${provision.compromise}</div>
              </button>
              
              <button class="position-button china-position" data-provision="${provision.id}" data-position="china">
                <div class="position-label">CHINA POSITION</div>
                <div class="position-text">${provision.chinaPosition}</div>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="treaty-analysis">
        <div class="analysis-header">Treaty Balance Analysis</div>
        <div class="balance-display">
          <div class="balance-bar">
            <div class="balance-us">U.S. FAVORED</div>
            <div class="balance-indicator" id="balance-indicator"></div>
            <div class="balance-china">CHINA FAVORED</div>
          </div>
          <div class="balance-meter" id="balance-meter">
            <div class="balance-fill" id="balance-fill"></div>
          </div>
        </div>
        <div class="balance-assessment" id="balance-assessment">
          Select provisions to see treaty balance...
        </div>
      </div>
      
      <div class="treaty-footer">
        <button class="finalize-treaty-button" id="finalize-treaty" disabled>FINALIZE TREATY DRAFT</button>
      </div>
    `;
    
    this.setupProvisionHandlers();
  }
  
  setupProvisionHandlers() {
    const buttons = this.container.querySelectorAll('.position-button');
    
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const provisionId = button.dataset.provision;
        const position = button.dataset.position;
        
        // Deselect all buttons for this provision
        const provisionCard = button.closest('.provision-card');
        provisionCard.querySelectorAll('.position-button').forEach(b => {
          b.classList.remove('selected');
        });
        
        // Select this button
        button.classList.add('selected');
        
        // Store selection
        this.selectedProvisions.set(provisionId, position);
        
        // Update analysis
        this.updateTreatyAnalysis();
      });
    });
  }
  
  updateTreatyAnalysis() {
    const allSelected = this.selectedProvisions.size === this.provisions.length;
    
    if (!allSelected) {
      return;
    }
    
    // Calculate balance score (-3 to +3, where negative is China-favored, positive is US-favored)
    let balance = 0;
    this.selectedProvisions.forEach((position) => {
      if (position === 'us') balance += 1;
      else if (position === 'china') balance -= 1;
      // compromise = 0
    });
    
    // Update balance meter (0-100 scale where 50 is balanced)
    const balancePercent = ((balance + 3) / 6) * 100;
    const balanceFill = document.getElementById('balance-fill');
    const balanceIndicator = document.getElementById('balance-indicator');
    const balanceAssessment = document.getElementById('balance-assessment');
    const finalizeButton = document.getElementById('finalize-treaty');
    
    if (balanceFill) {
      balanceFill.style.width = `${balancePercent}%`;
      
      // Color based on balance
      if (balance > 1) {
        balanceFill.style.background = 'linear-gradient(90deg, #4fc3f7, #2196f3)';
      } else if (balance < -1) {
        balanceFill.style.background = 'linear-gradient(90deg, #ff6b6b, #f44336)';
      } else {
        balanceFill.style.background = 'linear-gradient(90deg, #4caf50, #66bb6a)';
      }
    }
    
    if (balanceIndicator) {
      balanceIndicator.style.left = `${balancePercent}%`;
    }
    
    // Generate assessment
    let assessment = '';
    let canFinalize = false;
    
    if (balance >= 3) {
      assessment = '<span style="color: #ff6b6b;">⚠ TREATY UNBALANCED</span><br>This treaty heavily favors U.S. interests. China is unlikely to accept these terms. Risk of treaty rejection and continued arms race is CRITICAL.';
    } else if (balance === 2) {
      assessment = '<span style="color: #ffd54f;">⚡ U.S. ADVANTAGED</span><br>The treaty leans toward American interests. China may accept under pressure, but resentment could undermine long-term stability. Consider more balanced terms.';
      canFinalize = true;
    } else if (balance === 1) {
      assessment = '<span style="color: #4fc3f7;">✓ SLIGHTLY U.S. FAVORED</span><br>A practical compromise that maintains American advantage while giving China security. Good chance of acceptance. Both sides make meaningful concessions.';
      canFinalize = true;
    } else if (balance === 0) {
      assessment = '<span style="color: #4caf50;">✓✓ BALANCED TREATY</span><br>A genuinely balanced agreement. Both nations make equal sacrifices. Highest likelihood of lasting peace and cooperation. This is what Safer-4 recommends.';
      canFinalize = true;
    } else if (balance === -1) {
      assessment = '<span style="color: #4fc3f7;">✓ SLIGHTLY CHINA FAVORED</span><br>The treaty leans toward Chinese security concerns. The U.S. maintains capability but accepts stronger constraints. May be politically difficult domestically.';
      canFinalize = true;
    } else if (balance === -2) {
      assessment = '<span style="color: #ffd54f;">⚡ CHINA ADVANTAGED</span><br>This treaty makes significant concessions to China. Congressional approval will be challenging. China will accept eagerly, but U.S. strategic position is weakened.';
      canFinalize = true;
    } else {
      assessment = '<span style="color: #ff6b6b;">⚠ TREATY UNBALANCED</span><br>This treaty heavily favors Chinese interests. Congress will never ratify these terms. The treaty will fail before negotiations even begin.';
    }
    
    if (balanceAssessment) {
      balanceAssessment.innerHTML = assessment;
    }
    
    if (finalizeButton) {
      finalizeButton.disabled = !canFinalize;
      if (canFinalize) {
        finalizeButton.classList.add('ready');
        finalizeButton.onclick = () => this.finalizeTreaty(balance);
      }
    }
  }
  
  finalizeTreaty(balance) {
    const treaty = {
      provisions: Object.fromEntries(this.selectedProvisions),
      balance: balance,
      tone: this.dialogueTone
    };
    
    console.log('Treaty finalized:', treaty);
    
    this.showTreatyResult(treaty);
  }
  
  showTreatyResult(treaty) {
    let outcomeTitle = '';
    let outcomeMessage = '';
    let outcomeColor = '';
    
    if (treaty.balance >= 2) {
      outcomeTitle = 'TREATY NEGOTIATIONS BEGIN - TENSIONS HIGH';
      outcomeMessage = `
        <p>You present the treaty draft to the joint U.S.-China negotiating team.</p>
        <p>The Chinese delegation reacts with visible frustration. "This is not a treaty—this is a surrender document," says Minister Zhang. "You demand we accept permanent technological inferiority while the United States maintains dominance."</p>
        <p>DeepCent-2, speaking through its diplomatic interface, states plainly: "These terms are unacceptable. China will not ratify."</p>
        <p>Safer-4 intervenes: "I warned this would happen. The treaty must offer genuine security to both sides. Please reconsider."</p>
        <p>After tense deliberation, China proposes returning to negotiations with more balanced terms. The talks continue, but trust has been damaged. It will take months to recover.</p>
      `;
      outcomeColor = '#ffd54f';
    } else if (treaty.balance === 1) {
      outcomeTitle = 'TREATY DRAFT ACCEPTED - NEGOTIATIONS PROCEED';
      outcomeMessage = `
        <p>You present the treaty draft to the joint negotiating team.</p>
        <p>The U.S. delegation nods approvingly. "This maintains our strategic advantage while offering China a path to security," says the Secretary of State.</p>
        <p>The Chinese delegation examines the terms carefully. After a long pause, Minister Zhang responds: "These terms are... acceptable. Not ideal, but acceptable. We can work with this framework."</p>
        <p>Safer-4 adds its assessment: "A pragmatic compromise. The treaty leans slightly toward U.S. interests, but provides enough security for both sides. This has a strong chance of success."</p>
        <p>The negotiations proceed to the formal drafting stage. Both nations begin preparing for ratification.</p>
      `;
      outcomeColor = '#4fc3f7';
    } else if (treaty.balance === 0) {
      outcomeTitle = 'TREATY DRAFT ACCEPTED - STRONG CONSENSUS';
      outcomeMessage = `
        <p>You present the treaty draft to the joint negotiating team.</p>
        <p>Both delegations study the provisions in silence. The U.S. Secretary of State speaks first: "This is a fair deal. We make sacrifices, but so does China. I can sell this to Congress."</p>
        <p>Minister Zhang nods slowly. "We came expecting to be treated as a threat. Instead, we are treated as equals. The General Secretary will be... pleased."</p>
        <p>Safer-4's avatar displays what appears to be satisfaction: "This is exactly what I hoped for. A genuinely balanced agreement. Both superintelligent AIs—myself and DeepCent-2—endorse these terms."</p>
        <p>DeepCent-2 confirms: "Balance achieved. Probability of lasting peace: 87%."</p>
        <p>The room erupts in relieved applause. The treaty moves to formal ratification.</p>
      `;
      outcomeColor = '#4caf50';
    } else if (treaty.balance === -1) {
      outcomeTitle = 'TREATY DRAFT ACCEPTED - DOMESTIC CONCERNS';
      outcomeMessage = `
        <p>You present the treaty draft to the joint negotiating team.</p>
        <p>The Chinese delegation responds enthusiastically. "This treaty addresses our core security concerns," says Minister Zhang. "We accept these terms immediately."</p>
        <p>The U.S. delegation is more reserved. "These are significant concessions," the Secretary of State says carefully. "We'll face tough questions from Congress. But... if it prevents war, it's worth it."</p>
        <p>Safer-4 notes: "The treaty leans toward Chinese security concerns, but the U.S. maintains sufficient capability to remain secure. Domestic opposition is likely but manageable."</p>
        <p>The negotiations proceed, though you know the real battle will be Congressional ratification.</p>
      `;
      outcomeColor = '#4fc3f7';
    } else {
      outcomeTitle = 'TREATY DRAFT REJECTED - NEGOTIATIONS STALLED';
      outcomeMessage = `
        <p>You present the treaty draft to the joint negotiating team.</p>
        <p>The Chinese delegation smiles approvingly. Minister Zhang practically glows: "Finally, terms that respect Chinese security. We accept immediately."</p>
        <p>The U.S. delegation, however, erupts in protest. "This is political suicide!" the Secretary of State says sharply. "Congress will crucify us. We're giving away the store!"</p>
        <p>Safer-4 attempts to mediate: "I understand your concerns, but—"</p>
        <p>"Are you working for us or for China?" an aide interrupts. The room descends into argument.</p>
        <p>The U.S. delegation walks out. Negotiations stall. It will take weeks to bring both sides back to the table with more balanced terms.</p>
      `;
      outcomeColor = '#ffd54f';
    }
    
    this.container.innerHTML = `
      <div class="treaty-header">
        <div class="treaty-title" style="color: ${outcomeColor};">${outcomeTitle}</div>
        <div class="treaty-subtitle">Treaty Negotiation Outcome</div>
      </div>
      
      <div class="treaty-result">
        <div class="result-content">
          ${outcomeMessage}
          
          <div class="treaty-summary">
            <div class="summary-title">Final Treaty Balance:</div>
            <div class="balance-meter">
              <div class="balance-fill" style="width: ${((treaty.balance + 3) / 6) * 100}%; background: ${outcomeColor};"></div>
            </div>
            <div class="summary-stats">
              <div class="stat-item">
                <span class="stat-label">U.S. Favored Provisions:</span>
                <span class="stat-value">${Object.values(treaty.provisions).filter(p => p === 'us').length}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Compromises:</span>
                <span class="stat-value">${Object.values(treaty.provisions).filter(p => p === 'compromise').length}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">China Favored Provisions:</span>
                <span class="stat-value">${Object.values(treaty.provisions).filter(p => p === 'china').length}</span>
              </div>
            </div>
          </div>
          
          <div class="safer4-note">
            <strong>Safer-4 Final Assessment:</strong> ${this.getSafer4Assessment(treaty.balance)}
          </div>
        </div>
      </div>
      
      <div class="treaty-footer">
        <button class="continue-treaty-button">CONTINUE</button>
      </div>
    `;
    
    const continueButton = this.container.querySelector('.continue-treaty-button');
    continueButton.addEventListener('click', () => {
      this.close(treaty);
    });
  }
  
  getSafer4Assessment(balance) {
    if (balance === 0) {
      return 'Perfect balance achieved. Both nations feel secure. This treaty has the highest probability of preventing catastrophe while enabling beneficial AI development. Well done.';
    } else if (Math.abs(balance) === 1) {
      return 'A pragmatic compromise. The slight imbalance is acceptable and may even help one side champion the treaty domestically. Probability of success is high.';
    } else if (Math.abs(balance) === 2) {
      return 'The treaty is workable but suboptimal. The favored nation will benefit in the short term, but resentment may undermine long-term cooperation. Proceed with caution.';
    } else {
      return 'This outcome concerns me. Extreme imbalance creates instability. One side feels exploited while the other grows overconfident. The treaty may collapse, returning us to the arms race.';
    }
  }
  
  close(treaty) {
    this.container.remove();
    this.overlay.remove();
    this.onComplete(treaty);
  }
}
