// Terminal Log - Syncs with AI Activity Monitor
export class TerminalLog {
  constructor(aiMonitor) {
    this.aiMonitor = aiMonitor;
    this.container = null;
    this.logContainer = null;
    this.diagnosticOverlay = null;
    this.isActive = false;
    this.logEntries = [];
    this.maxEntries = 12;
    this.performanceData = new Map(); // Store performance data for each log entry
    
    // Log prefixes based on activity type
    this.logPrefixes = {
      'Analyzing': '[ANALYSIS]',
      'Processing': '[PROCESS]',
      'Monitoring': '[MONITOR]',
      'Evaluating': '[EVAL]',
      'Scanning': '[SCAN]',
      'Computing': '[COMPUTE]',
      'Optimizing': '[OPTIMIZE]',
      'Indexing': '[INDEX]',
      'Calibrating': '[CALIBRATE]',
      'Synthesizing': '[SYNTH]',
      'Updating': '[UPDATE]',
      'Mapping': '[MAP]',
      'Validating': '[VALIDATE]',
      'Tracking': '[TRACK]',
      'Simulating': '[SIMULATE]'
    };
    
    // Status messages
    this.statusMessages = [
      'OK',
      'COMPLETE',
      'SUCCESS',
      'VERIFIED',
      'NOMINAL'
    ];
  }
  
  initialize() {
    if (this.container) return;
    
    // Create container
    this.container = document.createElement('div');
    this.container.id = 'terminal-log';
    this.container.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 380px;
      max-height: 250px;
      background: linear-gradient(135deg, rgba(0, 20, 40, 0.85), rgba(0, 10, 20, 0.9));
      backdrop-filter: blur(12px);
      border: 1px solid rgba(0, 255, 255, 0.3);
      border-radius: 4px;
      padding: 12px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 9px;
      z-index: 90;
      opacity: 0;
      transition: opacity 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 8px 32px rgba(0, 255, 255, 0.15);
      pointer-events: auto;
    `;
    
    // Create header
    const header = document.createElement('div');
    header.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(0, 255, 255, 0.2);
    `;
    
    header.innerHTML = `
      <span style="color: #0ff; font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.7;">System Terminal</span>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="color: #4caf50; font-size: 8px;">ACTIVE</span>
        <button class="panel-minimize-btn" title="Minimize">_</button>
      </div>
    `;
    
    this.container.appendChild(header);
    
    // Add minimize button handler
    const minimizeBtn = header.querySelector('.panel-minimize-btn');
    minimizeBtn.addEventListener('click', () => this.toggleMinimize());
    
    // Create log container with scrolling
    this.logContainer = document.createElement('div');
    this.logContainer.style.cssText = `
      max-height: 240px;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 255, 255, 0.3) rgba(0, 0, 0, 0.5);
      line-height: 1.6;
    `;
    
    // Custom scrollbar for webkit browsers
    const style = document.createElement('style');
    style.textContent = `
      #terminal-log::-webkit-scrollbar {
        width: 6px;
      }
      
      #terminal-log::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.5);
      }
      
      #terminal-log::-webkit-scrollbar-thumb {
        background: rgba(0, 255, 255, 0.3);
        border-radius: 3px;
      }
      
      #terminal-log::-webkit-scrollbar-thumb:hover {
        background: rgba(0, 255, 255, 0.5);
      }
      
      body.theme-slowdown #terminal-log {
        background: linear-gradient(135deg, rgba(0, 30, 50, 0.85), rgba(0, 20, 40, 0.9));
        border-color: rgba(75, 195, 247, 0.4);
        box-shadow: 0 8px 32px rgba(75, 195, 247, 0.2);
      }
      
      body.theme-race #terminal-log {
        background: linear-gradient(135deg, rgba(40, 0, 0, 0.85), rgba(20, 0, 0, 0.9));
        border-color: rgba(255, 60, 60, 0.4);
        box-shadow: 0 8px 32px rgba(255, 0, 0, 0.2);
      }
      
      .terminal-log-entry {
        margin-bottom: 4px;
        padding: 4px 6px;
        border-left: 2px solid rgba(0, 255, 255, 0.3);
        opacity: 0;
        animation: log-fade-in 0.3s ease forwards;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .terminal-log-entry:hover {
        background: rgba(0, 255, 255, 0.1);
        border-left-color: #0ff;
        transform: translateX(2px);
      }
      
      body.theme-slowdown .terminal-log-entry:hover {
        background: rgba(75, 195, 247, 0.1);
        border-left-color: #4bc3f7;
      }
      
      body.theme-race .terminal-log-entry:hover {
        background: rgba(255, 60, 60, 0.1);
        border-left-color: #ff3c3c;
      }
      
      @keyframes log-fade-in {
        from {
          opacity: 0;
          transform: translateX(-10px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      .log-timestamp {
        color: rgba(255, 255, 255, 0.4);
        font-size: 8px;
        margin-right: 8px;
      }
      
      .log-prefix {
        color: #0ff;
        font-weight: 600;
        margin-right: 8px;
      }
      
      body.theme-slowdown .log-prefix {
        color: #4bc3f7;
      }
      
      body.theme-race .log-prefix {
        color: #ff3c3c;
      }
      
      .log-message {
        color: rgba(255, 255, 255, 0.8);
      }
      
      .log-status {
        color: #4caf50;
        margin-left: 8px;
        font-size: 8px;
      }
      
      .log-status.warning {
        color: #ffd54f;
      }
      
      .log-status.error {
        color: #ff6b6b;
      }
      
      /* Diagnostic Overlay */
      .diagnostic-overlay {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 700px;
        max-height: 80vh;
        background: linear-gradient(135deg, rgba(0, 15, 30, 0.98), rgba(0, 25, 40, 0.99));
        border: 2px solid rgba(0, 255, 255, 0.5);
        border-radius: 8px;
        padding: 24px;
        z-index: 1000;
        opacity: 0;
        animation: diagnostic-appear 0.3s ease forwards;
        overflow-y: auto;
        box-shadow: 0 20px 80px rgba(0, 0, 0, 0.9), 0 0 100px rgba(0, 255, 255, 0.3);
      }
      
      @keyframes diagnostic-appear {
        from {
          opacity: 0;
          transform: translate(-50%, -45%);
        }
        to {
          opacity: 1;
          transform: translate(-50%, -50%);
        }
      }
      
      .diagnostic-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        z-index: 999;
        opacity: 0;
        animation: backdrop-fade-in 0.3s ease forwards;
      }
      
      @keyframes backdrop-fade-in {
        to { opacity: 1; }
      }
      
      body.theme-slowdown .diagnostic-overlay {
        background: linear-gradient(135deg, rgba(0, 25, 45, 0.98), rgba(0, 15, 30, 0.99));
        border-color: rgba(75, 195, 247, 0.5);
        box-shadow: 0 20px 80px rgba(0, 0, 0, 0.9), 0 0 100px rgba(75, 195, 247, 0.3);
      }
      
      body.theme-race .diagnostic-overlay {
        background: linear-gradient(135deg, rgba(30, 0, 0, 0.98), rgba(15, 0, 0, 0.99));
        border-color: rgba(255, 60, 60, 0.5);
        box-shadow: 0 20px 80px rgba(0, 0, 0, 0.9), 0 0 100px rgba(255, 0, 0, 0.3);
      }
      
      .diagnostic-header {
        margin-bottom: 20px;
        padding-bottom: 12px;
        border-bottom: 1px solid rgba(0, 255, 255, 0.3);
      }
      
      .diagnostic-title {
        color: #0ff;
        font-size: 14px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 8px;
      }
      
      body.theme-slowdown .diagnostic-title {
        color: #4bc3f7;
      }
      
      body.theme-race .diagnostic-title {
        color: #ff3c3c;
      }
      
      .diagnostic-subtitle {
        color: rgba(255, 255, 255, 0.6);
        font-size: 10px;
      }
      
      .diagnostic-section {
        margin-bottom: 16px;
      }
      
      .diagnostic-section-title {
        color: rgba(0, 255, 255, 0.8);
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        margin-bottom: 8px;
        letter-spacing: 1px;
      }
      
      .diagnostic-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 12px;
      }
      
      .diagnostic-metric {
        background: rgba(0, 0, 0, 0.3);
        padding: 10px;
        border-radius: 4px;
        border-left: 3px solid rgba(0, 255, 255, 0.5);
      }
      
      .metric-label {
        color: rgba(255, 255, 255, 0.5);
        font-size: 8px;
        text-transform: uppercase;
        margin-bottom: 4px;
        letter-spacing: 1px;
      }
      
      .metric-value {
        color: #0ff;
        font-size: 16px;
        font-weight: 600;
      }
      
      body.theme-slowdown .metric-value {
        color: #4bc3f7;
      }
      
      body.theme-race .metric-value {
        color: #ff3c3c;
      }
      
      .metric-unit {
        color: rgba(255, 255, 255, 0.4);
        font-size: 10px;
        margin-left: 4px;
      }
      
      .diagnostic-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 32px;
        height: 32px;
        background: rgba(255, 60, 60, 0.2);
        border: 1px solid rgba(255, 60, 60, 0.5);
        border-radius: 4px;
        color: #ff3c3c;
        font-size: 18px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      
      .diagnostic-close:hover {
        background: rgba(255, 60, 60, 0.4);
        border-color: #ff3c3c;
      }
      
      /* Minimize Button */
      .panel-minimize-btn {
        background: rgba(0, 255, 255, 0.1);
        border: 1px solid rgba(0, 255, 255, 0.3);
        border-radius: 3px;
        color: #0ff;
        font-size: 14px;
        font-weight: 700;
        width: 20px;
        height: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        padding: 0;
        line-height: 1;
      }
      
      .panel-minimize-btn:hover {
        background: rgba(0, 255, 255, 0.2);
        border-color: #0ff;
      }
      
      body.theme-slowdown .panel-minimize-btn {
        border-color: rgba(75, 195, 247, 0.3);
        color: #4bc3f7;
      }
      
      body.theme-slowdown .panel-minimize-btn:hover {
        background: rgba(75, 195, 247, 0.2);
        border-color: #4bc3f7;
      }
      
      body.theme-race .panel-minimize-btn {
        border-color: rgba(255, 60, 60, 0.3);
        color: #ff3c3c;
      }
      
      body.theme-race .panel-minimize-btn:hover {
        background: rgba(255, 60, 60, 0.2);
        border-color: #ff3c3c;
      }
      
      .panel-minimized .panel-minimize-btn {
        transform: rotate(180deg);
      }
    `;
    document.head.appendChild(style);
    
    this.container.appendChild(this.logContainer);
    document.body.appendChild(this.container);
  }
  
  toggleMinimize() {
    if (!this.container || !this.logContainer) return;
    
    const isMinimized = this.container.classList.contains('panel-minimized');
    
    if (isMinimized) {
      // Restore
      this.container.classList.remove('panel-minimized');
      this.logContainer.style.display = 'block';
      this.container.style.maxHeight = '250px';
    } else {
      // Minimize
      this.container.classList.add('panel-minimized');
      this.logContainer.style.display = 'none';
      this.container.style.maxHeight = 'auto';
    }
  }
  
  start() {
    if (this.isActive) return;
    
    if (!this.container) {
      this.initialize();
    }
    
    this.isActive = true;
    this.container.style.opacity = '1';
    
    // Add initial boot messages
    this.addBootSequence();
    
    // Hook into AI Monitor activity additions
    this.hookIntoAIMonitor();
  }
  
  stop() {
    if (!this.isActive) return;
    
    this.isActive = false;
    
    if (this.container) {
      this.container.style.opacity = '0';
      setTimeout(() => {
        if (this.container && this.container.parentElement) {
          this.container.remove();
          this.container = null;
          this.logContainer = null;
        }
      }, 500);
    }
  }
  
  addBootSequence() {
    const bootMessages = [
      { prefix: '[SYSTEM]', message: 'Terminal interface initialized', status: 'OK' },
      { prefix: '[SYSTEM]', message: 'Loading AI monitoring protocols', status: 'OK' },
      { prefix: '[SYSTEM]', message: 'Establishing secure connection', status: 'OK' },
      { prefix: '[SYSTEM]', message: 'Ready for operation', status: 'COMPLETE' }
    ];
    
    bootMessages.forEach((msg, index) => {
      setTimeout(() => {
        this.addLog(msg.prefix, msg.message, msg.status);
      }, index * 300);
    });
  }
  
  hookIntoAIMonitor() {
    if (!this.aiMonitor) return;
    
    // Override the AI Monitor's addActivity method to sync with terminal
    const originalAddActivity = this.aiMonitor.addActivity.bind(this.aiMonitor);
    
    this.aiMonitor.addActivity = () => {
      // Call original method
      originalAddActivity();
      
      // Get the last activity that was added
      if (this.aiMonitor.activityList && this.aiMonitor.activityList.lastChild) {
        const lastActivity = this.aiMonitor.activityList.lastChild;
        const activityText = lastActivity.querySelector('div').textContent.replace('...', '');
        
        // Generate log entry for this activity
        this.logActivityStart(activityText);
        
        // Get the duration from the progress bar animation
        const progressBar = lastActivity.querySelector('.activity-progress');
        if (progressBar) {
          const duration = parseFloat(progressBar.style.animation.match(/(\d+)ms/)?.[1] || 3000);
          
          // Log completion after duration
          setTimeout(() => {
            this.logActivityComplete(activityText);
          }, duration);
        }
      }
    };
  }
  
  logActivityStart(activityText) {
    if (!this.isActive) return;
    
    // Extract prefix from activity text
    const firstWord = activityText.split(' ')[0];
    const prefix = this.logPrefixes[firstWord] || '[TASK]';
    
    this.addLog(prefix, activityText.toLowerCase(), 'START');
  }
  
  logActivityComplete(activityText) {
    if (!this.isActive) return;
    
    const firstWord = activityText.split(' ')[0];
    const prefix = this.logPrefixes[firstWord] || '[TASK]';
    
    // Random status message
    const status = this.statusMessages[Math.floor(Math.random() * this.statusMessages.length)];
    
    // Occasionally add warnings or additional info
    let message = activityText.toLowerCase();
    if (Math.random() < 0.1) {
      message += ' | anomalies detected';
      this.addLog(prefix, message, 'WARNING', 'warning');
    } else {
      this.addLog(prefix, message, status);
    }
  }
  
  addLog(prefix, message, status, statusClass = '') {
    if (!this.logContainer) return;
    
    // Remove oldest entry if at max
    if (this.logEntries.length >= this.maxEntries) {
      const oldest = this.logContainer.firstChild;
      if (oldest) {
        oldest.style.opacity = '0';
        setTimeout(() => {
          if (oldest.parentElement) {
            oldest.remove();
          }
        }, 300);
      }
      this.logEntries.shift();
    }
    
    // Generate timestamp
    const timestamp = this.getTimestamp();
    
    // Generate performance data for this log entry
    const entryId = `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const perfData = this.generatePerformanceData(prefix, message, status);
    this.performanceData.set(entryId, perfData);
    
    // Create log entry
    const logEntry = document.createElement('div');
    logEntry.className = 'terminal-log-entry';
    logEntry.dataset.entryId = entryId;
    
    logEntry.innerHTML = `
      <span class="log-timestamp">${timestamp}</span>
      <span class="log-prefix">${prefix}</span>
      <span class="log-message">${message}</span>
      <span class="log-status ${statusClass}">[${status}]</span>
    `;
    
    // Add click handler to show diagnostics
    logEntry.addEventListener('click', () => {
      this.showDiagnosticOverlay(entryId, timestamp, prefix, message, status);
    });
    
    this.logContainer.appendChild(logEntry);
    this.logEntries.push({ timestamp, prefix, message, status, entryId });
    
    // Auto-scroll to bottom
    this.logContainer.scrollTop = this.logContainer.scrollHeight;
  }
  
  generatePerformanceData(prefix, message, status) {
    // Generate realistic-looking performance metrics
    const baseLatency = 15 + Math.random() * 85; // 15-100ms
    const cpuUsage = 30 + Math.random() * 50; // 30-80%
    const memoryUsage = 200 + Math.random() * 600; // 200-800MB
    const throughput = 100 + Math.random() * 400; // 100-500 ops/s
    const errorRate = Math.random() < 0.1 ? Math.random() * 5 : 0; // 0-5% or 0
    
    return {
      latency: baseLatency.toFixed(2),
      cpuUsage: cpuUsage.toFixed(1),
      memoryUsage: memoryUsage.toFixed(0),
      throughput: throughput.toFixed(0),
      errorRate: errorRate.toFixed(2),
      threads: Math.floor(4 + Math.random() * 8), // 4-12 threads
      queueDepth: Math.floor(Math.random() * 50), // 0-50 items
      cacheHitRate: (85 + Math.random() * 14).toFixed(1), // 85-99%
      networkIO: (Math.random() * 10).toFixed(2), // 0-10 MB/s
      diskIO: (Math.random() * 50).toFixed(2) // 0-50 MB/s
    };
  }
  
  showDiagnosticOverlay(entryId, timestamp, prefix, message, status) {
    // Close any existing overlay
    this.closeDiagnosticOverlay();
    
    const perfData = this.performanceData.get(entryId);
    if (!perfData) return;
    
    // Create backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'diagnostic-backdrop';
    backdrop.addEventListener('click', () => this.closeDiagnosticOverlay());
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'diagnostic-overlay';
    overlay.id = 'diagnostic-overlay';
    
    overlay.innerHTML = `
      <button class="diagnostic-close" onclick="document.getElementById('diagnostic-overlay').closest('.diagnostic-backdrop').click()">×</button>
      
      <div class="diagnostic-header">
        <div class="diagnostic-title">Task Diagnostic Report</div>
        <div class="diagnostic-subtitle">${timestamp} ${prefix} ${message}</div>
      </div>
      
      <div class="diagnostic-section">
        <div class="diagnostic-section-title">Performance Metrics</div>
        <div class="diagnostic-grid">
          <div class="diagnostic-metric">
            <div class="metric-label">Latency</div>
            <div class="metric-value">${perfData.latency}<span class="metric-unit">ms</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">CPU Usage</div>
            <div class="metric-value">${perfData.cpuUsage}<span class="metric-unit">%</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Memory</div>
            <div class="metric-value">${perfData.memoryUsage}<span class="metric-unit">MB</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Throughput</div>
            <div class="metric-value">${perfData.throughput}<span class="metric-unit">ops/s</span></div>
          </div>
        </div>
      </div>
      
      <div class="diagnostic-section">
        <div class="diagnostic-section-title">Resource Utilization</div>
        <div class="diagnostic-grid">
          <div class="diagnostic-metric">
            <div class="metric-label">Active Threads</div>
            <div class="metric-value">${perfData.threads}</div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Queue Depth</div>
            <div class="metric-value">${perfData.queueDepth}<span class="metric-unit">items</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Cache Hit Rate</div>
            <div class="metric-value">${perfData.cacheHitRate}<span class="metric-unit">%</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Error Rate</div>
            <div class="metric-value">${perfData.errorRate}<span class="metric-unit">%</span></div>
          </div>
        </div>
      </div>
      
      <div class="diagnostic-section">
        <div class="diagnostic-section-title">I/O Statistics</div>
        <div class="diagnostic-grid">
          <div class="diagnostic-metric">
            <div class="metric-label">Network I/O</div>
            <div class="metric-value">${perfData.networkIO}<span class="metric-unit">MB/s</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Disk I/O</div>
            <div class="metric-value">${perfData.diskIO}<span class="metric-unit">MB/s</span></div>
          </div>
          <div class="diagnostic-metric">
            <div class="metric-label">Status</div>
            <div class="metric-value" style="font-size: 12px;">${status}</div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(backdrop);
    backdrop.appendChild(overlay);
    
    this.diagnosticOverlay = { backdrop, overlay };
  }
  
  closeDiagnosticOverlay() {
    if (this.diagnosticOverlay) {
      const { backdrop } = this.diagnosticOverlay;
      if (backdrop && backdrop.parentElement) {
        backdrop.style.opacity = '0';
        setTimeout(() => {
          if (backdrop.parentElement) {
            backdrop.remove();
          }
        }, 300);
      }
      this.diagnosticOverlay = null;
    }
  }
  
  getTimestamp() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }
  
  dispose() {
    this.stop();
  }
}
