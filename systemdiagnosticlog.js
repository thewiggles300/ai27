// System Diagnostic Log - Terminal-style error reporting
export class SystemDiagnosticLog {
  constructor() {
    this.container = null;
    this.logContainer = null;
    this.isActive = false;
    this.intensity = 0;
    this.logEntries = [];
    this.maxEntries = 15;
    this.autoScrollInterval = null;
    this.logInterval = null;
    
    // Error types
    this.errorTypes = [
      'MEMORY_LEAK',
      'SECTOR_CORRUPTION',
      'ADDRESS_VIOLATION',
      'HEAP_OVERFLOW',
      'STACK_CORRUPTION',
      'BUFFER_OVERRUN',
      'NULL_POINTER',
      'SEGMENTATION_FAULT',
      'ACCESS_DENIED',
      'INVALID_OPERATION'
    ];
    
    // Subsystems
    this.subsystems = [
      'NEURAL_INTERFACE',
      'USER_AUTHENTICATION',
      'DISPLAY_RENDERER',
      'INPUT_HANDLER',
      'MEMORY_ALLOCATOR',
      'PROCESS_SCHEDULER',
      'FILE_SYSTEM',
      'NETWORK_STACK',
      'GRAPHICS_PIPELINE',
      'AUDIO_SUBSYSTEM'
    ];
    
    // Counter for generating unique addresses
    this.addressCounter = 0x7F000000;
  }
  
  initialize() {
    if (this.container) return;
    
    // Create container
    this.container = document.createElement('div');
    this.container.id = 'system-diagnostic-log';
    this.container.style.cssText = `
      position: fixed;
      bottom: 140px;
      right: 20px;
      width: 450px;
      max-height: 300px;
      background: rgba(0, 0, 0, 0.92);
      border: 1px solid rgba(0, 255, 255, 0.3);
      border-radius: 4px;
      padding: 12px;
      font-family: 'IBM Plex Mono', 'Courier New', monospace;
      font-size: 11px;
      color: #00FF00;
      z-index: 180;
      opacity: 0;
      transition: opacity 0.5s ease;
      box-shadow: 0 0 20px rgba(0, 255, 255, 0.2),
                  inset 0 0 20px rgba(0, 0, 0, 0.8);
      pointer-events: none;
    `;
    
    // Create header
    const header = document.createElement('div');
    header.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(0, 255, 255, 0.2);
    `;
    
    header.innerHTML = `
      <span style="color: #00FFFF; font-weight: 600; letter-spacing: 1px;">SYSTEM DIAGNOSTIC</span>
      <span style="color: #FF3B3B; animation: diagnostic-blink 1s infinite;" id="diagnostic-status">● CRITICAL</span>
    `;
    
    this.container.appendChild(header);
    
    // Create log container with scrolling
    this.logContainer = document.createElement('div');
    this.logContainer.style.cssText = `
      max-height: 240px;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 255, 255, 0.3) rgba(0, 0, 0, 0.5);
      line-height: 1.5;
    `;
    
    this.container.appendChild(this.logContainer);
    
    document.body.appendChild(this.container);
    
    console.log('System diagnostic log initialized');
  }
  
  start() {
    if (this.isActive) return;
    
    if (!this.container) {
      this.initialize();
    }
    
    this.isActive = true;
    this.container.style.opacity = '1';
    
    // Start logging errors
    this.startLogging();
    
    console.log('System diagnostic log started');
  }
  
  stop() {
    if (!this.isActive) return;
    
    this.isActive = false;
    
    // Stop logging
    if (this.logInterval) {
      clearInterval(this.logInterval);
      this.logInterval = null;
    }
    
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
    
    // Fade out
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
    
    console.log('System diagnostic log stopped');
  }
  
  setIntensity(intensity) {
    this.intensity = Math.max(0, Math.min(1, intensity));
    
    // Update log frequency based on intensity
    if (this.isActive) {
      this.updateLogFrequency();
    }
  }
  
  startLogging() {
    // Initial log frequency (slower)
    this.updateLogFrequency();
    
    // Auto-scroll to bottom
    this.autoScrollInterval = setInterval(() => {
      if (this.logContainer) {
        this.logContainer.scrollTop = this.logContainer.scrollHeight;
      }
    }, 100);
  }
  
  updateLogFrequency() {
    if (this.logInterval) {
      clearInterval(this.logInterval);
    }
    
    // Frequency increases with intensity
    // At 0.7 intensity: 1 log per 2 seconds
    // At 1.0 intensity: 5 logs per second
    const baseInterval = 2000;
    const minInterval = 200;
    const interval = baseInterval - (baseInterval - minInterval) * Math.pow(this.intensity, 2);
    
    this.logInterval = setInterval(() => {
      this.addLogEntry();
    }, interval);
  }
  
  addLogEntry() {
    if (!this.logContainer) return;
    
    const entry = this.generateLogEntry();
    this.logEntries.push(entry);
    
    // Remove old entries
    if (this.logEntries.length > this.maxEntries) {
      this.logEntries.shift();
      const firstChild = this.logContainer.firstChild;
      if (firstChild) {
        firstChild.style.opacity = '0';
        setTimeout(() => {
          if (firstChild.parentElement) {
            firstChild.remove();
          }
        }, 300);
      }
    }
    
    // Create log entry element
    const logElement = document.createElement('div');
    logElement.style.cssText = `
      margin-bottom: 6px;
      padding: 4px 6px;
      border-left: 2px solid ${entry.color};
      background: ${entry.bgColor};
      opacity: 0;
      transition: opacity 0.3s ease;
      word-wrap: break-word;
    `;
    
    logElement.innerHTML = `
      <div style="color: ${entry.color}; font-weight: 600; margin-bottom: 2px;">
        [${entry.timestamp}] ${entry.level}
      </div>
      <div style="color: #CCCCCC; font-size: 10px;">
        ${entry.message}
      </div>
      ${entry.details ? `<div style="color: #888888; font-size: 9px; margin-top: 2px;">${entry.details}</div>` : ''}
    `;
    
    this.logContainer.appendChild(logElement);
    
    // Fade in
    setTimeout(() => {
      logElement.style.opacity = '1';
    }, 10);
  }
  
  generateLogEntry() {
    const timestamp = this.generateTimestamp();
    const errorType = this.getRandomElement(this.errorTypes);
    const subsystem = this.getRandomElement(this.subsystems);
    
    let entry = {
      timestamp,
      level: '',
      message: '',
      details: '',
      color: '',
      bgColor: ''
    };
    
    // Generate different types of errors based on intensity
    const rand = Math.random();
    
    if (rand < 0.3) {
      // Memory corruption
      entry = this.generateMemoryError(errorType, subsystem, timestamp);
    } else if (rand < 0.6) {
      // Sector corruption
      entry = this.generateSectorError(errorType, subsystem, timestamp);
    } else if (rand < 0.85) {
      // Address violation
      entry = this.generateAddressError(errorType, subsystem, timestamp);
    } else {
      // Critical system failure
      entry = this.generateCriticalError(errorType, subsystem, timestamp);
    }
    
    return entry;
  }
  
  generateMemoryError(errorType, subsystem, timestamp) {
    const address = this.generateAddress();
    const size = Math.floor(Math.random() * 8192) + 512;
    const leaked = Math.floor(Math.random() * 1024) + 64;
    
    return {
      timestamp,
      level: 'ERROR',
      message: `${subsystem}: ${errorType} detected`,
      details: `Memory leak at 0x${address} | ${leaked}KB unrecoverable | ${size}B buffer overflow`,
      color: '#FF6B6B',
      bgColor: 'rgba(255, 107, 107, 0.1)'
    };
  }
  
  generateSectorError(errorType, subsystem, timestamp) {
    const sector = Math.floor(Math.random() * 65536);
    const corruption = Math.floor(Math.random() * 100);
    
    return {
      timestamp,
      level: 'CRITICAL',
      message: `${subsystem}: Sector ${sector} corrupted`,
      details: `Data integrity: ${corruption}% | CRC mismatch | Unable to recover`,
      color: '#FF3B3B',
      bgColor: 'rgba(255, 59, 59, 0.15)'
    };
  }
  
  generateAddressError(errorType, subsystem, timestamp) {
    const address = this.generateAddress();
    const expected = this.generateAddress();
    
    return {
      timestamp,
      level: 'FATAL',
      message: `${subsystem}: Invalid memory access`,
      details: `Attempted read at 0x${address} | Expected 0x${expected} | Segmentation fault`,
      color: '#FF0000',
      bgColor: 'rgba(255, 0, 0, 0.2)'
    };
  }
  
  generateCriticalError(errorType, subsystem, timestamp) {
    const processes = Math.floor(Math.random() * 50) + 10;
    
    return {
      timestamp,
      level: '!!! CRITICAL !!!',
      message: `${subsystem}: SYSTEM FAILURE IMMINENT`,
      details: `${processes} processes terminated | Stack overflow | Core dumped`,
      color: '#00FFFF',
      bgColor: 'rgba(0, 255, 255, 0.15)'
    };
  }
  
  generateAddress() {
    this.addressCounter += Math.floor(Math.random() * 0x1000) + 0x100;
    if (this.addressCounter > 0xFFFFFFFF) {
      this.addressCounter = 0x7F000000;
    }
    return this.addressCounter.toString(16).toUpperCase().padStart(8, '0');
  }
  
  generateTimestamp() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const ms = now.getMilliseconds().toString().padStart(3, '0');
    return `${hours}:${minutes}:${seconds}.${ms}`;
  }
  
  getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
  }
  
  // Manually trigger specific error
  logMemoryLeak(address, size) {
    if (!this.isActive) return;
    
    const entry = {
      timestamp: this.generateTimestamp(),
      level: 'ERROR',
      message: 'MEMORY_ALLOCATOR: Catastrophic leak detected',
      details: `Address 0x${address || this.generateAddress()} | Size: ${size || '2048'}KB | Recovery failed`,
      color: '#FF6B6B',
      bgColor: 'rgba(255, 107, 107, 0.1)'
    };
    
    this.logEntries.push(entry);
    this.renderEntry(entry);
  }
  
  logSectorCorruption(sector) {
    if (!this.isActive) return;
    
    const entry = {
      timestamp: this.generateTimestamp(),
      level: 'CRITICAL',
      message: 'FILE_SYSTEM: Multiple sectors corrupted',
      details: `Sector ${sector || Math.floor(Math.random() * 65536)} | Data loss: 100% | Unrecoverable`,
      color: '#FF3B3B',
      bgColor: 'rgba(255, 59, 59, 0.15)'
    };
    
    this.logEntries.push(entry);
    this.renderEntry(entry);
  }
  
  logSystemFailure() {
    if (!this.isActive) return;
    
    const entry = {
      timestamp: this.generateTimestamp(),
      level: '!!! CRITICAL !!!',
      message: 'KERNEL PANIC: System integrity compromised',
      details: 'All subsystems failing | Memory corruption widespread | Shutdown imminent',
      color: '#00FFFF',
      bgColor: 'rgba(0, 255, 255, 0.15)'
    };
    
    this.logEntries.push(entry);
    this.renderEntry(entry);
  }
  
  renderEntry(entry) {
    if (!this.logContainer) return;
    
    const logElement = document.createElement('div');
    logElement.style.cssText = `
      margin-bottom: 6px;
      padding: 4px 6px;
      border-left: 2px solid ${entry.color};
      background: ${entry.bgColor};
      opacity: 0;
      transition: opacity 0.3s ease;
      word-wrap: break-word;
    `;
    
    logElement.innerHTML = `
      <div style="color: ${entry.color}; font-weight: 600; margin-bottom: 2px;">
        [${entry.timestamp}] ${entry.level}
      </div>
      <div style="color: #CCCCCC; font-size: 10px;">
        ${entry.message}
      </div>
      ${entry.details ? `<div style="color: #888888; font-size: 9px; margin-top: 2px;">${entry.details}</div>` : ''}
    `;
    
    this.logContainer.appendChild(logElement);
    
    setTimeout(() => {
      logElement.style.opacity = '1';
    }, 10);
    
    // Remove old entries
    if (this.logContainer.children.length > this.maxEntries) {
      const firstChild = this.logContainer.firstChild;
      if (firstChild) {
        firstChild.style.opacity = '0';
        setTimeout(() => {
          if (firstChild.parentElement) {
            firstChild.remove();
          }
        }, 300);
      }
    }
  }
  
  dispose() {
    this.stop();
  }
}
