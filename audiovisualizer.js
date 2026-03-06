// Audio Visualizer - Frequency-reactive visualization for neural-link sequences
export class AudioVisualizer {
  constructor(audioElement) {
    this.audioElement = audioElement;
    this.canvas = null;
    this.ctx = null;
    this.analyser = null;
    this.dataArray = null;
    this.bufferLength = 0;
    this.animationId = null;
    this.isActive = false;
    this.audioContext = null;
    this.source = null;
    
    // Visual parameters
    this.barCount = 64;
    this.barWidth = 4;
    this.barGap = 2;
    this.baseColor = { r: 0, g: 255, b: 255 }; // Cyan
    this.accentColor = { r: 255, g: 0, b: 255 }; // Magenta
    this.glowIntensity = 0.8;
    
    // Animation state
    this.time = 0;
    this.smoothedData = new Array(this.barCount).fill(0);
    this.peakData = new Array(this.barCount).fill(0);
    this.peakDecay = 0.95;
  }
  
  initialize() {
    if (this.audioContext) return; // Already initialized
    
    try {
      // Create audio context
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create analyser
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.8;
      
      this.bufferLength = this.analyser.frequencyBinCount;
      this.dataArray = new Uint8Array(this.bufferLength);
      
      // Connect audio source to analyser
      this.source = this.audioContext.createMediaElementSource(this.audioElement);
      this.source.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);
      
      console.log('Audio visualizer initialized');
    } catch (err) {
      console.error('Failed to initialize audio visualizer:', err);
    }
  }
  
  createCanvas() {
    // Create canvas element
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'audio-visualizer';
    this.canvas.style.position = 'fixed';
    this.canvas.style.bottom = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '120px';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '150';
    this.canvas.style.opacity = '0';
    this.canvas.style.transition = 'opacity 1s ease-in-out';
    
    // Set canvas resolution
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = 120 * dpr;
    
    this.ctx = this.canvas.getContext('2d');
    this.ctx.scale(dpr, dpr);
    
    document.body.appendChild(this.canvas);
    
    // Fade in
    setTimeout(() => {
      this.canvas.style.opacity = '0.9';
    }, 100);
  }
  
  start() {
    if (this.isActive) return;
    
    // Initialize audio context if needed
    if (!this.audioContext) {
      this.initialize();
    }
    
    // Resume audio context if suspended
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    
    // Create canvas if needed
    if (!this.canvas) {
      this.createCanvas();
    }
    
    this.isActive = true;
    this.animate();
  }
  
  stop() {
    this.isActive = false;
    
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    // Fade out and remove canvas
    if (this.canvas) {
      this.canvas.style.opacity = '0';
      setTimeout(() => {
        if (this.canvas && this.canvas.parentElement) {
          this.canvas.remove();
          this.canvas = null;
          this.ctx = null;
        }
      }, 1000);
    }
  }
  
  animate() {
    if (!this.isActive) return;
    
    this.animationId = requestAnimationFrame(() => this.animate());
    
    if (!this.analyser || !this.ctx) return;
    
    // Get frequency data
    this.analyser.getByteFrequencyData(this.dataArray);
    
    // Clear canvas
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    this.ctx.clearRect(0, 0, width, height);
    
    // Calculate bar positions
    const totalWidth = this.barCount * (this.barWidth + this.barGap);
    const startX = (width - totalWidth) / 2;
    
    // Draw visualizer
    this.time += 0.05;
    
    for (let i = 0; i < this.barCount; i++) {
      // Sample frequency data (focus on mid-range frequencies for music)
      const dataIndex = Math.floor((i / this.barCount) * (this.bufferLength * 0.5));
      const value = this.dataArray[dataIndex] / 255;
      
      // Smooth the data
      this.smoothedData[i] = this.smoothedData[i] * 0.8 + value * 0.2;
      
      // Track peaks
      if (this.smoothedData[i] > this.peakData[i]) {
        this.peakData[i] = this.smoothedData[i];
      } else {
        this.peakData[i] *= this.peakDecay;
      }
      
      // Calculate bar height
      const barHeight = this.smoothedData[i] * height * 0.8;
      const peakHeight = this.peakData[i] * height * 0.8;
      
      // Calculate position
      const x = startX + i * (this.barWidth + this.barGap);
      const y = height - barHeight;
      
      // Color gradient based on frequency and amplitude
      const hue = (i / this.barCount) * 60 + 180; // Cyan to Blue range
      const saturation = 100;
      const lightness = 50 + this.smoothedData[i] * 30;
      
      // Draw bar with glow
      this.ctx.save();
      
      // Glow effect
      this.ctx.shadowBlur = 15 * this.smoothedData[i];
      this.ctx.shadowColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      
      // Main bar
      this.ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      this.ctx.fillRect(x, y, this.barWidth, barHeight);
      
      // Peak indicator
      if (this.peakData[i] > 0.1) {
        this.ctx.fillStyle = `hsla(${hue}, 100%, 80%, 0.8)`;
        this.ctx.fillRect(x, height - peakHeight - 2, this.barWidth, 2);
      }
      
      // Reflection (subtle)
      const gradient = this.ctx.createLinearGradient(x, height, x, height + 30);
      gradient.addColorStop(0, `hsla(${hue}, ${saturation}%, ${lightness}%, 0.3)`);
      gradient.addColorStop(1, `hsla(${hue}, ${saturation}%, ${lightness}%, 0)`);
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(x, height, this.barWidth, 30);
      
      this.ctx.restore();
    }
    
    // Draw waveform overlay
    this.drawWaveform();
  }
  
  drawWaveform() {
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    
    // Get time domain data for waveform
    const waveformData = new Uint8Array(this.analyser.fftSize);
    this.analyser.getByteTimeDomainData(waveformData);
    
    this.ctx.save();
    this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
    this.ctx.lineWidth = 2;
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = 'rgba(0, 255, 255, 0.5)';
    
    this.ctx.beginPath();
    
    const sliceWidth = width / waveformData.length;
    let x = 0;
    
    for (let i = 0; i < waveformData.length; i++) {
      const v = waveformData[i] / 128.0;
      const y = (v * height) / 4 + height / 2;
      
      if (i === 0) {
        this.ctx.moveTo(x, y);
      } else {
        this.ctx.lineTo(x, y);
      }
      
      x += sliceWidth;
    }
    
    this.ctx.stroke();
    this.ctx.restore();
  }
  
  // Alternative circular visualizer style
  drawCircularVisualizer() {
    if (!this.analyser || !this.ctx) return;
    
    const width = this.canvas.width / (window.devicePixelRatio || 1);
    const height = this.canvas.height / (window.devicePixelRatio || 1);
    
    this.analyser.getByteFrequencyData(this.dataArray);
    
    this.ctx.clearRect(0, 0, width, height);
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.25;
    
    this.time += 0.02;
    
    for (let i = 0; i < this.barCount; i++) {
      const dataIndex = Math.floor((i / this.barCount) * (this.bufferLength * 0.5));
      const value = this.dataArray[dataIndex] / 255;
      
      // Smooth the data
      this.smoothedData[i] = this.smoothedData[i] * 0.85 + value * 0.15;
      
      const angle = (i / this.barCount) * Math.PI * 2 + this.time;
      const barLength = this.smoothedData[i] * 40;
      
      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle) * (radius + barLength);
      const y2 = centerY + Math.sin(angle) * (radius + barLength);
      
      const hue = (i / this.barCount) * 60 + 180;
      const saturation = 100;
      const lightness = 50 + this.smoothedData[i] * 30;
      
      this.ctx.save();
      this.ctx.strokeStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      this.ctx.lineWidth = 3;
      this.ctx.shadowBlur = 10 * this.smoothedData[i];
      this.ctx.shadowColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
      
      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.stroke();
      
      this.ctx.restore();
    }
    
    // Draw center circle
    this.ctx.save();
    this.ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
    this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
    this.ctx.lineWidth = 2;
    this.ctx.shadowBlur = 15;
    this.ctx.shadowColor = 'rgba(0, 255, 255, 0.8)';
    
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.stroke();
    
    this.ctx.restore();
  }
  
  setStyle(style) {
    this.style = style; // 'bars' or 'circular'
  }
  
  dispose() {
    this.stop();
    
    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }
    
    if (this.analyser) {
      this.analyser.disconnect();
      this.analyser = null;
    }
    
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}
