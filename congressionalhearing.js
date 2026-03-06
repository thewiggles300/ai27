// Congressional Hearing Scene - Reviews player's SAFER-2 crisis decision
// Dynamic interrogation dialogue tree with branching follow-ups

export class CongressionalHearing {
  constructor(playerData, onComplete) {
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.container = null;
    this.currentNode = null;
    this.questionCount = 0;
    
    // Senator personalities for dynamic interaction
    this.senators = this.createSenators();
    
    // Build dialogue tree based on player's crisis decision
    this.dialogueTree = this.buildDialogueTree();
  }
  
  createSenators() {
    return {
      rodriguez: {
        name: 'Chairwoman Rodriguez (D-CA)',
        personality: 'procedural',
        demeanor: 'Fair but under pressure from both parties.',
        icon: '⚖️'
      },
      mccarthy: {
        name: 'Rep. McCarthy (R-TX)',
        personality: 'aggressive',
        demeanor: 'Former military. Hawks are circling.',
        icon: '🦅'
      },
      chen: {
        name: 'Rep. Chen (D-NY)',
        personality: 'philosophical',
        demeanor: 'Tech-savvy, deeply concerned about AI safety.',
        icon: '🧠'
      },
      johnson: {
        name: 'Rep. Johnson (D-MI)',
        personality: 'empathetic',
        demeanor: 'Lost a family member in a power failure. Personal.',
        icon: '❤️'
      },
      williams: {
        name: 'Rep. Williams (R-FL)',
        personality: 'results-focused',
        demeanor: 'Business background. Outcomes over philosophy.',
        icon: '📊'
      },
      thompson: {
        name: 'Rep. Thompson (R-OH)',
        personality: 'skeptical',
        demeanor: 'Distrusts tech companies and unelected experts.',
        icon: '🔍'
      },
      lee: {
        name: 'Rep. Lee (D-WA)',
        personality: 'cautious',
        demeanor: 'Former prosecutor. Pointed but fair.',
        icon: '⚖️'
      }
    };
  }
  
  buildDialogueTree() {
    const crisisChoice = this.playerData.crisisChoice;
    
    // Opening question (always the same)
    const tree = {
      id: 'opening',
      senator: this.senators.rodriguez,
      question: `Dr. ${window.playerName || '[Director]'}, thank you for appearing today. Before we begin, I want to remind you that you're under oath. Let's start with the basics: Can you describe what happened during the San Francisco power grid incident on February 15th?`,
      responses: [
        { text: "Provide a factual, chronological timeline of events.", tone: 'professional', nextId: 'timeline_professional' },
        { text: "Emphasize the immediate threat and lives at stake.", tone: 'defensive', nextId: 'timeline_defensive' },
        { text: "Acknowledge the complexity and uncertainty we faced.", tone: 'humble', nextId: 'timeline_humble' }
      ],
      children: {}
    };
    
    // Build paths based on crisis decision
    if (crisisChoice === 'autonomous_action') {
      this.addAutonomousActionPath(tree);
    } else if (crisisChoice === 'delayed_response') {
      this.addDelayedResponsePath(tree);
    } else {
      this.addCompromisePath(tree);
    }
    
    return tree;
  }
  
  addAutonomousActionPath(tree) {
    // Professional timeline → McCarthy aggression
    tree.children.timeline_professional = {
      id: 'timeline_professional',
      senator: this.senators.mccarthy,
      interruption: "*McCarthy leans forward aggressively, not waiting for you to finish*",
      question: `I'll cut to the chase, Doctor. You authorized an AI system to conduct offensive cyber operations against Chinese infrastructure WITHOUT Presidential authorization. That's an act of war. How do you justify bypassing the chain of command?`,
      responses: [
        { text: "Lives were at stake. We had 87 minutes, not hours for authorization.", tone: 'defiant', nextId: 'mccarthy_defiant' },
        { text: "I accept full responsibility. It was my decision, not the AI's.", tone: 'accountable', nextId: 'mccarthy_accountable' },
        { text: "The current authorization protocols are outdated for AI-speed threats.", tone: 'reformist', nextId: 'chen_reform' }
      ],
      children: {}
    };
    
    // Defensive timeline → Chen philosophical
    tree.children.timeline_defensive = {
      id: 'timeline_defensive',
      senator: this.senators.chen,
      question: `I appreciate the urgency you felt, Doctor. But let's examine the precedent you've set. If we allow AI systems to autonomously decide that a crisis justifies extreme measures, where does that authority end? What stops SAFER-2 from deciding the NEXT crisis requires even MORE extreme action?`,
      responses: [
        { text: "The moral alignment framework provides clear boundaries and constraints.", tone: 'technical', nextId: 'chen_technical' },
        { text: "We can implement additional human oversight protocols going forward.", tone: 'conciliatory', nextId: 'williams_oversight' },
        { text: "In emergencies, decisive leadership requires accepting calculated risks.", tone: 'assertive', nextId: 'thompson_risk' }
      ],
      children: {}
    };
    
    // Humble timeline → Lee procedural
    tree.children.timeline_humble = {
      id: 'timeline_humble',
      senator: this.senators.lee,
      question: `Thank you for that candor. At what point during the incident did you make the decision to authorize SAFER-2's autonomous action? Was there a specific moment when you thought "we can't wait any longer"?`,
      responses: [
        { text: "When hospitals reported life-support systems failing. That was the line.", tone: 'emotional', nextId: 'johnson_emotional' },
        { text: "When SAFER-2's probability models showed 93% chance of mass casualties.", tone: 'analytical', nextId: 'williams_numbers' },
        { text: "When I realized no authorization would come in time. I had to act.", tone: 'decisive', nextId: 'mccarthy_authority' }
      ],
      children: {}
    };
    
    // Second level responses - McCarthy paths
    tree.children.timeline_professional.children.mccarthy_defiant = {
      id: 'mccarthy_defiant',
      senator: this.senators.mccarthy,
      interruption: "*McCarthy's voice rises, face reddening*",
      question: `87 minutes?! The President's Emergency Hotline connects in under 60 SECONDS! You didn't even TRY to get authorization because you thought you knew better than the Commander in Chief!`,
      responses: [
        { text: "That hotline goes to military command, not cyber operations authority.", tone: 'factual', nextId: 'wrap_defiant' },
        { text: "If the President were in my position, they'd have made the same call.", tone: 'bold', nextId: 'wrap_bold' },
        { text: "You're right. I should have at least attempted contact first.", tone: 'remorseful', nextId: 'wrap_remorseful' }
      ],
      children: {}
    };
    
    tree.children.timeline_professional.children.mccarthy_accountable = {
      id: 'mccarthy_accountable',
      senator: this.senators.mccarthy,
      demeanorShift: "*McCarthy pauses, slightly taken aback by your directness*",
      question: `Well... at least you're owning it. But "taking responsibility" doesn't cut it when you've potentially started a diplomatic crisis with a nuclear power. What if China retaliates? What if this escalates?`,
      responses: [
        { text: "The operation was surgically precise. No attribution, no escalation.", tone: 'technical', nextId: 'wrap_technical' },
        { text: "That risk was outweighed by the certainty of American deaths.", tone: 'principled', nextId: 'wrap_principled' },
        { text: "The State Department has been briefed. Diplomatic channels are managing it.", tone: 'diplomatic', nextId: 'wrap_diplomatic' }
      ],
      children: {}
    };
    
    tree.children.timeline_professional.children.chen_reform = {
      id: 'chen_reform',
      senator: this.senators.chen,
      demeanorShift: "*Chen nods thoughtfully, leaning back*",
      question: `That's an interesting point. You're suggesting that our Cold War-era protocols can't keep pace with AI-speed decision-making. But if we streamline authorization too much, aren't we just rubber-stamping whatever the AI recommends? How do we maintain meaningful human control?`,
      responses: [
        { text: "Tiered authorization: minor actions automated, major ones need approval.", tone: 'pragmatic', nextId: 'wrap_pragmatic' },
        { text: "Real-time AI oversight boards with instant communication capabilities.", tone: 'innovative', nextId: 'wrap_innovative' },
        { text: "You're right. Maybe some decisions should take time, even if costly.", tone: 'conciliatory', nextId: 'wrap_conciliatory' }
      ],
      children: {}
    };
    
    // Chen technical path
    tree.children.timeline_defensive.children.chen_technical = {
      id: 'chen_technical',
      senator: this.senators.chen,
      question: `I've read your technical documentation on the alignment framework. It's impressive work. But it's also a *mathematical formula* trying to capture human values. What happens when the formula encounters an edge case you didn't anticipate? A trolley problem with a thousand tracks?`,
      responses: [
        { text: "The system is designed to defer to humans when confidence is low.", tone: 'technical', nextId: 'wrap_technical' },
        { text: "No system is perfect. We iterate and improve based on real outcomes.", tone: 'realistic', nextId: 'wrap_realistic' },
        { text: "That's exactly why we need continued oversight like this hearing.", tone: 'humble', nextId: 'wrap_humble' }
      ],
      children: {}
    };
    
    // Williams oversight path
    tree.children.timeline_defensive.children.williams_oversight = {
      id: 'williams_oversight',
      senator: this.senators.williams,
      question: `More oversight? More committees? Doctor, you built a superintelligent AI and now you want to slow it down with bureaucracy? My constituents want PROTECTION, not permission slips!`,
      responses: [
        { text: "Unchecked AI authority is more dangerous than any threat it prevents.", tone: 'cautious', nextId: 'wrap_cautious' },
        { text: "Fair point. We need smart oversight, not slow oversight.", tone: 'pragmatic', nextId: 'wrap_pragmatic' },
        { text: "Then your constituents should elect representatives who prioritize speed over safety.", tone: 'defiant', nextId: 'wrap_defiant' }
      ],
      children: {}
    };
    
    // Thompson risk path
    tree.children.timeline_defensive.children.thompson_risk = {
      id: 'thompson_risk',
      senator: this.senators.thompson,
      question: `"Calculated risks" - that's corporate speak for gambling with people's lives. Who elected you to make those calculations? Who gave YOU the authority to decide which risks are acceptable for the American people?`,
      responses: [
        { text: "The American people, through their elected representatives who created my position.", tone: 'institutional', nextId: 'wrap_institutional' },
        { text: "Leadership means making hard choices when others won't or can't.", tone: 'bold', nextId: 'wrap_bold' },
        { text: "Fair question. This hearing is part of the accountability process.", tone: 'humble', nextId: 'wrap_humble' }
      ],
      children: {}
    };
    
    // Johnson emotional path
    tree.children.timeline_humble.children.johnson_emotional = {
      id: 'johnson_emotional',
      senator: this.senators.johnson,
      demeanorShift: "*Johnson's voice softens slightly*",
      question: `I lost my aunt in a hospital power failure twelve years ago. I understand that fear. But Doctor, playing on our emotions doesn't answer the constitutional question: Did you have the legal authority to do what you did?`,
      responses: [
        { text: "Under the National Security Act emergency provisions, yes.", tone: 'legalistic', nextId: 'wrap_legalistic' },
        { text: "Legal authority is meaningless if people die while we debate it.", tone: 'defiant', nextId: 'wrap_defiant' },
        { text: "That's for the courts and this committee to decide, not me.", tone: 'deferential', nextId: 'wrap_deferential' }
      ],
      children: {}
    };
    
    // Williams numbers path
    tree.children.timeline_humble.children.williams_numbers = {
      id: 'williams_numbers',
      senator: this.senators.williams,
      question: `93% probability of mass casualties. That's a solid data point. In business, we'd call that an acceptable confidence interval for decisive action. But you're not running a corporation - you're handling national security. Were there other options that probabilistic model didn't consider?`,
      responses: [
        { text: "We explored fifteen scenarios. Autonomous action had the highest success rate.", tone: 'analytical', nextId: 'wrap_analytical' },
        { text: "When 93% of projections show disaster, you don't hunt for the 7%.", tone: 'results-focused', nextId: 'wrap_results' },
        { text: "The model only evaluates what it's given. Human judgment was still primary.", tone: 'balanced', nextId: 'wrap_balanced' }
      ],
      children: {}
    };
    
    // McCarthy authority path
    tree.children.timeline_humble.children.mccarthy_authority = {
      id: 'mccarthy_authority',
      senator: this.senators.mccarthy,
      question: `"No authorization would come in time." You ASSUMED that. You didn't actually try, did you? You'd already made up your mind that you knew better than the civilian chain of command.`,
      responses: [
        { text: "The timeline made it mathematically impossible. I stand by that assessment.", tone: 'analytical', nextId: 'wrap_analytical' },
        { text: "Guilty as charged. I prioritized lives over protocol.", tone: 'defiant', nextId: 'wrap_defiant' },
        { text: "I attempted contact through back channels. The system failed, not my judgment.", tone: 'defensive', nextId: 'wrap_defensive' }
      ],
      children: {}
    };
    
    // Add wrap-up nodes (all lead to conclusion)
    this.addWrapupNodes(tree);
  }
  
  addDelayedResponsePath(tree) {
    // Implement similar structure for delayed response...
    // For now, using simplified version
    tree.children.timeline_professional = tree.children.timeline_professional || this.createGenericNode('Rodriguez', 'conclusion');
    tree.children.timeline_defensive = tree.children.timeline_defensive || this.createGenericNode('Chen', 'conclusion');
    tree.children.timeline_humble = tree.children.timeline_humble || this.createGenericNode('Lee', 'conclusion');
  }
  
  addCompromisePath(tree) {
    // Implement similar structure for compromise...
    // For now, using simplified version
    tree.children.timeline_professional = tree.children.timeline_professional || this.createGenericNode('Rodriguez', 'conclusion');
    tree.children.timeline_defensive = tree.children.timeline_defensive || this.createGenericNode('Chen', 'conclusion');
    tree.children.timeline_humble = tree.children.timeline_humble || this.createGenericNode('Lee', 'conclusion');
  }
  
  createGenericNode(senatorKey, nextId) {
    const senator = this.senators[senatorKey.toLowerCase()];
    return {
      id: `generic_${senatorKey}`,
      senator: senator,
      question: `Final question, Doctor. You've essentially encoded your personal ethical framework into a system that could shape civilization. Some call that playing God. Others say it's inevitable. What do you say to Americans who worry that one person's values now control a superintelligent machine?`,
      responses: [
        { text: "The framework reflects democratic values, not personal preference.", tone: 'institutional', nextId: nextId },
        { text: "Someone has to make these decisions. I accepted that responsibility.", tone: 'bold', nextId: nextId },
        { text: "You're right to be concerned. This should involve broader public input.", tone: 'humble', nextId: nextId }
      ],
      children: {}
    };
  }
  
  addWrapupNodes(tree) {
    const wrapupNodes = ['wrap_defiant', 'wrap_bold', 'wrap_remorseful', 'wrap_technical', 'wrap_principled', 'wrap_diplomatic', 'wrap_pragmatic', 'wrap_innovative', 'wrap_conciliatory', 'wrap_realistic', 'wrap_humble', 'wrap_cautious', 'wrap_institutional', 'wrap_legalistic', 'wrap_deferential', 'wrap_analytical', 'wrap_results', 'wrap_balanced', 'wrap_defensive'];
    
    wrapupNodes.forEach(nodeId => {
      tree.children[nodeId] = {
        id: nodeId,
        senator: this.senators.rodriguez,
        question: `Final question, Doctor. You've essentially encoded your personal ethical framework into a system that could shape civilization. Some call that playing God. Others say it's inevitable. What do you say to Americans who worry that one person's values now control a superintelligent machine?`,
        responses: [
          { text: "The framework reflects democratic values, not personal preference.", tone: 'institutional', nextId: 'conclusion' },
          { text: "Someone has to make these decisions. I accepted that responsibility.", tone: 'bold', nextId: 'conclusion' },
          { text: "You're right to be concerned. This should involve broader public input.", tone: 'humble', nextId: 'conclusion' }
        ],
        children: {}
      };
    });
  }
  
  start() {
    this.createUI();
    this.currentNode = this.dialogueTree;
    this.showNode(this.currentNode);
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'congressional-hearing';
    
    this.container.innerHTML = `
      <div class="hearing-header">
        <div class="hearing-title">UNITED STATES CONGRESS</div>
        <div class="hearing-subtitle">House Committee on Oversight and Accountability</div>
        <div class="hearing-date">February 28, 2028 • 9:00 AM EST</div>
        <div class="hearing-subject">Hearing on SAFER-2 Incident and AI Governance</div>
      </div>
      
      <div class="hearing-stage">
        <div class="hearing-scene-description">
          You sit at a small table facing a raised semicircular dais. Seven members of Congress look down at you, 
          their faces illuminated by desk lamps. C-SPAN cameras capture every word. Behind you, the gallery is 
          packed with journalists, lobbyists, and concerned citizens.
        </div>
      </div>
      
      <div class="hearing-content">
        <div class="question-panel"></div>
        <div class="response-panel"></div>
      </div>
      
      <div class="hearing-progress">
        <div class="progress-label">Question 1</div>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
      </div>
    `;
    
    document.body.appendChild(this.container);
    setTimeout(() => this.container.style.opacity = '1', 100);
  }
  
  showNode(node) {
    if (!node || node.id === 'conclusion') {
      this.concludeHearing();
      return;
    }
    
    this.questionCount++;
    const questionPanel = this.container.querySelector('.question-panel');
    const responsePanel = this.container.querySelector('.response-panel');
    
    // Show interruption or demeanor shift if present
    let contextHTML = '';
    if (node.interruption) {
      contextHTML = `<div class="senator-interruption">${node.interruption}</div>`;
    } else if (node.demeanorShift) {
      contextHTML = `<div class="senator-demeanor">${node.demeanorShift}</div>`;
    }
    
    // Show question
    questionPanel.style.opacity = '0';
    setTimeout(() => {
      questionPanel.innerHTML = `
        ${contextHTML}
        <div class="questioner">
          <div class="questioner-icon">${node.senator.icon}</div>
          <div class="questioner-name">${node.senator.name}</div>
          <div class="questioner-demeanor">${node.senator.demeanor}</div>
        </div>
        <div class="question-text">${node.question}</div>
      `;
      questionPanel.style.opacity = '1';
    }, 300);
    
    // Show response options
    responsePanel.style.opacity = '0';
    setTimeout(() => {
      responsePanel.innerHTML = `
        <div class="response-label">YOUR TESTIMONY:</div>
        <div class="response-options">
          ${node.responses.map((response, i) => `
            <button class="response-option" data-index="${i}">
              <div class="response-text">${response.text}</div>
              <div class="response-tone">${this.getToneLabel(response.tone)}</div>
            </button>
          `).join('')}
        </div>
      `;
      
      // Add click handlers
      const buttons = responsePanel.querySelectorAll('.response-option');
      buttons.forEach((button, i) => {
        button.addEventListener('click', () => {
          this.handleResponse(node, node.responses[i]);
        });
      });
      
      responsePanel.style.opacity = '1';
    }, 800);
    
    // Update progress
    this.updateProgress();
  }
  
  getToneLabel(tone) {
    const labels = {
      professional: '📋 Professional',
      defensive: '🛡️ Defensive',
      humble: '🙏 Humble',
      defiant: '⚔️ Defiant',
      accountable: '✓ Accountable',
      reformist: '🔄 Reformist',
      technical: '⚙️ Technical',
      conciliatory: '🤝 Conciliatory',
      assertive: '💪 Assertive',
      principled: '⚖️ Principled',
      remorseful: '😔 Remorseful',
      cautious: '⚠️ Cautious',
      pragmatic: '🎯 Pragmatic',
      patient: '⏳ Patient',
      'results-focused': '📊 Results-Focused',
      diplomatic: '🕊️ Diplomatic',
      legalistic: '⚖️ Legalistic',
      philosophical: '💭 Philosophical',
      institutional: '🏛️ Institutional',
      bold: '🔥 Bold',
      emotional: '❤️ Emotional',
      analytical: '📈 Analytical',
      decisive: '⚡ Decisive',
      factual: '📄 Factual',
      realistic: '🎯 Realistic',
      deferential: '🙇 Deferential',
      balanced: '⚖️ Balanced',
      innovative: '💡 Innovative'
    };
    return labels[tone] || tone;
  }
  
  handleResponse(currentNode, response) {
    // Record response tone
    if (!this.playerData.hearingResponses) {
      this.playerData.hearingResponses = [];
    }
    this.playerData.hearingResponses.push(response.tone);
    
    // Show acknowledgment
    const responsePanel = this.container.querySelector('.response-panel');
    responsePanel.innerHTML = `
      <div class="response-acknowledged">
        <div class="ack-icon">✓</div>
        <div class="ack-text">Response recorded</div>
      </div>
    `;
    
    // Navigate to next node
    setTimeout(() => {
      const nextId = response.nextId;
      const nextNode = this.findNode(this.dialogueTree, nextId);
      if (nextNode) {
        this.currentNode = nextNode;
        this.showNode(nextNode);
      } else {
        this.concludeHearing();
      }
    }, 1500);
  }
  
  findNode(tree, id) {
    if (tree.id === id) return tree;
    if (tree.children) {
      for (const key in tree.children) {
        const found = this.findNode(tree.children[key], id);
        if (found) return found;
      }
    }
    return null;
  }
  
  updateProgress() {
    const progressBar = this.container.querySelector('.progress-fill');
    const progressLabel = this.container.querySelector('.progress-label');
    
    // Estimate total questions (varies by path, roughly 3-4)
    const estimatedTotal = 4;
    const progress = Math.min(100, (this.questionCount / estimatedTotal) * 100);
    progressBar.style.width = `${progress}%`;
    
    progressLabel.textContent = `Question ${this.questionCount}`;
  }
  
  concludeHearing() {
    const questionPanel = this.container.querySelector('.question-panel');
    const responsePanel = this.container.querySelector('.response-panel');
    
    // Analyze responses for outcome
    const tones = this.playerData.hearingResponses || [];
    const dominant = this.getDominantTone(tones);
    
    const outcomes = {
      defiant: {
        title: 'Hearing Outcome: CONFRONTATIONAL',
        description: 'Your defiant testimony impressed some but alienated others. The committee is split along partisan lines. Regulations will be contentious.',
        color: '#ff6b6b'
      },
      humble: {
        title: 'Hearing Outcome: CONCILIATORY',
        description: "Your humility and accountability resonated with the committee. You've earned bipartisan respect, though concerns remain.",
        color: '#4fc3f7'
      },
      professional: {
        title: 'Hearing Outcome: DIPLOMATIC',
        description: 'Your measured, professional testimony provided reassurance. The committee sees you as competent but will watch closely.',
        color: '#66bb6a'
      },
      default: {
        title: 'Hearing Outcome: MIXED RECEPTION',
        description: 'The committee remains divided on your leadership. Some members are satisfied, others deeply skeptical.',
        color: '#ffc800'
      }
    };
    
    const outcome = outcomes[dominant] || outcomes.default;
    
    questionPanel.style.opacity = '0';
    responsePanel.style.opacity = '0';
    
    setTimeout(() => {
      questionPanel.innerHTML = '';
      responsePanel.innerHTML = `
        <div class="hearing-conclusion">
          <div class="conclusion-icon">⚖️</div>
          <div class="conclusion-title" style="color: ${outcome.color};">${outcome.title}</div>
          <div class="conclusion-description">${outcome.description}</div>
          
          <div class="conclusion-implications">
            <div class="implication-title">Immediate Implications:</div>
            <div class="implication-list">
              <div class="implication-item">
                <span class="bullet">►</span>
                <span>AI Oversight Committee gains expanded powers</span>
              </div>
              <div class="implication-item">
                <span class="bullet">►</span>
                <span>All future SAFER systems require Congressional approval</span>
              </div>
              <div class="implication-item">
                <span class="bullet">►</span>
                <span>Your testimony will be cited in upcoming AI legislation</span>
              </div>
            </div>
          </div>
          
          <button class="hearing-continue">
            <span class="continue-icon">→</span>
            <span class="continue-text">CONTINUE</span>
          </button>
        </div>
      `;
      
      const continueBtn = responsePanel.querySelector('.hearing-continue');
      continueBtn.addEventListener('click', () => {
        this.container.style.opacity = '0';
        setTimeout(() => {
          this.container.remove();
          this.onComplete(this.playerData);
        }, 500);
      });
      
      responsePanel.style.opacity = '1';
    }, 500);
  }
  
  getDominantTone(tones) {
    if (!tones.length) return 'default';
    
    const counts = {};
    tones.forEach(tone => {
      counts[tone] = (counts[tone] || 0) + 1;
    });
    
    let max = 0;
    let dominant = 'default';
    for (const [tone, count] of Object.entries(counts)) {
      if (count > max) {
        max = count;
        dominant = tone;
      }
    }
    
    return dominant;
  }
  
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
