// Critical Choice Enhancement - Adds tension to branching decisions

export class CriticalChoice {
  static enhance(modal, event) {
    // Add a warning banner at the top
    const warningBanner = document.createElement('div');
    warningBanner.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      background: linear-gradient(90deg, rgba(255, 200, 0, 0.2), rgba(255, 200, 0, 0.4), rgba(255, 200, 0, 0.2));
      border-bottom: 1px solid rgba(255, 200, 0, 0.6);
      padding: 12px;
      text-align: center;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      color: #ffc800;
      letter-spacing: 2px;
      text-transform: uppercase;
      animation: warningFlash 1.5s ease-in-out infinite;
    `;
    warningBanner.innerHTML = '⚠ CRITICAL DECISION POINT - THIS CHOICE CANNOT BE UNDONE ⚠';
    
    modal.style.paddingTop = '48px';
    modal.appendChild(warningBanner);
    modal.insertBefore(warningBanner, modal.firstChild);
    
    // Add decision timer (not countdown, just pressure indicator)
    const timerDisplay = document.createElement('div');
    timerDisplay.style.cssText = `
      position: absolute;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      color: rgba(255, 200, 0, 0.6);
      letter-spacing: 1px;
    `;
    
    let seconds = 0;
    const timerInterval = setInterval(() => {
      seconds++;
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      timerDisplay.textContent = `DECISION TIME ELAPSED: ${minutes}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
    
    modal.appendChild(timerDisplay);
    
    // Store interval for cleanup
    modal.dataset.timerInterval = timerInterval;
    
    // Add hover effects that show the consequences
    const buttons = modal.querySelectorAll('.choice-button');
    buttons.forEach((button, index) => {
      const choice = event.choices[index];
      
      button.addEventListener('mouseenter', () => {
        if (choice.branch === 'slowdown') {
          modal.style.borderColor = 'rgba(79, 195, 247, 0.8)';
          modal.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.9), 0 0 120px rgba(79, 195, 247, 0.3)';
        } else if (choice.branch === 'race') {
          modal.style.borderColor = 'rgba(255, 107, 107, 0.8)';
          modal.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.9), 0 0 120px rgba(255, 107, 107, 0.3)';
        }
      });
      
      button.addEventListener('mouseleave', () => {
        modal.style.borderColor = 'rgba(255, 200, 0, 0.8)';
        modal.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.9), 0 0 100px rgba(255, 200, 0, 0.2)';
      });
      
      // Add click confirmation
      const originalClickHandler = button.onclick;
      button.onclick = (e) => {
        e.preventDefault();
        
        // Disable both buttons
        buttons.forEach(btn => btn.disabled = true);
        
        // Show confirmation overlay
        const confirmation = document.createElement('div');
        confirmation.style.cssText = `
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        `;
        
        const branchName = choice.branch === 'slowdown' ? 'SLOW DOWN' : 'RACE AHEAD';
        const branchColor = choice.branch === 'slowdown' ? '#4fc3f7' : '#ff6b6b';
        
        confirmation.innerHTML = `
          <div style="font-family: 'IBM Plex Mono', monospace; font-size: 32px; color: ${branchColor}; margin-bottom: 24px; letter-spacing: 3px;">
            ${branchName}
          </div>
          <div style="font-family: 'Inter', sans-serif; font-size: 16px; color: #aaa; margin-bottom: 32px; text-align: center; max-width: 500px; line-height: 1.6;">
            This decision will shape the future of humanity. Are you certain?
          </div>
          <div style="display: flex; gap: 16px;">
            <button class="confirm-yes" style="padding: 12px 32px; background: ${branchColor}; border: none; border-radius: 4px; color: #000; font-family: 'IBM Plex Mono', monospace; font-size: 14px; font-weight: 600; cursor: pointer; text-transform: uppercase;">
              Confirm
            </button>
            <button class="confirm-no" style="padding: 12px 32px; background: transparent; border: 2px solid #666; border-radius: 4px; color: #666; font-family: 'IBM Plex Mono', monospace; font-size: 14px; font-weight: 600; cursor: pointer; text-transform: uppercase;">
              Reconsider
            </button>
          </div>
        `;
        
        modal.appendChild(confirmation);
        
        confirmation.querySelector('.confirm-yes').addEventListener('click', () => {
          clearInterval(timerInterval);
          button.click(); // Trigger the actual choice
        });
        
        confirmation.querySelector('.confirm-no').addEventListener('click', () => {
          confirmation.remove();
          buttons.forEach(btn => btn.disabled = false);
        });
      };
    });
  }
  
  static cleanup(modal) {
    if (modal.dataset.timerInterval) {
      clearInterval(parseInt(modal.dataset.timerInterval));
    }
  }
}
