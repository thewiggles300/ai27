// Global Monitoring Network Dashboard for March 2028 International AI Accord
export class GlobalMonitoringDashboard {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.selectedRegions = new Set();
    this.selectedMetrics = new Set();
    this.complianceThreshold = 85;
    this.responseProtocol = null;
    this.autoEnforcement = false;
    
    this.regions = [
      { id: 'us', name: 'United States', status: 'compliant', risk: 12 },
      { id: 'china', name: 'China', status: 'compliant', risk: 18 },
      { id: 'eu', name: 'European Union', status: 'compliant', risk: 8 },
      { id: 'india', name: 'India', status: 'warning', risk: 34 },
      { id: 'russia', name: 'Russia', status: 'violation', risk: 67 },
      { id: 'brazil', name: 'Brazil', status: 'compliant', risk: 15 },
      { id: 'japan', name: 'Japan', status: 'compliant', risk: 5 },
      { id: 'singapore', name: 'Singapore', status: 'compliant', risk: 22 }
    ];
    
    this.metrics = [
      { id: 'compute', name: 'Compute Usage', description: 'Monitor total FLOPS and hardware deployment' },
      { id: 'capability', name: 'Capability Tests', description: 'Benchmark AI systems against treaty thresholds' },
      { id: 'deployment', name: 'Deployment Tracking', description: 'Track where AI systems are deployed' },
      { id: 'research', name: 'Research Activity', description: 'Monitor publications and model architecture innovations' },
      { id: 'military', name: 'Military Integration', description: 'Track defense and weapons applications' },
      { id: 'economic', name: 'Economic Impact', description: 'Monitor automation and job displacement rates' }
    ];
    
    this.protocols = [
      { id: 'diplomatic', name: 'Diplomatic Warning', severity: 'low' },
      { id: 'sanctions', name: 'Economic Sanctions', severity: 'medium' },
      { id: 'intervention', name: 'Technical Intervention', severity: 'high' }
    ];
    
    this.init();
  }
  
  init() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'overlay';
    document.body.appendChild(this.overlay);
    
    // Create dashboard container
    this.container = document.createElement('div');
    this.container.className = 'monitoring-dashboard';
    
    this.container.innerHTML = `
      <div class="dashboard-header">
        <div class="dashboard-title">GLOBAL AI MONITORING NETWORK</div>
        <div class="dashboard-subtitle">International AI Accord - Treaty Enforcement Configuration</div>
      </div>
      
      <div class="dashboard-instructions">
        As AI Safety Director, you must configure the global monitoring system that will enforce the International AI Accord.
        Select monitoring priorities, set compliance thresholds, and define response protocols.
      </div>
      
      <div class="dashboard-content">
        <!-- Region Monitoring Panel -->
        <div class="dashboard-panel">
          <div class="panel-header">Priority Monitoring Regions</div>
          <div class="panel-description">Select 3 regions for enhanced surveillance (satellite imagery, compute audits, whistleblower networks)</div>
          <div class="region-grid">
            ${this.regions.map(region => `
              <div class="region-card" data-region="${region.id}">
                <div class="region-name">${region.name}</div>
                <div class="region-status status-${region.status}">${region.status.toUpperCase()}</div>
                <div class="region-risk">
                  <div class="risk-label">Risk Score</div>
                  <div class="risk-bar">
                    <div class="risk-fill" style="width: ${region.risk}%"></div>
                  </div>
                  <div class="risk-value">${region.risk}%</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="selection-counter">Selected: <span id="region-count">0</span> / 3</div>
        </div>
        
        <!-- Metrics Panel -->
        <div class="dashboard-panel">
          <div class="panel-header">Monitoring Metrics</div>
          <div class="panel-description">Select 3 primary metrics to track across all signatory nations</div>
          <div class="metrics-grid">
            ${this.metrics.map(metric => `
              <div class="metric-card" data-metric="${metric.id}">
                <div class="metric-name">${metric.name}</div>
                <div class="metric-description">${metric.description}</div>
              </div>
            `).join('')}
          </div>
          <div class="selection-counter">Selected: <span id="metric-count">0</span> / 3</div>
        </div>
        
        <!-- Configuration Panel -->
        <div class="dashboard-panel">
          <div class="panel-header">Compliance Configuration</div>
          <div class="config-grid">
            <div class="config-item">
              <div class="config-label">Compliance Threshold</div>
              <div class="config-description">Minimum compliance score before triggering response protocols</div>
              <input type="range" id="compliance-slider" min="50" max="95" value="85" step="5">
              <div class="slider-value"><span id="compliance-value">85</span>%</div>
            </div>
            
            <div class="config-item">
              <div class="config-label">Violation Response Protocol</div>
              <div class="config-description">Default response when treaty violations are detected</div>
              <div class="protocol-options">
                ${this.protocols.map(protocol => `
                  <button class="protocol-button severity-${protocol.severity}" data-protocol="${protocol.id}">
                    ${protocol.name}
                  </button>
                `).join('')}
              </div>
            </div>
            
            <div class="config-item">
              <div class="config-label">Automatic Enforcement</div>
              <div class="config-description">Allow Consensus-1 to automatically enforce treaty terms without human approval</div>
              <div class="toggle-container">
                <button class="toggle-button" id="auto-enforcement">
                  <span class="toggle-state">DISABLED</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="dashboard-footer">
        <div class="warning-text">
          WARNING: This configuration will define how Consensus-1 monitors and enforces treaty compliance globally.
          Choose carefully - these parameters will shape international AI governance for years to come.
        </div>
        <button class="finalize-button" disabled>FINALIZE CONFIGURATION</button>
      </div>
    `;
    
    document.body.appendChild(this.container);
    
    this.setupEventHandlers();
    this.checkCompletion();
  }
  
  setupEventHandlers() {
    // Region selection
    const regionCards = this.container.querySelectorAll('.region-card');
    regionCards.forEach(card => {
      card.addEventListener('click', () => {
        const regionId = card.dataset.region;
        
        if (this.selectedRegions.has(regionId)) {
          this.selectedRegions.delete(regionId);
          card.classList.remove('selected');
        } else if (this.selectedRegions.size < 3) {
          this.selectedRegions.add(regionId);
          card.classList.add('selected');
        }
        
        document.getElementById('region-count').textContent = this.selectedRegions.size;
        this.checkCompletion();
      });
    });
    
    // Metric selection
    const metricCards = this.container.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
      card.addEventListener('click', () => {
        const metricId = card.dataset.metric;
        
        if (this.selectedMetrics.has(metricId)) {
          this.selectedMetrics.delete(metricId);
          card.classList.remove('selected');
        } else if (this.selectedMetrics.size < 3) {
          this.selectedMetrics.add(metricId);
          card.classList.add('selected');
        }
        
        document.getElementById('metric-count').textContent = this.selectedMetrics.size;
        this.checkCompletion();
      });
    });
    
    // Compliance threshold slider
    const slider = this.container.querySelector('#compliance-slider');
    const valueDisplay = this.container.querySelector('#compliance-value');
    slider.addEventListener('input', (e) => {
      this.complianceThreshold = parseInt(e.target.value);
      valueDisplay.textContent = this.complianceThreshold;
      this.checkCompletion();
    });
    
    // Protocol selection
    const protocolButtons = this.container.querySelectorAll('.protocol-button');
    protocolButtons.forEach(button => {
      button.addEventListener('click', () => {
        protocolButtons.forEach(b => b.classList.remove('selected'));
        button.classList.add('selected');
        this.responseProtocol = button.dataset.protocol;
        this.checkCompletion();
      });
    });
    
    // Auto-enforcement toggle
    const toggleButton = this.container.querySelector('#auto-enforcement');
    toggleButton.addEventListener('click', () => {
      this.autoEnforcement = !this.autoEnforcement;
      toggleButton.classList.toggle('active');
      toggleButton.querySelector('.toggle-state').textContent = 
        this.autoEnforcement ? 'ENABLED' : 'DISABLED';
      this.checkCompletion();
    });
    
    // Finalize button
    const finalizeButton = this.container.querySelector('.finalize-button');
    finalizeButton.addEventListener('click', () => {
      this.finalize();
    });
  }
  
  checkCompletion() {
    const isComplete = 
      this.selectedRegions.size === 3 &&
      this.selectedMetrics.size === 3 &&
      this.responseProtocol !== null;
    
    const finalizeButton = this.container.querySelector('.finalize-button');
    finalizeButton.disabled = !isComplete;
    
    if (isComplete) {
      finalizeButton.classList.add('ready');
    } else {
      finalizeButton.classList.remove('ready');
    }
  }
  
  finalize() {
    // Create configuration summary
    const config = {
      regions: Array.from(this.selectedRegions),
      metrics: Array.from(this.selectedMetrics),
      complianceThreshold: this.complianceThreshold,
      responseProtocol: this.responseProtocol,
      autoEnforcement: this.autoEnforcement
    };
    
    console.log('Monitoring configuration:', config);
    
    // Show confirmation screen
    this.showConfirmation(config);
  }
  
  showConfirmation(config) {
    // Replace dashboard content with confirmation
    this.container.innerHTML = `
      <div class="dashboard-header">
        <div class="dashboard-title">CONFIGURATION COMPLETE</div>
        <div class="dashboard-subtitle">Global AI Monitoring Network - Active</div>
      </div>
      
      <div class="confirmation-content">
        <div class="confirmation-panel">
          <div class="confirmation-icon">✓</div>
          <div class="confirmation-text">
            The Global AI Monitoring Network is now operational.
          </div>
        </div>
        
        <div class="config-summary">
          <div class="summary-section">
            <div class="summary-label">Priority Monitoring Regions:</div>
            <div class="summary-value">${this.getRegionNames(config.regions).join(', ')}</div>
          </div>
          
          <div class="summary-section">
            <div class="summary-label">Primary Metrics:</div>
            <div class="summary-value">${this.getMetricNames(config.metrics).join(', ')}</div>
          </div>
          
          <div class="summary-section">
            <div class="summary-label">Compliance Threshold:</div>
            <div class="summary-value">${config.complianceThreshold}%</div>
          </div>
          
          <div class="summary-section">
            <div class="summary-label">Violation Response:</div>
            <div class="summary-value">${this.getProtocolName(config.responseProtocol)}</div>
          </div>
          
          <div class="summary-section">
            <div class="summary-label">Automatic Enforcement:</div>
            <div class="summary-value ${config.autoEnforcement ? 'warning' : ''}">${config.autoEnforcement ? 'ENABLED' : 'DISABLED'}</div>
          </div>
        </div>
        
        <div class="confirmation-message">
          ${this.getOutcomeMessage(config)}
        </div>
      </div>
      
      <div class="dashboard-footer">
        <button class="continue-button">CONTINUE</button>
      </div>
    `;
    
    // Setup continue button
    const continueButton = this.container.querySelector('.continue-button');
    continueButton.addEventListener('click', () => {
      this.close(config);
    });
  }
  
  getRegionNames(regionIds) {
    return regionIds.map(id => {
      const region = this.regions.find(r => r.id === id);
      return region ? region.name : id;
    });
  }
  
  getMetricNames(metricIds) {
    return metricIds.map(id => {
      const metric = this.metrics.find(m => m.id === id);
      return metric ? metric.name : id;
    });
  }
  
  getProtocolName(protocolId) {
    const protocol = this.protocols.find(p => p.id === protocolId);
    return protocol ? protocol.name : protocolId;
  }
  
  getOutcomeMessage(config) {
    let message = '<p>';
    
    // Check for concerning configurations
    if (config.autoEnforcement && config.responseProtocol === 'intervention') {
      message += 'You have authorized Consensus-1 to automatically conduct technical interventions without human oversight. This grants the AI unprecedented autonomous power over global infrastructure.';
    } else if (config.autoEnforcement) {
      message += 'Automatic enforcement is enabled. Consensus-1 will respond to violations without requiring human approval, though the response level is relatively measured.';
    } else if (config.complianceThreshold < 70) {
      message += 'The low compliance threshold means even minor deviations will trigger responses. This may create friction with signatory nations who feel overly policed.';
    } else if (config.complianceThreshold > 90) {
      message += 'The high compliance threshold provides significant flexibility before enforcement actions occur. This trust-based approach may encourage cooperation, or enable rule-bending.';
    } else {
      message += 'Your configuration balances oversight with flexibility. The monitoring network is active and calibrated for measured responses to treaty violations.';
    }
    
    message += '</p><p>';
    
    // Comment on regions selected
    if (config.regions.includes('russia')) {
      message += 'Russia, already showing violation indicators, will receive enhanced scrutiny.';
    }
    if (config.regions.includes('india')) {
      message += ' India, flagged with warning status, will be closely monitored.';
    }
    if (config.regions.includes('china') && config.regions.includes('us')) {
      message += ' Both superpowers are under enhanced surveillance - a symmetrical approach.';
    }
    
    message += '</p><p>The network is live. Consensus-1 is watching.</p>';
    
    return message;
  }
  
  close(config) {
    this.container.remove();
    this.overlay.remove();
    this.onComplete(config);
  }
}
