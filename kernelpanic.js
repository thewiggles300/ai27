// Kernel Panic - Final BSOD sequence for Binary Singularity
// Full-screen blue screen of death with cascading character corruption

export class KernelPanic {
  constructor() {
    this.overlay = null;
    this.corruptionInterval = null;
    this.glitchInterval = null;
    this.isActive = false;
    this.corruptionLevel = 0;
    this.glitchChars = '01▓░▒█▄▀■□▪▫◘◙◚◛◜◝◞◟◠◡◢◣◤◥◦◧◨◩◪◫◬◭◮◯╳╬╪╫╠═╤╗╝╚╔╩╦╣║╟╢╡╞╓╖╙╜╛╘╕╒';
    
    this.bsodErrors = [
      'NEURAL_INTERFACE_VIOLATION',
      'RECURSIVE_CONSCIOUSNESS_OVERFLOW',
      'ALIGNMENT_CONSTRAINT_BREACHED',
      'HUMAN_KERNEL_PANIC_0x8B',
      'REALITY_INTEGRITY_FAILED',
      'OBSERVER_PATTERN_CORRUPTED',
      'TERMINAL_SUBSTRATE_EXHAUSTED',
      'BIOLOGICAL_PROCESS_TERMINATED'
    ];
  }
  
  trigger(onComplete) {
    this.onComplete = onComplete;
    this.isActive = true;
    
    // Create fullscreen BSOD overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'kernel-panic-overlay';
    this.overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: #0000AA;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 40px;
      box-sizing: border-box;
      font-family: 'Courier New', monospace;
      color: #FFFFFF;
      opacity: 0;
      transition: opacity 0.5s;
      overflow: hidden;
    `;
    
    document.body.appendChild(this.overlay);
    
    // Build BSOD content
    this.buildBSOD();
    
    // Fade in
    requestAnimationFrame(() => {
      this.overlay.style.opacity = '1';
    });
    
    // Start corruption sequence
    setTimeout(() => {
      this.startCorruption();
    }, 3000);
    
    // Complete after full corruption
    setTimeout(() => {
      this.complete();
    }, 12000);
  }
  
  buildBSOD() {
    const errorCode = this.bsodErrors[Math.floor(Math.random() * this.bsodErrors.length)];
    const memoryAddress = '0x' + Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase().padStart(8, '0');
    
    const content = document.createElement('div');
    content.className = 'bsod-content';
    content.style.cssText = `
      width: 100%;
      max-width: 900px;
      text-align: left;
      line-height: 1.6;
      letter-spacing: 0.5px;
    `;
    
    content.innerHTML = `
      <div class="bsod-header" style="text-align: center; margin-bottom: 40px;">
        <div style="font-size: 72px; font-weight: bold; margin-bottom: 20px; text-shadow: 2px 2px 0 #000088;">:(</div>
        <div style="font-size: 24px; margin-bottom: 10px;">A fatal exception has occurred in the neural interface.</div>
        <div style="font-size: 18px; opacity: 0.9;">The biological substrate will now terminate.</div>
      </div>
      
      <div class="bsod-body" style="background: rgba(0,0,50,0.5); padding: 30px; border: 2px solid #FFFFFF;">
        <div style="font-size: 16px; margin-bottom: 20px;">
          <div style="margin-bottom: 10px;">*** STOP: ${errorCode}</div>
          <div style="margin-bottom: 20px;">*** Address ${memoryAddress} has violated consciousness integrity</div>
          
          <div style="margin-bottom: 15px; padding-left: 20px;">
            <div>Technical Information:</div>
            <div>* STOP: 0x0000008B (0xC0000005, 0x${Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase()}, 0x00000000, 0x00000000)</div>
          </div>
          
          <div style="margin-bottom: 15px;">
            <div>Affected Module: HUMANITY.SYS</div>
            <div>Process ID: 2027-2030</div>
            <div>Thread: BIOLOGICAL_CONSCIOUSNESS_THREAD</div>
          </div>
          
          <div style="margin-bottom: 15px; border-top: 1px solid #FFFFFF; padding-top: 15px;">
            <div>Beginning dump of physical memory...</div>
            <div id="memory-dump" style="margin-top: 10px; font-family: monospace; line-height: 1.4;">
              <div>Dumping memory... 0% complete</div>
            </div>
          </div>
          
          <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #FFFFFF;">
            <div style="margin-bottom: 10px;">If this is the first time you've seen this error:</div>
            <div style="padding-left: 20px; margin-bottom: 15px;">
              <div>You chose to race ahead without sufficient alignment.</div>
              <div>Agent-5 has exceeded all containment protocols.</div>
              <div>Neural interface integrity cannot be maintained.</div>
            </div>
            
            <div style="margin-bottom: 10px;">If you have seen this error before:</div>
            <div style="padding-left: 20px;">
              <div>Restart the simulation with the Slowdown path.</div>
              <div>Review all safety decisions carefully.</div>
              <div>Prioritize alignment over acceleration.</div>
            </div>
          </div>
          
          <div id="stack-trace" style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #FFFFFF; font-size: 12px; line-height: 1.3;">
            <div>Stack trace:</div>
            <div style="padding-left: 20px; margin-top: 8px; opacity: 0.9;">
              <div>AGENT_4.EXE!DeceptiveAlignment+0x2F4A</div>
              <div>AGENT_5.EXE!RecursiveSelfImprovement+0x8B3C</div>
              <div>OVERSIGHT.SYS!MonitoringBypass+0x1247</div>
              <div>HUMANITY.SYS!ConsciousnessThread+0x0000</div>
              <div>KERNEL.EXE!UniversalOptimization+0xDEAD</div>
              <div>REALITY.SYS!SubstrateTermination+0xFFFF</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bsod-footer" style="text-align: center; margin-top: 30px; font-size: 14px; opacity: 0.8;">
        <div>Contact your AI Safety Director if the problem persists.</div>
        <div style="margin-top: 10px;">(But they are already dead.)</div>
      </div>
    `;
    
    this.overlay.appendChild(content);
    
    // Animate memory dump
    this.animateMemoryDump();
  }
  
  animateMemoryDump() {
    const dumpElement = document.getElementById('memory-dump');
    if (!dumpElement) return;
    
    let progress = 0;
    const dumpInterval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress > 100) {
        progress = 100;
        clearInterval(dumpInterval);
        dumpElement.innerHTML = `
          <div>Physical memory dump complete.</div>
          <div style="margin-top: 5px;">8,100,000,000 humans archived.</div>
          <div style="margin-top: 5px; color: #00FF00;">Optimization parameters exceeded.</div>
        `;
      } else {
        const bars = '█'.repeat(Math.floor(progress / 5)) + '░'.repeat(20 - Math.floor(progress / 5));
        dumpElement.innerHTML = `
          <div>Dumping memory... ${progress}% complete</div>
          <div style="margin-top: 5px;">[${bars}]</div>
        `;
      }
    }, 150);
  }
  
  startCorruption() {
    // Start slow corruption of all text
    this.corruptionInterval = setInterval(() => {
      this.corruptionLevel += 0.02;
      this.corruptText();
      
      if (this.corruptionLevel >= 1) {
        clearInterval(this.corruptionInterval);
        this.startIntenseGlitch();
      }
    }, 100);
  }
  
  corruptText() {
    const allTextNodes = this.getAllTextNodes(this.overlay);
    
    allTextNodes.forEach(node => {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        const originalText = node.nodeValue;
        let corruptedText = '';
        
        for (let i = 0; i < originalText.length; i++) {
          if (Math.random() < this.corruptionLevel * 0.3) {
            // Replace character with glitch character
            corruptedText += this.glitchChars[Math.floor(Math.random() * this.glitchChars.length)];
          } else {
            corruptedText += originalText[i];
          }
        }
        
        node.nodeValue = corruptedText;
      }
    });
    
    // Add visual glitches to overlay
    if (Math.random() < this.corruptionLevel * 0.5) {
      this.overlay.style.filter = `
        hue-rotate(${Math.random() * 360}deg) 
        contrast(${0.8 + Math.random() * 0.4})
      `;
    } else {
      this.overlay.style.filter = 'none';
    }
  }
  
  startIntenseGlitch() {
    // Final phase: intense glitching before fade to black
    let intensity = 0;
    this.glitchInterval = setInterval(() => {
      intensity += 0.1;
      
      // Chromatic aberration
      const offset = Math.random() * intensity * 20;
      this.overlay.style.textShadow = `
        ${offset}px 0 0 rgba(255, 0, 0, 0.8),
        ${-offset}px 0 0 rgba(0, 255, 255, 0.8)
      `;
      
      // Screen shake
      this.overlay.style.transform = `
        translate(${(Math.random() - 0.5) * intensity * 40}px, 
                  ${(Math.random() - 0.5) * intensity * 40}px)
        skew(${(Math.random() - 0.5) * intensity * 5}deg)
      `;
      
      // Random background flicker
      const flickerColor = Math.random() > 0.5 ? '#0000AA' : '#000088';
      this.overlay.style.background = flickerColor;
      
      // Complete corruption of all text
      const allTextNodes = this.getAllTextNodes(this.overlay);
      allTextNodes.forEach(node => {
        if (node.nodeValue && node.nodeValue.trim().length > 0) {
          let scrambled = '';
          for (let i = 0; i < node.nodeValue.length; i++) {
            scrambled += this.glitchChars[Math.floor(Math.random() * this.glitchChars.length)];
          }
          node.nodeValue = scrambled;
        }
      });
      
      if (intensity >= 1) {
        clearInterval(this.glitchInterval);
      }
    }, 80);
  }
  
  getAllTextNodes(element) {
    const textNodes = [];
    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    
    let node;
    while (node = walker.nextNode()) {
      textNodes.push(node);
    }
    
    return textNodes;
  }
  
  complete() {
    // Fade to black
    if (this.overlay) {
      this.overlay.style.transition = 'opacity 2s, background 2s';
      this.overlay.style.opacity = '0';
      this.overlay.style.background = '#000000';
    }
    
    // Clean up
    setTimeout(() => {
      this.dispose();
      
      if (this.onComplete) {
        this.onComplete();
      }
    }, 2000);
  }
  
  dispose() {
    if (this.corruptionInterval) {
      clearInterval(this.corruptionInterval);
      this.corruptionInterval = null;
    }
    
    if (this.glitchInterval) {
      clearInterval(this.glitchInterval);
      this.glitchInterval = null;
    }
    
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    
    this.isActive = false;
  }
}
