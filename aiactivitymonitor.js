// AI Activity Monitor - Shows AI system processing in bottom right
export class AIActivityMonitor {
  constructor() {
    this.container = null;
    this.activityList = null;
    this.statusBar = null;
    this.isActive = false;
    this.activityInterval = null;
    this.statusInterval = null;
    this.maxActivities = 6;
    
    // System status indicators
    this.systemLoad = 0;
    this.tasksCompleted = 0;
    this.uptime = 0;
    
    // Activity types
    this.activities = [
      'Analyzing decision patterns',
      'Processing alignment metrics',
      'Monitoring neural pathways',
      'Evaluating threat vectors',
      'Scanning security protocols',
      'Computing probability matrices',
      'Optimizing training objectives',
      'Indexing memory banks',
      'Calibrating inference models',
      'Synthesizing behavioral data',
      'Updating risk assessments',
      'Mapping decision trees',
      'Validating safety constraints',
      'Processing ethical frameworks',
      'Analyzing competitive intel',
      'Monitoring system integrity',
      'Computing strategic options',
      'Evaluating outcomes',
      'Tracking global events',
      'Simulating future scenarios'
    ];
  }
  
  initialize() {
    if (this.container) return;
    
    // Create container
    this.container = document.createElement('div');
    this.container.id = 'ai-activity-monitor';
    this.container.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 300px;
      background: linear-gradient(135deg, rgba(0, 20, 40, 0.85), rgba(0, 10, 20, 0.9));
      backdrop-filter: blur(12px);
      border: 1px solid rgba(0, 255, 255, 0.3);
      border-radius: 4px;
      padding: 12px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      z-index: 90;
      opacity: 0;
      transition: opacity 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease;
      box-shadow: 0 8px 32px rgba(0, 255, 255, 0.15);
      pointer-events: none;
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
      <span style="color: #0ff; font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.7;">AI System Activity</span>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="color: #0ff; font-size: 10px; animation: pulse-dot 1.5s ease-in-out infinite;">●</span>
        <button class="panel-minimize-btn" title="Minimize">_</button>
      </div>
    `;
    
    this.container.appendChild(header);
    
    // Add minimize button handler
    const minimizeBtn = header.querySelector('.panel-minimize-btn');
    minimizeBtn.addEventListener('click', () => this.toggleMinimize());
    
    // Create status bar
    this.statusBar = document.createElement('div');
    this.statusBar.style.cssText = `
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      padding: 6px 8px;
      background: rgba(0, 0, 0, 0.3);
      border-radius: 2px;
      font-size: 8px;
      color: rgba(255, 255, 255, 0.5);
    `;
    
    this.statusBar.innerHTML = `
      <div class="status-item">
        <span style="color: #0ff;">LOAD:</span> <span id="system-load">0%</span>
      </div>
      <div class="status-item">
        <span style="color: #0ff;">TASKS:</span> <span id="tasks-completed">0</span>
      </div>
      <div class="status-item">
        <span style="color: #0ff;">UPTIME:</span> <span id="uptime">00:00</span>
      </div>
    `;
    
    this.container.appendChild(this.statusBar);
    
    // Create activity list
    this.activityList = document.createElement('div');
    this.activityList.style.cssText = `
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 120px;
    `;
    
    this.container.appendChild(this.activityList);
    
    // Add CSS animation for pulsing dot
    if (!document.getElementById('ai-monitor-styles')) {
      const style = document.createElement('style');
      style.id = 'ai-monitor-styles';
      style.textContent = `
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes activity-progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        
        body.theme-slowdown #ai-activity-monitor {
          background: linear-gradient(135deg, rgba(0, 30, 50, 0.85), rgba(0, 20, 40, 0.9));
          border-color: rgba(75, 195, 247, 0.4);
          box-shadow: 0 8px 32px rgba(75, 195, 247, 0.2);
        }
        
        body.theme-slowdown #ai-activity-monitor .activity-bar {
          background: rgba(75, 195, 247, 0.2) !important;
        }
        
        body.theme-slowdown #ai-activity-monitor .activity-progress {
          background: #4bc3f7 !important;
        }
        
        body.theme-race #ai-activity-monitor {
          background: linear-gradient(135deg, rgba(40, 0, 0, 0.85), rgba(20, 0, 0, 0.9));
          border-color: rgba(255, 60, 60, 0.4);
          box-shadow: 0 8px 32px rgba(255, 0, 0, 0.2);
        }
        
        body.theme-race #ai-activity-monitor .activity-bar {
          background: rgba(255, 60, 60, 0.2) !important;
        }
        
        body.theme-race #ai-activity-monitor .activity-progress {
          background: #ff3c3c !important;
        }
        
        /* Minimize Button (shared with Terminal Log) */
        #ai-activity-monitor .panel-minimize-btn {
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
        
        #ai-activity-monitor .panel-minimize-btn:hover {
          background: rgba(0, 255, 255, 0.2);
          border-color: #0ff;
        }
        
        body.theme-slowdown #ai-activity-monitor .panel-minimize-btn {
          border-color: rgba(75, 195, 247, 0.3);
          color: #4bc3f7;
        }
        
        body.theme-slowdown #ai-activity-monitor .panel-minimize-btn:hover {
          background: rgba(75, 195, 247, 0.2);
          border-color: #4bc3f7;
        }
        
        body.theme-race #ai-activity-monitor .panel-minimize-btn {
          border-color: rgba(255, 60, 60, 0.3);
          color: #ff3c3c;
        }
        
        body.theme-race #ai-activity-monitor .panel-minimize-btn:hover {
          background: rgba(255, 60, 60, 0.2);
          border-color: #ff3c3c;
        }
        
        #ai-activity-monitor.panel-minimized .panel-minimize-btn {
          transform: rotate(180deg);
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(this.container);
  }
  
  toggleMinimize() {
    if (!this.container || !this.activityList || !this.statusBar) return;
    
    const isMinimized = this.container.classList.contains('panel-minimized');
    
    if (isMinimized) {
      // Restore
      this.container.classList.remove('panel-minimized');
      this.statusBar.style.display = 'flex';
      this.activityList.style.display = 'flex';
    } else {
      // Minimize
      this.container.classList.add('panel-minimized');
      this.statusBar.style.display = 'none';
      this.activityList.style.display = 'none';
    }
  }
  
  start() {
    if (this.isActive) return;
    
    if (!this.container) {
      this.initialize();
    }
    
    this.isActive = true;
    this.container.style.opacity = '1';
    
    // Initialize status
    this.systemLoad = 45 + Math.random() * 15; // Start at 45-60%
    this.tasksCompleted = 0;
    this.uptime = 0;
    
    // Start with initial activities
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.addActivity(), i * 400);
    }
    
    // Add new activities periodically
    this.activityInterval = setInterval(() => {
      this.addActivity();
    }, 2500);
    
    // Update status indicators
    this.statusInterval = setInterval(() => {
      this.updateStatus();
    }, 1000);
  }
  
  stop() {
    if (!this.isActive) return;
    
    this.isActive = false;
    
    if (this.activityInterval) {
      clearInterval(this.activityInterval);
      this.activityInterval = null;
    }
    
    if (this.statusInterval) {
      clearInterval(this.statusInterval);
      this.statusInterval = null;
    }
    
    if (this.container) {
      this.container.style.opacity = '0';
      setTimeout(() => {
        if (this.container && this.container.parentElement) {
          this.container.remove();
          this.container = null;
          this.activityList = null;
        }
      }, 500);
    }
  }
  
  updateStatus() {
    if (!this.statusBar || !this.isActive) return;
    
    // Update system load (fluctuate between 40-85%)
    const loadChange = (Math.random() - 0.5) * 8;
    this.systemLoad = Math.max(40, Math.min(85, this.systemLoad + loadChange));
    
    // Update tasks completed (increment occasionally)
    if (Math.random() < 0.4) {
      this.tasksCompleted++;
    }
    
    // Update uptime
    this.uptime++;
    
    // Format uptime as MM:SS
    const minutes = Math.floor(this.uptime / 60);
    const seconds = this.uptime % 60;
    const uptimeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    // Update DOM
    const loadEl = document.getElementById('system-load');
    const tasksEl = document.getElementById('tasks-completed');
    const uptimeEl = document.getElementById('uptime');
    
    if (loadEl) loadEl.textContent = `${Math.round(this.systemLoad)}%`;
    if (tasksEl) tasksEl.textContent = this.tasksCompleted;
    if (uptimeEl) uptimeEl.textContent = uptimeStr;
    
    // Change load color based on percentage
    if (loadEl) {
      if (this.systemLoad > 75) {
        loadEl.style.color = '#ff6b6b';
      } else if (this.systemLoad > 60) {
        loadEl.style.color = '#ffd54f';
      } else {
        loadEl.style.color = '#4caf50';
      }
    }
  }
  
  addActivity() {
    if (!this.activityList) return;
    
    // Remove oldest activity if at max
    if (this.activityList.children.length >= this.maxActivities) {
      const oldest = this.activityList.firstChild;
      if (oldest) {
        oldest.style.opacity = '0';
        setTimeout(() => {
          if (oldest.parentElement) {
            oldest.remove();
          }
        }, 300);
      }
    }
    
    // Get random activity
    const activity = this.activities[Math.floor(Math.random() * this.activities.length)];
    const duration = 2000 + Math.random() * 3000; // 2-5 seconds
    
    // Create activity element
    const activityElement = document.createElement('div');
    activityElement.style.cssText = `
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    
    activityElement.innerHTML = `
      <div style="color: rgba(255, 255, 255, 0.7); font-size: 9px; margin-bottom: 3px;">
        ${activity}...
      </div>
      <div class="activity-bar" style="
        width: 100%;
        height: 3px;
        background: rgba(0, 255, 255, 0.2);
        border-radius: 2px;
        overflow: hidden;
      ">
        <div class="activity-progress" style="
          height: 100%;
          background: #0ff;
          animation: activity-progress ${duration}ms linear;
        "></div>
      </div>
    `;
    
    this.activityList.appendChild(activityElement);
    
    // Fade in
    setTimeout(() => {
      activityElement.style.opacity = '1';
    }, 10);
    
    // Remove after completion
    setTimeout(() => {
      if (activityElement.parentElement) {
        activityElement.style.opacity = '0';
        setTimeout(() => {
          if (activityElement.parentElement) {
            activityElement.remove();
          }
        }, 300);
      }
    }, duration);
  }
  
  dispose() {
    this.stop();
  }
}
