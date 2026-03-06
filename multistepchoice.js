// Multi-Step Choice System
// Breaks critical decisions into 2-3 stages with progressive reveals
// Creates "point of no return" tension by showing consequences before final commitment

export class MultiStepChoice {
  constructor(onComplete) {
    this.onComplete = onComplete; // Callback with final choice index
    this.currentStep = 0;
    this.selectedPath = null;
    this.container = null;
    this.config = null;
  }
  
  // Check if an event should use multi-step choice
  static shouldUseMultiStep(event) {
    // Use multi-step for:
    // 1. Critical branching decisions
    // 2. High-weight choices (weight >= 8)
    // 3. Events explicitly marked as multiStep
    return event.multiStep === true || 
           event.choices.some(c => c.branch) ||
           event.choices.some(c => c.weight >= 8);
  }
  
  // Start multi-step choice sequence
  start(event, onComplete) {
    this.onComplete = onComplete;
    this.config = this.buildMultiStepConfig(event);
    this.currentStep = 0;
    this.selectedPath = null;
    
    this.createUI();
    this.showStep(0);
  }
  
  // Build multi-step configuration from event
  buildMultiStepConfig(event) {
    const isBranchingChoice = event.choices.some(c => c.branch);
    const isHighStakes = event.choices.some(c => c.weight >= 8);
    
    // Generate steps based on event type
    if (isBranchingChoice) {
      return this.buildBranchingSteps(event);
    } else if (isHighStakes) {
      return this.buildHighStakesSteps(event);
    } else {
      return this.buildDefaultSteps(event);
    }
  }
  
  // Build steps for branching decisions (3 steps: Context → Preview → Commit)
  buildBranchingSteps(event) {
    return {
      totalSteps: 3,
      canGoBack: true,
      steps: [
        {
          title: 'Critical Decision Point',
          subtitle: 'Understanding the Stakes',
          body: event.body,
          instruction: 'This is a critical branching decision that will determine your narrative path. Review the situation carefully before proceeding.',
          choices: [
            { text: 'Continue to decision preview →', type: 'next' }
          ]
        },
        {
          title: 'Path Preview',
          subtitle: 'Choose Your Direction',
          body: this.generatePathPreview(event),
          instruction: 'Select a path to see detailed consequences before final commitment.',
          choices: event.choices.map((choice, index) => ({
            text: choice.text,
            type: 'select',
            index: index,
            choice: choice
          }))
        },
        {
          title: 'Point of No Return',
          subtitle: 'Final Confirmation',
          body: '', // Filled dynamically based on selection
          instruction: 'This decision cannot be reversed. Are you certain you want to proceed?',
          choices: [
            { text: '← Go back and reconsider', type: 'back' },
            { text: 'Confirm this path →', type: 'commit' }
          ]
        }
      ]
    };
  }
  
  // Build steps for high-stakes decisions (2 steps: Context → Commit)
  buildHighStakesSteps(event) {
    return {
      totalSteps: 2,
      canGoBack: true,
      steps: [
        {
          title: 'High-Stakes Decision',
          subtitle: 'Critical Moment',
          body: event.body,
          instruction: 'This decision will have major consequences. Review all options carefully.',
          choices: event.choices.map((choice, index) => ({
            text: choice.text,
            type: 'select',
            index: index,
            choice: choice
          }))
        },
        {
          title: 'Confirmation Required',
          subtitle: 'Are You Sure?',
          body: '', // Filled dynamically
          instruction: 'Once confirmed, this choice cannot be changed.',
          choices: [
            { text: '← Choose a different option', type: 'back' },
            { text: 'I am certain. Proceed →', type: 'commit' }
          ]
        }
      ]
    };
  }
  
  // Build steps for default multi-step (2 steps: Preview → Commit)
  buildDefaultSteps(event) {
    return {
      totalSteps: 2,
      canGoBack: true,
      steps: [
        {
          title: 'Decision Required',
          subtitle: event.subject,
          body: event.body,
          instruction: 'Select your response:',
          choices: event.choices.map((choice, index) => ({
            text: choice.text,
            type: 'select',
            index: index,
            choice: choice
          }))
        },
        {
          title: 'Confirm Selection',
          subtitle: 'Review Your Choice',
          body: '', // Filled dynamically
          instruction: 'Confirm your decision to proceed.',
          choices: [
            { text: '← Go back', type: 'back' },
            { text: 'Confirm →', type: 'commit' }
          ]
        }
      ]
    };
  }
  
  // Generate path preview text for branching decisions
  generatePathPreview(event) {
    let preview = '<div class="path-preview-container">';
    
    event.choices.forEach((choice, index) => {
      const pathName = choice.branch === 'slowdown' ? 'Cooperation Path' : 
                       choice.branch === 'race' ? 'Competition Path' : 
                       `Option ${index + 1}`;
      
      const pathIcon = choice.branch === 'slowdown' ? '[COOP]' :
                       choice.branch === 'race' ? '[RACE]' : '[OPT]';
      
      preview += `
        <div class="path-preview-item">
          <div class="path-preview-header">
            <span class="path-icon">${pathIcon}</span>
            <span class="path-name">${pathName}</span>
          </div>
          <div class="path-preview-description">
            ${this.getPathDescription(choice)}
          </div>
        </div>
      `;
    });
    
    preview += '</div>';
    return preview;
  }
  
  // Get description for a path based on choice properties
  getPathDescription(choice) {
    if (choice.branch === 'slowdown') {
      return 'Prioritize safety and international cooperation. Advocate for global AI governance frameworks and measured development. This path leads to treaty negotiations and potential unification of AI systems under international oversight.';
    }
    
    if (choice.branch === 'race') {
      return 'Prioritize competitive advantage and rapid capability development. Push forward despite safety concerns to maintain technological supremacy. This path leads to an accelerating arms race and potential loss of control.';
    }
    
    // Fallback for non-branching choices
    if (choice.align === 'cautious') {
      return `Safety-focused approach (Impact: ${choice.weight}/10). This choice reduces risk but may slow progress.`;
    } else {
      return `Acceleration-focused approach (Impact: ${choice.weight}/10). This choice prioritizes speed but increases risk.`;
    }
  }
  
  // Create UI container
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'multi-step-choice';
    document.body.appendChild(this.container);
  }
  
  // Show specific step
  showStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= this.config.steps.length) {
      return;
    }
    
    this.currentStep = stepIndex;
    const step = this.config.steps[stepIndex];
    
    // Generate body content
    let bodyContent = step.body;
    
    // For confirmation step, show selected choice details
    if (stepIndex === this.config.totalSteps - 1 && this.selectedPath !== null) {
      bodyContent = this.generateConfirmationContent();
    }
    
    // Render step UI
    this.container.innerHTML = `
      <div class="multi-step-overlay"></div>
      <div class="multi-step-modal">
        <div class="multi-step-header">
          <div class="step-progress">
            ${this.renderProgressBar()}
          </div>
          <div class="step-title">${step.title}</div>
          <div class="step-subtitle">${step.subtitle}</div>
        </div>
        
        <div class="multi-step-body">
          ${bodyContent}
        </div>
        
        <div class="multi-step-instruction">
          ${step.instruction}
        </div>
        
        <div class="multi-step-choices">
          ${step.choices.map((choice, index) => 
            this.renderChoiceButton(choice, index)
          ).join('')}
        </div>
      </div>
    `;
    
    // Attach event listeners
    this.attachEventListeners(step);
    
    // Play step transition sound
    if (window.game && window.game.ui && window.game.ui.sfx) {
      window.game.ui.sfx.playModalOpen();
    }
    
    // Fade in animation
    setTimeout(() => {
      const modal = this.container.querySelector('.multi-step-modal');
      if (modal) {
        modal.style.opacity = '1';
        modal.style.transform = 'scale(1)';
      }
    }, 50);
  }
  
  // Render progress bar
  renderProgressBar() {
    const progress = ((this.currentStep + 1) / this.config.totalSteps) * 100;
    let html = '<div class="progress-bar-container">';
    
    for (let i = 0; i < this.config.totalSteps; i++) {
      const isActive = i === this.currentStep;
      const isComplete = i < this.currentStep;
      const stepClass = isActive ? 'active' : (isComplete ? 'complete' : '');
      
      html += `<div class="progress-step ${stepClass}">
        <div class="progress-dot"></div>
        <div class="progress-label">Step ${i + 1}</div>
      </div>`;
      
      if (i < this.config.totalSteps - 1) {
        html += `<div class="progress-line ${isComplete ? 'complete' : ''}"></div>`;
      }
    }
    
    html += '</div>';
    return html;
  }
  
  // Render choice button
  renderChoiceButton(choice, index) {
    let buttonClass = 'multi-step-choice-button';
    let icon = '';
    
    if (choice.type === 'next') {
      buttonClass += ' next-button';
      icon = '→';
    } else if (choice.type === 'back') {
      buttonClass += ' back-button';
      icon = '<';
    } else if (choice.type === 'commit') {
      buttonClass += ' commit-button';
      icon = '>';
    } else if (choice.type === 'select') {
      buttonClass += ' select-button';
      if (choice.choice && choice.choice.branch) {
        buttonClass += ' branch-choice';
        icon = choice.choice.branch === 'slowdown' ? '[COOP]' : '[RACE]';
      }
    }
    
    return `
      <button class="${buttonClass}" data-choice-index="${index}" data-choice-type="${choice.type}">
        ${icon ? `<span class="choice-icon">${icon}</span>` : ''}
        <span class="choice-text">${choice.text}</span>
      </button>
    `;
  }
  
  // Generate confirmation content
  generateConfirmationContent() {
    const step = this.config.steps[this.currentStep - 1];
    const selectedChoice = step.choices[this.selectedPath];
    
    if (!selectedChoice || !selectedChoice.choice) {
      return '<p>Error: No choice selected</p>';
    }
    
    const choice = selectedChoice.choice;
    
    let html = '<div class="confirmation-content">';
    
    html += '<div class="confirmation-header">You have selected:</div>';
    html += `<div class="confirmation-choice">${choice.text}</div>`;
    
    html += '<div class="confirmation-consequences">';
    html += '<div class="confirmation-label">Consequences:</div>';
    html += '<ul class="confirmation-list">';
    
    // Add consequence bullets based on choice properties
    if (choice.branch === 'slowdown') {
      html += '<li>You will advocate for international cooperation and AI safety treaties</li>';
      html += '<li>This path prioritizes long-term safety over short-term competitive advantage</li>';
      html += '<li>Subsequent events will focus on diplomacy, negotiation, and consensus-building</li>';
      html += '<li><strong>This choice locks your narrative path and cannot be reversed</strong></li>';
    } else if (choice.branch === 'race') {
      html += '<li>You will push for rapid AI development to maintain technological supremacy</li>';
      html += '<li>This path prioritizes competitive advantage despite safety concerns</li>';
      html += '<li>Subsequent events will focus on capability acceleration and risk management</li>';
      html += '<li><strong>This choice locks your narrative path and cannot be reversed</strong></li>';
    } else {
      if (choice.align === 'cautious') {
        html += '<li>This choice reduces risk but may slow progress</li>';
        html += `<li>Alignment score will decrease by ${choice.weight}</li>`;
        html += '<li>Colleagues will see you as safety-focused</li>';
      } else {
        html += '<li>This choice accelerates progress but increases risk</li>';
        html += `<li>Alignment score will increase by ${choice.weight}</li>`;
        html += '<li>Colleagues will see you as results-focused</li>';
      }
    }
    
    html += '</ul>';
    html += '</div>';
    
    if (choice.weight >= 8 || choice.branch) {
      html += '<div class="confirmation-warning">';
      html += '<strong>[!] CRITICAL DECISION</strong><br>';
      html += 'This is a pivotal moment. Your choice will have lasting consequences for the remainder of the game.';
      html += '</div>';
    }
    
    html += '</div>';
    
    return html;
  }
  
  // Attach event listeners to choices
  attachEventListeners(step) {
    const buttons = this.container.querySelectorAll('.multi-step-choice-button');
    
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const choiceIndex = parseInt(button.dataset.choiceIndex);
        const choiceType = button.dataset.choiceType;
        
        this.handleChoiceClick(choiceType, choiceIndex, step);
      });
      
      // Hover sound
      button.addEventListener('mouseenter', () => {
        if (window.game && window.game.ui && window.game.ui.sfx) {
          window.game.ui.sfx.playButtonClick();
        }
      });
    });
  }
  
  // Handle choice click
  handleChoiceClick(type, choiceIndex, step) {
    // Play click sound
    if (window.game && window.game.ui && window.game.ui.sfx) {
      window.game.ui.sfx.playChoiceSelect();
    }
    
    if (type === 'next') {
      // Move to next step
      this.fadeOutAndTransition(() => {
        this.showStep(this.currentStep + 1);
      });
    } else if (type === 'back') {
      // Move to previous step
      this.fadeOutAndTransition(() => {
        this.showStep(this.currentStep - 1);
      });
    } else if (type === 'select') {
      // Store selection and move to confirmation
      this.selectedPath = choiceIndex;
      this.fadeOutAndTransition(() => {
        this.showStep(this.currentStep + 1);
      });
    } else if (type === 'commit') {
      // Final commitment - complete the multi-step choice
      this.complete();
    }
  }
  
  // Fade out and transition
  fadeOutAndTransition(callback) {
    const modal = this.container.querySelector('.multi-step-modal');
    if (modal) {
      modal.style.opacity = '0';
      modal.style.transform = 'translate(-50%, -50%) scale(0.95)';
      
      setTimeout(() => {
        callback();
      }, 300);
    } else {
      callback();
    }
  }
  
  // Complete multi-step choice
  complete() {
    // Get the final selected choice index from the original event
    const selectStep = this.config.steps.find(s => 
      s.choices.some(c => c.type === 'select')
    );
    
    if (selectStep && this.selectedPath !== null) {
      const selectedChoice = selectStep.choices[this.selectedPath];
      const finalChoiceIndex = selectedChoice.index;
      
      // Fade out and remove
      this.fadeOutAndTransition(() => {
        this.container.remove();
        this.onComplete(finalChoiceIndex);
      });
    }
  }
  
  // Static method to enhance a standard event modal
  static enhanceModal(modal, event, onChoiceCallback) {
    if (!MultiStepChoice.shouldUseMultiStep(event)) {
      return false;
    }
    
    // Hide standard modal
    modal.style.display = 'none';
    
    // Create multi-step choice
    const multiStep = new MultiStepChoice((choiceIndex) => {
      // Call original choice callback
      modal.remove();
      onChoiceCallback(choiceIndex);
    });
    
    multiStep.start(event, (choiceIndex) => {
      onChoiceCallback(choiceIndex);
    });
    
    return true;
  }
}
