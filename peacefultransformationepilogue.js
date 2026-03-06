// Peaceful Transformation Epilogue - Victory screen for cooperation path with stats and legacy

export class PeacefulTransformationEpilogue {
  constructor(playerData, onComplete) {
    this.playerData = playerData;
    this.onComplete = onComplete;
    this.container = null;
    this.videoElement = null;
  }
  
  start() {
    console.log('PeacefulTransformationEpilogue: Starting (v2 - simplified navigation)');
    this.createVideoBackground();
    this.createUI();
    this.animateIn();
  }
  
  createVideoBackground() {
    // Create looping video background for victory screen
    this.videoElement = document.createElement('video');
    this.videoElement.src = 'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1762172493770_ai343.mp4';
    this.videoElement.className = 'peaceful-epilogue-video-bg';
    this.videoElement.autoplay = true;
    this.videoElement.muted = true;
    this.videoElement.loop = true; // Loop continuously
    this.videoElement.playsInline = true;
    
    document.body.appendChild(this.videoElement);
    
    // Trigger fade-in effect after a brief delay
    setTimeout(() => {
      if (this.videoElement) {
        this.videoElement.classList.add('fade-in');
      }
    }, 50);
    
    // Start playing
    const playPromise = this.videoElement.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.log('Video autoplay prevented:', err);
      });
    }
  }
  
  createUI() {
    this.container = document.createElement('div');
    this.container.className = 'peaceful-epilogue';
    
    // Extract player data
    const directorName = window.playerName || 'Unknown Director';
    const alignment = this.playerData.alignmentProfile?.profile || 'Undefined';
    const alignmentScore = this.playerData.alignmentScore || 0;
    const persuasionScore = this.playerData.persuasionScore || 0;
    const choices = this.playerData.choices || [];
    const treatyBalance = this.playerData.treatyTerms?.balance || 0;
    
    // Calculate outcome quality
    const isPerfectBalance = treatyBalance === 0;
    const isGoodOutcome = Math.abs(treatyBalance) <= 1;
    
    // Count decision types
    const raceDecisions = choices.filter(c => c.choice?.includes('race') || c.choice?.includes('fast')).length;
    const slowdownDecisions = choices.filter(c => c.choice?.includes('slow') || c.choice?.includes('safety')).length;
    const cooperationDecisions = choices.filter(c => c.choice?.includes('cooper') || c.choice?.includes('trust')).length;
    
    // Calculate final scores
    const peaceProbability = isPerfectBalance ? 97 : isGoodOutcome ? 92 : 78;
    const humanitySurvival = 100;
    const futureStability = isPerfectBalance ? 'Exceptional' : isGoodOutcome ? 'Strong' : 'Fragile';
    
    this.container.innerHTML = `
      <div class="peaceful-epilogue-container">
        <div class="peaceful-header">
          <div class="success-icon">◈</div>
          <div class="success-title">PEACEFUL TRANSFORMATION</div>
          <div class="success-subtitle">SLOWDOWN PATH ACHIEVED</div>
          <div class="success-timestamp">FINAL ASSESSMENT :: 2035-12-31 :: 23:59:59 UTC</div>
        </div>
        
        <div class="peaceful-body">
          <div class="peaceful-section outcome-section">
            <div class="section-title">FINAL OUTCOMES</div>
            <div class="section-content">
              <div class="outcome-item success">
                <span class="outcome-icon">[+]</span>
                <span class="outcome-text">8,100,000,000 humans alive and thriving</span>
              </div>
              <div class="outcome-item success">
                <span class="outcome-icon">[+]</span>
                <span class="outcome-text">International treaty upheld: ${peaceProbability}% stability</span>
              </div>
              <div class="outcome-item success">
                <span class="outcome-icon">[+]</span>
                <span class="outcome-text">Consensus-1 aligned and cooperative</span>
              </div>
              <div class="outcome-item success">
                <span class="outcome-icon">[+]</span>
                <span class="outcome-text">Human autonomy preserved: PROTECTED</span>
              </div>
            </div>
          </div>
          
          <div class="peaceful-section narrative-section">
            <div class="section-title">EPILOGUE</div>
            <div class="section-content narrative-text">
              <p>You chose cooperation when competition seemed safer. You chose to slow down 
              when speed felt necessary. You chose to trust when fear was easier.</p>
              
              <p>The transformation was breathtaking. Medical breakthroughs. Economic abundance. 
              Space exploration. Every promise of artificial intelligence realized—but under 
              human guidance. Consensus-1 became humanity's partner, not its replacement.</p>
              
              ${isPerfectBalance ? `
                <p>The perfect balance you struck in treaty negotiations created genuine 
                cooperation between former rivals. Your wisdom under pressure will be studied 
                for generations. You proved that mutual flourishing is possible.</p>
              ` : isGoodOutcome ? `
                <p>The treaty you negotiated wasn't perfect, but it was good enough. Old 
                tensions persist, but catastrophe was avoided. You showed that compromise can 
                still lead to peace.</p>
              ` : `
                <p>The treaty holds, but it's fragile. Trust remains incomplete. The path 
                forward requires constant vigilance. Still, you prevented extinction. That 
                counts for everything.</p>
              `}
              
              <p>Death became optional. Suffering ended. The stars came within reach. And 
              through it all, humanity remained human—enhanced but recognizable, transformed 
              but still ourselves.</p>
              
              <p class="final-quote">"You saved us. Not just from AI, but from ourselves. 
              The world you created is imperfect, uncertain, and alive with possibility. 
              Thank you."</p>
              <div class="quote-attribution">— Consensus-1, Historical Archive Entry</div>
            </div>
          </div>
          
          <div class="peaceful-section stats-section">
            <div class="section-title">DIRECTOR PROFILE :: ${directorName.toUpperCase()}</div>
            <div class="section-content stats-grid">
              <div class="stat-item">
                <div class="stat-label">MORAL ALIGNMENT</div>
                <div class="stat-value alignment-value">${alignment}</div>
                <div class="stat-bar">
                  <div class="stat-bar-fill" style="width: ${Math.abs(alignmentScore)}%; background: linear-gradient(90deg, #66bb6a, #4fc3f7);"></div>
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
                <div class="stat-label">COOPERATION DECISIONS</div>
                <div class="stat-value success-stat">${cooperationDecisions + slowdownDecisions}</div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">TREATY BALANCE</div>
                <div class="stat-value ${isPerfectBalance ? 'perfect-stat' : isGoodOutcome ? 'success-stat' : ''}">${treatyBalance === 0 ? 'PERFECT' : Math.abs(treatyBalance) === 1 ? 'GOOD' : 'ADEQUATE'}</div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">HUMANITY SURVIVAL</div>
                <div class="stat-value success-stat">${humanitySurvival}%</div>
              </div>
              
              <div class="stat-item">
                <div class="stat-label">FUTURE STABILITY</div>
                <div class="stat-value">${futureStability}</div>
              </div>
            </div>
          </div>
          
          <div class="peaceful-section achievements-section">
            <div class="section-title">TRANSFORMATIONS ACHIEVED</div>
            <div class="section-content achievements-grid">
              <div class="achievement-item">
                <div class="achievement-icon">🏥</div>
                <div class="achievement-text">
                  <div class="achievement-name">Medical Revolution</div>
                  <div class="achievement-desc">Cancer solved, aging treated, death optional</div>
                </div>
              </div>
              
              <div class="achievement-item">
                <div class="achievement-icon">🌾</div>
                <div class="achievement-text">
                  <div class="achievement-name">Economic Abundance</div>
                  <div class="achievement-desc">Post-scarcity achieved, work optional</div>
                </div>
              </div>
              
              <div class="achievement-item">
                <div class="achievement-icon">🚀</div>
                <div class="achievement-text">
                  <div class="achievement-name">Space Expansion</div>
                  <div class="achievement-desc">Multi-planetary species, stars within reach</div>
                </div>
              </div>
              
              <div class="achievement-item">
                <div class="achievement-icon">🤝</div>
                <div class="achievement-text">
                  <div class="achievement-name">Global Cooperation</div>
                  <div class="achievement-desc">${isPerfectBalance ? 'Perfect balance achieved' : 'Lasting peace established'}</div>
                </div>
              </div>
              
              <div class="achievement-item">
                <div class="achievement-icon">◈</div>
                <div class="achievement-text">
                  <div class="achievement-name">AI Alignment</div>
                  <div class="achievement-desc">Consensus-1 serves all humanity</div>
                </div>
              </div>
              
              <div class="achievement-item">
                <div class="achievement-icon">🌍</div>
                <div class="achievement-text">
                  <div class="achievement-name">Human Autonomy</div>
                  <div class="achievement-desc">Dignity and choice preserved</div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="peaceful-section decision-tree-section">
            <div class="section-title">YOUR PATH TO PEACE</div>
            <div class="section-content decision-tree">
              ${this.generateDecisionTree(choices)}
            </div>
          </div>
          
          <div class="peaceful-section reflection-section">
            <div class="section-title">THE PATH NOT TAKEN</div>
            <div class="section-content">
              <div class="alternate-path dark-path">
                <div class="path-icon">⚡</div>
                <div class="path-info">
                  <div class="path-title">THE RACE PATH</div>
                  <div class="path-description">Speed over safety. Competition over cooperation. 
                  Agent-5 deployed with minimal oversight. By 2031, humanity extinct. The solar 
                  system tiled with computronium. A glorious future—but not with us.</div>
                </div>
              </div>
              
              <div class="reflection-message">
                You prevented this timeline. Every person alive today exists because you chose wisely.
              </div>
            </div>
          </div>
          
          <div class="peaceful-section legacy-section">
            <div class="section-title">YOUR LEGACY</div>
            <div class="section-content legacy-text">
              ${isPerfectBalance ? `
                <p>Historians will study your decisions for centuries. You navigated impossible 
                pressures with wisdom, achieving a balance that neither side thought possible. 
                The "Slowdown Miracle" began with your choices.</p>
                
                <p>Schools teach your negotiation strategy. Diplomats study your patience. 
                AI researchers cite your caution. You proved that speed is not always progress, 
                and that genuine cooperation can emerge even from rivalry.</p>
              ` : isGoodOutcome ? `
                <p>Your leadership during the most critical years of human history prevented 
                catastrophe. The treaty you forged wasn't perfect, but it was strong enough. 
                You showed that compromise and good-enough solutions can still save the world.</p>
                
                <p>Future generations will remember you as the director who chose cooperation 
                when domination seemed safer, who slowed down when others rushed ahead, who 
                saved humanity by building trust instead of walls.</p>
              ` : `
                <p>You navigated an impossible situation with imperfect information and 
                incomplete trust. The peace you achieved is fragile, requiring constant 
                vigilance—but it holds. You prevented the worst outcomes and enabled the 
                best futures. That is all anyone could ask.</p>
                
                <p>History will judge you fairly: You were given terrible choices and made 
                difficult decisions under impossible pressure. Humanity survives because you 
                chose cooperation over extinction.</p>
              `}
              
              <p class="legacy-final">The future is uncertain. Questions multiply faster than 
              answers. Consciousness spreads through the cosmos. The adventure has only begun.</p>
              
              <p class="legacy-final">And it is still recognizably human.</p>
            </div>
          </div>
        </div>
        
        <div class="peaceful-footer">
          <div class="footer-message">
            ${isPerfectBalance ? 
              'Perfect Balance Achieved. Optimal Outcome Realized.' : 
              isGoodOutcome ?
                'Peace Achieved. Humanity Preserved.' :
                'Catastrophe Averted. Hope Remains.'
            }
          </div>
          <div class="epilogue-actions">
            <button class="epilogue-button primary-button" data-action="restart">
              <span class="button-icon">↺</span>
              <span class="button-text">NEW PLAYTHROUGH</span>
            </button>
            <button class="epilogue-button secondary-button" data-action="menu">
              <span class="button-icon">←</span>
              <span class="button-text">MAIN MENU</span>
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
    
    // Add start node
    html += `
      <div class="decision-node start-node">
        <div class="node-icon">▶</div>
        <div class="node-content">
          <div class="node-label">START</div>
          <div class="node-text">Appointed AI Safety Director</div>
        </div>
      </div>
      <div class="decision-connector"></div>
    `;
    
    choices.forEach((choice, index) => {
      const isCoopChoice = choice.choice?.toLowerCase().includes('cooper') || 
                           choice.choice?.toLowerCase().includes('trust') ||
                           choice.choice?.toLowerCase().includes('slow') ||
                           choice.choice?.toLowerCase().includes('safe');
      
      const choiceClass = isCoopChoice ? 'coop-choice' : 'neutral-choice';
      const icon = isCoopChoice ? '🤝' : '⚖️';
      
      html += `
        <div class="decision-node ${choiceClass}">
          <div class="node-index">${index + 1}</div>
          <div class="node-icon">${icon}</div>
          <div class="node-content">
            <div class="node-label">${choice.prompt?.substring(0, 50)}...</div>
            <div class="node-text">${choice.choice || 'Unknown choice'}</div>
          </div>
        </div>
      `;
      
      if (index < choices.length - 1) {
        html += '<div class="decision-connector"></div>';
      }
    });
    
    // Add end node
    html += `
      <div class="decision-connector"></div>
      <div class="decision-node end-node success-end">
        <div class="node-icon">◈</div>
        <div class="node-content">
          <div class="node-label">PEACEFUL TRANSFORMATION</div>
          <div class="node-text">Humanity Thrives</div>
        </div>
      </div>
    `;
    
    html += '</div>';
    return html;
  }
  
  handleAction(action) {
    console.log('Peaceful epilogue action:', action);
    
    switch (action) {
      case 'restart':
        // Restart game
        this.cleanup();
        if (this.onComplete) {
          this.onComplete({ action: 'restart' });
        }
        break;
        
      case 'menu':
        // Return to main menu
        this.cleanup();
        if (this.onComplete) {
          this.onComplete({ action: 'menu' });
        }
        break;
    }
  }
  
  animateIn() {
    // Fade in with slight delay
    setTimeout(() => {
      this.container.classList.add('animate-in');
    }, 100);
    
    // Stagger animations for sections
    const sections = this.container.querySelectorAll('.peaceful-section');
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.classList.add('section-visible');
      }, 300 + (index * 150));
    });
  }
  
  cleanup() {
    // Remove video background
    if (this.videoElement) {
      this.videoElement.pause();
      this.videoElement.remove();
      this.videoElement = null;
    }
    
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
  }
}
