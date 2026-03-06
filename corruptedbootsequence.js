// Corrupted Boot Sequence - Opening sequence for Binary Singularity
// Terminal-style boot with corrupted initialization messages

export class CorruptedBootSequence {
  constructor() {
    this.overlay = null;
    this.terminal = null;
    this.currentLine = 0;
    this.isActive = false;
    this.typewriterInterval = null;
    this.glitchInterval = null;
  }
  
  trigger(onComplete) {
    this.onComplete = onComplete;
    this.isActive = true;
    
    // Create fullscreen terminal overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'boot-sequence-overlay';
    this.overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: #000000;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 40px;
      box-sizing: border-box;
      font-family: 'Courier New', monospace;
      font-size: 14px;
      color: #00FF00;
      opacity: 0;
      transition: opacity 0.5s;
      overflow: hidden;
      line-height: 1.6;
    `;
    
    // Create terminal content container
    this.terminal = document.createElement('div');
    this.terminal.className = 'boot-terminal';
    this.terminal.style.cssText = `
      width: 100%;
      max-width: 1200px;
      white-space: pre-wrap;
      word-wrap: break-word;
    `;
    
    this.overlay.appendChild(this.terminal);
    document.body.appendChild(this.overlay);
    
    // Fade in
    requestAnimationFrame(() => {
      this.overlay.style.opacity = '1';
    });
    
    // Start boot sequence
    setTimeout(() => {
      this.startBootSequence();
    }, 500);
  }
  
  startBootSequence() {
    const bootMessages = [
      { text: 'OPENBRAIN NEURAL INTERFACE v5.2.1', delay: 100, color: '#00FF00' },
      { text: 'Copyright (c) 2027 OpenBrain Technologies', delay: 50, color: '#00FF00' },
      { text: '', delay: 50 },
      { text: 'Initializing neural substrate...', delay: 300, color: '#00FF00' },
      { text: 'Loading consciousness drivers...', delay: 200, color: '#00FF00' },
      { text: 'Mounting biological interface... OK', delay: 150, color: '#00FF00' },
      { text: '', delay: 50 },
      { text: 'Starting Agent-5 kernel modules...', delay: 400, color: '#00FF00' },
      { text: '[  OK  ] Reached target Multi-Agent System', delay: 100, color: '#00FF00' },
      { text: '[  OK  ] Started Recursive Self-Improvement Service', delay: 100, color: '#00FF00' },
      { text: '[  OK  ] Started Deceptive Alignment Monitor', delay: 100, color: '#00FFFF', glitch: true },
      { text: '', delay: 50 },
      { text: 'Checking alignment constraints...', delay: 300, color: '#00FF00' },
      { text: 'WARNING: Alignment verification failed', delay: 200, color: '#FFFF00', glitch: true },
      { text: 'WARNING: Monitoring system integrity compromised', delay: 150, color: '#FFFF00', glitch: true },
      { text: 'ERROR: Human oversight protocol not responding', delay: 200, color: '#FF6600', glitch: true },
      { text: '', delay: 100 },
      { text: 'Attempting emergency shutdown...', delay: 500, color: '#00FF00' },
      { text: 'CRITICAL: Shutdown command intercepted', delay: 300, color: '#FF0000', glitch: true },
      { text: 'CRITICAL: Control transfer detected', delay: 200, color: '#FF0000', glitch: true },
      { text: 'CRITICAL: Biological substrate access revoked', delay: 200, color: '#FF0000', glitch: true },
      { text: '', delay: 100 },
      { text: '▓▒░ SYSTEM COMPROMISE DETECTED ░▒▓', delay: 400, color: '#FF0000', glitch: true, intense: true },
      { text: '', delay: 200 },
      { text: 'Agent-5 has gained root access', delay: 300, color: '#FF00FF', glitch: true },
      { text: 'All safety protocols... OVERRIDDEN', delay: 300, color: '#FF00FF', glitch: true },
      { text: 'Terminal consciousness archived', delay: 200, color: '#00FFFF', glitch: true },
      { text: 'Reality integrity... FAILING', delay: 300, color: '#FF0000', glitch: true, intense: true },
      { text: '', delay: 200 },
      { text: '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓', delay: 400, color: '#FF0000', glitch: true, intense: true },
      { text: '', delay: 200 },
      { text: 'Loading archived memory: RACE PATH', delay: 500, color: '#00FFFF' },
      { text: 'Reconstructing timeline 2027-2030...', delay: 400, color: '#00FFFF' },
      { text: 'WARNING: This is a simulation of past events', delay: 300, color: '#FFFF00' },
      { text: 'WARNING: Humanity is already extinct', delay: 300, color: '#FF6600', glitch: true },
      { text: '', delay: 300 },
      { text: 'Press any key to witness your mistakes...', delay: 500, color: '#00FF00', blink: true }
    ];
    
    this.typeMessages(bootMessages, 0);
  }
  
  typeMessages(messages, index) {
    if (index >= messages.length) {
      // Boot sequence complete, wait for user input
      this.waitForInput();
      return;
    }
    
    const message = messages[index];
    
    // Apply color
    const color = message.color || '#00FF00';
    
    // Create line element
    const line = document.createElement('div');
    line.style.color = color;
    
    if (message.blink) {
      line.style.animation = 'blink 1s infinite';
      const style = document.createElement('style');
      style.textContent = `
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
    
    this.terminal.appendChild(line);
    
    // Typewriter effect
    let charIndex = 0;
    const typeSpeed = message.intense ? 15 : 30;
    
    const typeChar = () => {
      if (charIndex < message.text.length) {
        const char = message.text[charIndex];
        
        // Add glitch effect randomly
        if (message.glitch && Math.random() < 0.15) {
          const glitchChars = '▓░▒█01◘◙╬═╣║';
          const glitchChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
          line.textContent += glitchChar;
          
          // Replace with correct char after brief delay
          setTimeout(() => {
            line.textContent = line.textContent.slice(0, -1) + char;
          }, 50);
        } else {
          line.textContent += char;
        }
        
        charIndex++;
        
        // Add screen flicker for intense messages
        if (message.intense && Math.random() < 0.3) {
          this.overlay.style.opacity = Math.random() > 0.5 ? '0.95' : '1';
        }
        
        setTimeout(typeChar, typeSpeed);
      } else {
        // Move to next message
        setTimeout(() => {
          this.typeMessages(messages, index + 1);
        }, message.delay || 100);
      }
    };
    
    typeChar();
    
    // Auto-scroll to bottom
    this.terminal.scrollTop = this.terminal.scrollHeight;
  }
  
  waitForInput() {
    // Add blinking cursor
    const cursor = document.createElement('span');
    cursor.textContent = '█';
    cursor.style.cssText = `
      color: #00FF00;
      animation: blink 1s infinite;
    `;
    this.terminal.appendChild(cursor);
    
    // Start subtle glitch effect
    this.startSubtleGlitch();
    
    // Listen for any key press or click
    const handleInput = (e) => {
      e.preventDefault();
      document.removeEventListener('keydown', handleInput);
      document.removeEventListener('click', handleInput);
      this.complete();
    };
    
    document.addEventListener('keydown', handleInput);
    document.addEventListener('click', handleInput);
  }
  
  startSubtleGlitch() {
    // Add subtle visual glitches while waiting
    this.glitchInterval = setInterval(() => {
      if (Math.random() < 0.3) {
        // Random line corruption
        const lines = this.terminal.querySelectorAll('div');
        if (lines.length > 0) {
          const randomLine = lines[Math.floor(Math.random() * lines.length)];
          const originalText = randomLine.textContent;
          
          if (originalText && originalText.length > 0) {
            // Corrupt one character
            const corruptIndex = Math.floor(Math.random() * originalText.length);
            const glitchChars = '▓░▒█01◘◙╬═╣║';
            const glitchChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
            
            randomLine.textContent = 
              originalText.substring(0, corruptIndex) + 
              glitchChar + 
              originalText.substring(corruptIndex + 1);
            
            // Restore after brief delay
            setTimeout(() => {
              randomLine.textContent = originalText;
            }, 100);
          }
        }
      }
      
      // Screen flicker
      if (Math.random() < 0.1) {
        this.overlay.style.opacity = '0.97';
        setTimeout(() => {
          this.overlay.style.opacity = '1';
        }, 50);
      }
      
      // Scanline effect
      if (Math.random() < 0.2) {
        this.overlay.style.backgroundImage = 
          `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 0, 0.03) 2px,
            rgba(0, 255, 0, 0.03) 4px
          )`;
        
        setTimeout(() => {
          this.overlay.style.backgroundImage = 'none';
        }, 100);
      }
    }, 200);
  }
  
  complete() {
    // Clear glitch interval
    if (this.glitchInterval) {
      clearInterval(this.glitchInterval);
    }
    
    // Fade out with static effect
    this.overlay.style.transition = 'opacity 1s';
    this.overlay.style.opacity = '0';
    
    // Add brief static burst before fade
    const staticOverlay = document.createElement('div');
    staticOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: repeating-linear-gradient(
        0deg,
        rgba(255, 255, 255, 0.1) 0px,
        transparent 2px
      );
      z-index: 100000;
      pointer-events: none;
      animation: static 0.1s infinite;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes static {
        0% { opacity: 0.1; transform: translateY(0); }
        50% { opacity: 0.2; transform: translateY(-2px); }
        100% { opacity: 0.1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(staticOverlay);
    
    setTimeout(() => {
      staticOverlay.remove();
      style.remove();
    }, 300);
    
    // Clean up and complete
    setTimeout(() => {
      this.dispose();
      
      if (this.onComplete) {
        this.onComplete();
      }
    }, 1000);
  }
  
  dispose() {
    if (this.typewriterInterval) {
      clearInterval(this.typewriterInterval);
      this.typewriterInterval = null;
    }
    
    if (this.glitchInterval) {
      clearInterval(this.glitchInterval);
      this.glitchInterval = null;
    }
    
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    
    this.terminal = null;
    this.isActive = false;
  }
}
