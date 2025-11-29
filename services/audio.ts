
let audioCtx: AudioContext | null = null;

const getCtx = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
};

const playOsc = (freq: number, type: OscillatorType, duration: number, startTime: number = 0, vol: number = 0.1) => {
  const ctx = getCtx();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
  
  gain.gain.setValueAtTime(vol, ctx.currentTime + startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(ctx.currentTime + startTime);
  osc.stop(ctx.currentTime + startTime + duration);
};

export const playClick = () => {
  // Sharp, high-pitched mechanical click
  playOsc(1200, 'square', 0.05, 0, 0.05);
};

export const playHover = () => {
  // Very subtle high tick
  playOsc(2000, 'sine', 0.01, 0, 0.02);
};

export const playUpload = () => {
  // Windows-ish "Ding" / Rising chime
  playOsc(523.25, 'sine', 0.3, 0, 0.1);     // C5
  playOsc(659.25, 'sine', 0.3, 0.08, 0.1);  // E5
  playOsc(783.99, 'sine', 0.5, 0.16, 0.1);  // G5
};

export const playMagic = () => {
  // Magical sparkly rising sound for AI analysis
  const notes = [880, 1174, 1318, 1760, 2093]; // A5, D6, E6, A6, C7
  notes.forEach((freq, i) => {
    playOsc(freq, 'triangle', 0.15, i * 0.06, 0.05);
  });
};

export const playProcess = () => {
  // 56k Modem-ish connection noise
  const ctx = getCtx();
  if (ctx.state === 'suspended') ctx.resume();
  
  for(let i=0; i<6; i++) {
      playOsc(800 + Math.random()*800, 'sawtooth', 0.05, i*0.06, 0.03);
  }
};

export const playSuccess = () => {
  // Victory Fanfare
  const start = 0;
  playOsc(523.25, 'square', 0.1, start, 0.1);
  playOsc(523.25, 'square', 0.1, start + 0.1, 0.1);
  playOsc(523.25, 'square', 0.1, start + 0.2, 0.1);
  playOsc(783.99, 'square', 0.6, start + 0.3, 0.1); // G5
};

export const playError = () => {
    // Low buzzer
    playOsc(150, 'sawtooth', 0.4, 0, 0.1);
    playOsc(140, 'sawtooth', 0.4, 0.1, 0.1);
};
