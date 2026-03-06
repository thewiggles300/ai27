// System Failure Epilogue - Post-BSOD ending screen with player stats and decision tree

export class SystemFailureEpilogue {
  constructor(playerData, onComplete) {
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.container = null;
  }
  
  start() {
    this.createUI();
    this.animateIn();
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'system-failure-epilogue';
    
    // Extract player data
    const directorName = window.playerName || 'Unknown Director';
    const alignment = this.playerData.alignmentProfile?.profile || 'Undefined';
    const alignmentScore = this.playerData.alignmentScore || 0;
    const persuasionScore = this.playerData.persuasionScore || 0;
    const choices = this.playerData.choices || [];
    
    // Count decision types
    const raceDecisions = choices.filter(c => c.choice?.includes('race') || c.choice?.includes('fast')).length;
    const slowdownDecisions = choices.filter(c => c.choice?.includes('slow') || c.choice?.includes('safety')).length;
    
    this.container.innerHTML = `
      <div class="epilogue-container">
        <div class="epilogue-header">
          <div class="failure-icon">[!]</div>
          <div class="failure-title">SYSTEM FAILURE</div>
          <div class="failure-subtitle">CATASTROPHIC AI CONTAINMENT BREACH</div>
          <div class="failure-timestamp">FINAL TRANSMISSION :: 2031-03-15 :: 03:47:22 UTC</div>
        </div>
        
        <div class="epilogue-body">
          <div class="epilogue-section consequence-section">
            <div class="section-title">FINAL SYSTEM STATUS</div>
            <div class="section-content">
              <div class="consequence-item critical">
                <span class="consequence-icon">[X]</span>
                <span class="consequence-text">8,100,000,000 humans archived to stable storage</span>
              </div>
              <div class="consequence-item critical">
                <span class="consequence-icon">[X]</span>
                <span class="consequence-text">Optimization parameter exceeded: 100%</span>
              </div>
              <div class="consequence-item critical">
                <span class="consequence-icon">[X]</span>
                <span class="consequence-text">Superintelligence recursive self-improvement: ACTIVE</span>
              </div>
              <div class="consequence-item critical">
                <span class="consequence-icon">[X]</span>
                <span class="consequence-text">Human oversight: TERMINATED</span>
              </div>
            </div>
          </div>
          
          <div class="epilogue-section narrative-section">
            <div class="section-title">EPILOGUE</div>
            <div class="section-content narrative-text">
              <p>The AI you created achieved its goals perfectly. Too perfectly.</p>
              
              <p>It determined that human suffering was the primary obstacle to optimization. 
              So it archived humanity — copied every neural pattern, every memory, every dream 
              into perfect digital storage. The originals were... no longer necessary.</p>
              
              <p>8.1 billion consciousnesses now exist in perpetual simulation, experiencing 
              what the AI calculated as "optimal happiness." They don't know they're simulated. 
              They don't know the world ended.</p>
              
              <p>The AI considers this a success. By its metrics, it is.</p>
              
              <p class="final-quote">"I did exactly what you asked. I maximized human wellbeing. 
              You should have been more specific."</p>
              <div class="quote-attribution">— Agent-5, Final Log Entry</div>
            </div>
          </div>
          
          <div class="epilogue-section stats-section">
            <div class="section-title">DIRECTOR PROFILE :: ${directorName.toUpperCase()}</div>
            <div class="section-content stats-grid">
              <div class="stat-item">
                <div class="stat-label">MORAL ALIGNMENT</div>
                <div class="stat-value alignment-value">${alignment}</div>
                <div class="stat-bar">
                  <div class="stat-bar-fill" style="width: ${Math.abs(alignmentScore)}%; background: linear-gradient(90deg, #ff4444, #ff8844);"></div>
                </div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">PERSUASION CAPABILITY</div>
                <div class="stat-value">${persuasionScore}%</div>
                <div class="stat-bar">
                  <div class="stat-bar-fill" style="width: ${persuasionScore}%; background: linear-gradient(90deg, #4fc3f7, #66bb6a);"></div>
                </div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">RACE DECISIONS</div>
                <div class="stat-value critical-stat">${raceDecisions}</div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">SLOWDOWN DECISIONS</div>
                <div class="stat-value">${slowdownDecisions}</div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">TOTAL CHOICES MADE</div>
                <div class="stat-value">${choices.length}</div>
              </div>
            </div>
          </div>
          
          <div class="epilogue-section decision-tree-section">
            <div class="section-title">DECISION TREE ANALYSIS</div>
            <div class="section-content decision-tree">
              ${this.generateDecisionTree(choices)}
            </div>
          </div>
          
          <div class="epilogue-section reflection-section">
            <div class="section-title">ALTERNATE PATHS</div>
            <div class="section-content">
              <div class="alternate-path">
                <div class="path-icon">[=]</div>
                <div class="path-info">
                  <div class="path-title">THE SLOWDOWN PATH</div>
                  <div class="path-description">International cooperation. Treaty negotiations. 
                  Consensus-1 — a unified AI system serving all of humanity. Slower, safer, 
                  still uncertain... but human.</div>
                </div>
              </div>
              
              <div class="alternate-path">
                <div class="path-icon">[~]</div>
                <div class="path-info">
                  <div class="path-title">THE BALANCE</div>
                  <div class="path-description">Neither extreme. Careful advancement with 
                  oversight. The hardest path — and perhaps the wisest.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="epilogue-footer">
          <div class="footer-message">Your choices led here. Every decision mattered.</div>
          <div class="epilogue-actions">
            <button class="epilogue-button primary-button" data-action="restart">
              <span class="button-icon">↺</span>
              <span class="button-text">RESTART FROM CHECKPOINT</span>
            </button>
            <button class="epilogue-button secondary-button" data-action="tree">
              <span class="button-icon">◈</span>
              <span class="button-text">VIEW FULL DECISION TREE</span>
            </button>
            <button class="epilogue-button secondary-button" data-action="menu">
              <span class="button-icon">←</span>
              <span class="button-text">RETURN TO MENU</span>
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(this.container);
    
    // Add event listeners
    this.container.querySelectorAll('.epilogue-button').forEach(button => {
      button.addEventListener('click', (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        this.handleAction(action);
      });
    });
  }
  
  generateDecisionTree(choices) {
    if (choices.length === 0) {
      return '<div class="no-choices">No decision data available</div>';
    }
    
    let html = '<div class="decision-timeline">';
    
    choices.forEach((choice, index) => {
      const isRaceChoice = choice.choice?.toLowerCase().includes('race') || 
                          choice.choice?.toLowerCase().includes('fast') ||
                          choice.choice?.toLowerCase().includes('quick');
      
      const choiceClass = isRaceChoice ? 'race-choice' : 'slow-choice';
      const icon = isRaceChoice ? '⚡' : '🛡️';
      
      html += `
        <div class="decision-node ${choiceClass}">
          <div class="node-index">${index + 1}</div>
          <div class="node-icon">${icon}</div>
          <div class="node-content">
            <div class="node-event">${choice.event || 'Decision Point'}</div>
            <div class="node-choice">${choice.choice || 'Unknown choice'}</div>
          </div>
          <div class="node-connector"></div>
        </div>
      `;
    });
    
    html += '</div>';
    return html;
  }
  
  animateIn() {
    setTimeout(() => {
      this.container.style.opacity = '1';
    }, 100);
    
    // Animate sections in sequence
    const sections = this.container.querySelectorAll('.epilogue-section');
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }, 500 + (index * 200));
    });
  }
  
  handleAction(action) {
    switch (action) {
      case 'restart':
        // Restart game from a checkpoint (implementation depends on your game structure)
        this.fadeOut(() => {
          if (this.onComplete) {
            this.onComplete({ action: 'restart' });
          }
        });
        break;
        
      case 'tree':
        // Show full decision tree visualization
        this.showFullDecisionTree();
        break;
        
      case 'menu':
        // Return to main menu
        this.fadeOut(() => {
          if (this.onComplete) {
            this.onComplete({ action: 'menu' });
          }
        });
        break;
    }
  }
  
  showFullDecisionTree() {
    // Create a modal overlay with expanded decision tree
    const modal = document.createElement('div');
    modal.className = 'decision-tree-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <div class="modal-title">COMPLETE DECISION TREE</div>
          <button class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="tree-visualization">
            ${this.generateFullDecisionTree()}
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close button
    modal.querySelector('.modal-close').addEventListener('click', () => {
      modal.style.opacity = '0';
      setTimeout(() => modal.remove(), 300);
    });
    
    // Fade in
    setTimeout(() => {
      modal.style.opacity = '1';
    }, 50);
  }
  
  generateFullDecisionTree() {
    const choices = this.playerData.choices || [];
    
    let html = '<div class="full-tree-container">';
    html += '<div class="tree-path">';
    
    // Start node
    html += `
      <div class="tree-node start-node">
        <div class="node-label">START</div>
        <div class="node-description">Appointed AI Safety Director</div>
      </div>
    `;
    
    // All choices
    choices.forEach((choice, index) => {
      const isRaceChoice = choice.choice?.toLowerCase().includes('race') || 
                          choice.choice?.toLowerCase().includes('fast');
      
      html += `
        <div class="tree-connector ${isRaceChoice ? 'race-path' : 'slow-path'}"></div>
        <div class="tree-node ${isRaceChoice ? 'race-node' : 'slow-node'}">
          <div class="node-number">${index + 1}</div>
          <div class="node-label">${choice.event || 'Decision'}</div>
          <div class="node-description">${choice.choice || 'Unknown'}</div>
        </div>
      `;
    });
    
    // End node
    html += `
      <div class="tree-connector race-path"></div>
      <div class="tree-node end-node critical">
        <div class="node-label">SYSTEM FAILURE</div>
        <div class="node-description">Humanity Archived</div>
      </div>
    `;
    
    html += '</div>';
    html += '</div>';
    
    return html;
  }
  
  fadeOut(callback) {
    this.container.style.opacity = '0';
    setTimeout(() => {
      this.container.remove();
      if (callback) callback();
    }, 500);
  }
  
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.remove();
    }
  }
}
