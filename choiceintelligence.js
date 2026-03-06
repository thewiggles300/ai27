// Choice Intelligence System
// Provides hover previews with contextual information about decision consequences

export class ChoiceIntelligence {
  constructor(narrative) {
    this.narrative = narrative;
  }
  
  // Generate intelligence data for a choice
  generateIntelligence(choice, event, choiceIndex) {
    const intel = {
      alignment: choice.align,
      weight: choice.weight,
      branch: choice.branch || null,
      consequence: this.getConsequenceText(choice, event),
      warning: this.getWarningText(choice, event),
      context: this.getContextText(choice, event)
    };
    
    return intel;
  }
  
  // Get consequence preview text based on choice alignment and weight
  getConsequenceText(choice, event) {
    const { align, weight, branch } = choice;
    
    // Branch-specific consequences (critical path decisions)
    if (branch === 'slowdown') {
      return 'This choice prioritizes safety and international cooperation. You will advocate for slowing down AI development and establishing global governance frameworks.';
    }
    
    if (branch === 'race') {
      return 'This choice prioritizes competitive advantage and rapid development. You will push forward with AI capabilities despite safety concerns.';
    }
    
    // Weight-based consequences
    if (align === 'cautious') {
      if (weight >= 3) {
        return 'Strong commitment to safety protocols. May slow progress but reduces existential risk. Your colleagues will see you as risk-averse.';
      } else if (weight === 2) {
        return 'Balanced caution. Maintains safety standards while acknowledging competitive pressures. Seen as thoughtful but may frustrate leadership.';
      } else {
        return 'Mild safety-first approach. Documents concerns without major delays. Keeps you aligned with safety culture.';
      }
    }
    
    if (align === 'accelerate') {
      if (weight >= 3) {
        return 'Aggressive acceleration. Prioritizes speed and competitive advantage over safety review. May enable breakthrough but increases risks dramatically.';
      } else if (weight === 2) {
        return 'Pragmatic acceleration. Balances progress with some safety measures. Leadership will appreciate your flexibility.';
      } else {
        return 'Cautious acceleration. Moves forward while maintaining basic oversight. Avoids extreme positions.';
      }
    }
    
    return 'This decision will shape how others perceive your judgment and risk tolerance.';
  }
  
  // Get warning text for high-risk choices
  getWarningText(choice, event) {
    const { align, weight, branch } = choice;
    
    // Critical branching warnings
    if (branch) {
      return '[!] CRITICAL DECISION: This choice will lock you into a specific narrative path and cannot be reversed.';
    }
    
    // High-weight acceleration warnings
    if (align === 'accelerate' && weight >= 3) {
      return '[!] HIGH RISK: This choice significantly increases alignment score. May trigger dramatic consequences or system instability.';
    }
    
    // Act-specific warnings
    if (this.narrative.currentAct >= 2 && weight >= 2) {
      return '[!] ENDGAME: Late-act choices have compounding effects. Consider your previous decisions carefully.';
    }
    
    return null;
  }
  
  // Get contextual flavor text based on current game state
  getContextText(choice, event) {
    const { alignmentScore, currentAct, currentBranch, choices } = this.narrative;
    const { align, weight } = choice;
    
    // Calculate hypothetical alignment after this choice
    const hypotheticalScore = align === 'cautious' 
      ? alignmentScore - weight 
      : alignmentScore + weight;
    
    // Check for similar past decisions
    const similarChoices = choices.filter(c => c.align === align);
    const oppositeChoices = choices.filter(c => c.align !== align);
    
    // Generate contextual insights
    const insights = [];
    
    // Pattern detection
    if (similarChoices.length >= 3) {
      if (align === 'cautious') {
        insights.push('You have consistently prioritized safety. This reinforces your established pattern.');
      } else {
        insights.push('You have consistently pushed for acceleration. This continues your aggressive stance.');
      }
    } else if (oppositeChoices.length >= 3 && similarChoices.length === 0) {
      if (align === 'cautious') {
        insights.push('This would be your first major safety-focused decision. A significant shift from your previous choices.');
      } else {
        insights.push('This would be your first acceleration choice. A departure from your cautious approach so far.');
      }
    }
    
    // Score thresholds
    if (Math.abs(hypotheticalScore) >= 10) {
      insights.push(`Extreme alignment detected. Your score would reach ${hypotheticalScore > 0 ? '+' : ''}${hypotheticalScore}.`);
    }
    
    // Branch context
    if (currentBranch === 'slowdown' && align === 'accelerate') {
      insights.push('This choice conflicts with your slowdown path. May create tension in upcoming events.');
    } else if (currentBranch === 'race' && align === 'cautious') {
      insights.push('This choice conflicts with your acceleration path. May surprise your colleagues.');
    }
    
    // Act-specific context
    if (currentAct === 0) {
      insights.push('Early decisions establish your reputation and influence later opportunities.');
    } else if (currentAct === 1) {
      insights.push('Mid-game choices determine which critical path becomes available to you.');
    } else if (currentAct === 2) {
      insights.push('Final act. Your choices here directly shape the ending you will experience.');
    }
    
    return insights.length > 0 ? insights.join(' ') : null;
  }
  
  // Render intelligence tooltip HTML
  renderTooltip(intel) {
    const weightClass = intel.weight === 1 ? 'weight-low' : (intel.weight === 2 ? 'weight-medium' : 'weight-high');
    const weightLabel = intel.weight === 1 ? 'Minor Impact' : (intel.weight === 2 ? 'Moderate Impact' : 'Major Impact');
    
    const badges = [];
    
    // Alignment badge
    badges.push(`<div class="intelligence-badge ${intel.alignment}">${intel.alignment === 'cautious' ? '[SAFE] Safety First' : '[ACCEL] Accelerate'}</div>`);
    
    // Weight badge
    badges.push(`<div class="intelligence-badge ${weightClass}">[IMPACT] ${weightLabel}</div>`);
    
    // Branch badge (if critical choice)
    if (intel.branch) {
      const branchLabel = intel.branch === 'slowdown' ? 'Cooperation Path' : 'Competition Path';
      badges.push(`<div class="intelligence-badge branch">[PATH] ${branchLabel}</div>`);
    }
    
    return `
      <div class="choice-intelligence">
        <div class="intelligence-arrow"></div>
        <div class="intelligence-header">
          <span class="intelligence-icon">[SCAN]</span>
          <span class="intelligence-title">Decision Analysis</span>
        </div>
        
        ${intel.consequence ? `
          <div class="intelligence-section">
            <div class="intelligence-label">Probable Consequences</div>
            <div class="intelligence-text">${intel.consequence}</div>
          </div>
        ` : ''}
        
        ${intel.context ? `
          <div class="intelligence-section">
            <div class="intelligence-label">Strategic Context</div>
            <div class="intelligence-text">${intel.context}</div>
          </div>
        ` : ''}
        
        <div class="intelligence-badges">
          ${badges.join('')}
        </div>
        
        ${intel.warning ? `
          <div class="intelligence-warning">${intel.warning}</div>
        ` : ''}
      </div>
    `;
  }
  
  // Attach tooltips to choice buttons
  attachToChoices(modal, event) {
    const buttons = modal.querySelectorAll('.choice-button');
    
    buttons.forEach((button, index) => {
      const choice = event.choices[index];
      const intel = this.generateIntelligence(choice, event, index);
      const tooltip = this.renderTooltip(intel);
      
      // Insert tooltip into button
      button.insertAdjacentHTML('beforeend', tooltip);
      
      // Add subtle hover sound effect
      button.addEventListener('mouseenter', () => {
        // Trigger subtle scan sound
        if (window.game && window.game.ui && window.game.ui.sfx) {
          // Use a very subtle volume for hover
          const originalVolume = window.game.ui.sfx.clickVolume || 0.3;
          window.game.ui.sfx.clickVolume = 0.1;
          window.game.ui.sfx.playButtonClick();
          setTimeout(() => {
            window.game.ui.sfx.clickVolume = originalVolume;
          }, 50);
        }
      });
      
      // Mobile touch support - tap to toggle intelligence preview
      let touchTimeout = null;
      let touchMoved = false;
      
      button.addEventListener('touchstart', (e) => {
        touchMoved = false;
        
        // Long press to show intelligence without triggering choice
        touchTimeout = setTimeout(() => {
          button.classList.toggle('show-intelligence');
          
          // Play subtle sound
          if (window.game && window.game.ui && window.game.ui.sfx) {
            const originalVolume = window.game.ui.sfx.clickVolume || 0.3;
            window.game.ui.sfx.clickVolume = 0.15;
            window.game.ui.sfx.playButtonClick();
            setTimeout(() => {
              window.game.ui.sfx.clickVolume = originalVolume;
            }, 50);
          }
        }, 500); // 500ms long press
      });
      
      button.addEventListener('touchmove', () => {
        touchMoved = true;
        clearTimeout(touchTimeout);
      });
      
      button.addEventListener('touchend', () => {
        clearTimeout(touchTimeout);
      });
      
      button.addEventListener('touchcancel', () => {
        clearTimeout(touchTimeout);
      });
    });
    
    // Close all intelligence tooltips when clicking outside on mobile
    if ('ontouchstart' in window) {
      const overlay = modal.closest('.overlay') || modal;
      overlay.addEventListener('touchstart', (e) => {
        if (!e.target.closest('.choice-button')) {
          buttons.forEach(btn => btn.classList.remove('show-intelligence'));
        }
      });
    }
  }
}
