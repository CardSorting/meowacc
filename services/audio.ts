
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let delayNode: DelayNode | null = null;
let delayGain: GainNode | null = null;

const getCtx = (): AudioContext => {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error('AudioContext is not supported in this browser');
    }
    audioCtx = new AudioContextClass();
    
    // Master Volume
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.3;
    masterGain.connect(audioCtx.destination);

    // Global Delay Line (Echo) for Magical Effects
    delayNode = audioCtx.createDelay();
    delayNode.delayTime.value = 0.25; // 250ms echo
    
    delayGain = audioCtx.createGain();
    delayGain.gain.value = 0.3; // Feedback amount
    
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2000; // Dampen echoes for warmth

    // Routing: Input -> Delay -> Filter -> Feedback -> Delay
    delayNode.connect(delayGain);
    delayGain.connect(filter);
    filter.connect(delayNode);
    
    // Wet Mix to Master
    delayNode.connect(masterGain);
  }
  return audioCtx;
};

// Helper: Play an enveloped tone with optional layering
const playTone = (
  freq: number, 
  type: OscillatorType, 
  duration: number, 
  startTime: number = 0, 
  vol: number = 1.0,
  attack: number = 0.01,
  decay: number = 0.1,
  useEcho: boolean = false
) => {
  const ctx = getCtx();
  if (!masterGain) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  
  const t = ctx.currentTime + startTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  
  // Envelope ADSR-ish
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration + decay);
  
  osc.connect(gain);
  gain.connect(masterGain);
  
  if (useEcho && delayNode) {
    const send = ctx.createGain();
    send.gain.value = 0.5;
    gain.connect(send);
    send.connect(delayNode);
  }
  
  osc.start(t);
  osc.stop(t + duration + decay + 0.1);
  
  return { osc, gain };
};

export const playClick = () => {
  // A bespoke "Thock" sound - distinct, tactile, satisfying
  const ctx = getCtx();
  if (!masterGain) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const t = ctx.currentTime;

  // 1. The Body (Sine drop)
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(600, t);
  osc.frequency.exponentialRampToValueAtTime(100, t + 0.08);
  gain.gain.setValueAtTime(0.4, t);
  gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t);
  osc.stop(t + 0.1);

  // 2. The Click (High transient)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(3000, t);
  gain2.gain.setValueAtTime(0.1, t);
  gain2.gain.exponentialRampToValueAtTime(0.01, t + 0.03);
  osc2.connect(gain2);
  gain2.connect(masterGain);
  osc2.start(t);
  osc2.stop(t + 0.05);
};

export const playHover = () => {
  // Subtle, airy "blip"
  playTone(2000, 'sine', 0.01, 0, 0.05, 0.005, 0.03);
};

export const playUpload = () => {
  // "Insert Cartridge" + Tech Chime
  const ctx = getCtx();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const t = ctx.currentTime;

  // Mechanical slide up
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(110, t);
  osc.frequency.linearRampToValueAtTime(440, t + 0.2);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.1, t + 0.1);
  gain.gain.linearRampToValueAtTime(0, t + 0.3);
  osc.connect(gain);
  gain.connect(masterGain!);
  osc.start(t);
  osc.stop(t + 0.4);
  
  // Confirmation Ding
  playTone(1760, 'sine', 0.4, 0.25, 0.2, 0.01, 0.5, true);
};

export const playMagic = () => {
  // Magical, holographic sparkle arpeggio with delay
  // Pentatonic scale rising: C5, D5, E5, G5, A5, C6
  const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
  
  scale.forEach((freq, i) => {
    // Staggered starts
    playTone(freq, 'sine', 0.1, i * 0.07, 0.1, 0.01, 0.3, true);
    // Add a subtle high harmonic
    playTone(freq * 2, 'triangle', 0.05, i * 0.07, 0.02, 0.01, 0.1, true);
  });
  
  // Final high sparkle
  playTone(2093, 'sine', 0.8, 0.5, 0.15, 0.01, 1.0, true);
};

export const playProcess = () => {
  // "Computing" texture - random binary bleeps
  const count = 10;
  const speed = 0.07;
  for(let i=0; i<count; i++) {
      const isHigh = Math.random() > 0.5;
      const freq = isHigh ? 1200 : 800; // Binary-ish sounding
      // Random slight detune for analog feel
      const detune = Math.random() * 50; 
      playTone(freq + detune, 'square', 0.03, i * speed, 0.04, 0.005, 0.03);
  }
};

export const playSuccess = () => {
  // "Item Acquired!" Victory Fanfare
  const start = 0;
  
  // Bright Major Chord Arpeggio (C Major)
  playTone(523.25, 'triangle', 0.1, start, 0.15);         // C5
  playTone(659.25, 'triangle', 0.1, start + 0.1, 0.15);   // E5
  playTone(783.99, 'triangle', 0.1, start + 0.2, 0.15);   // G5
  
  // The 'Tada!' Chord
  playTone(523.25, 'sine', 1.5, start + 0.35, 0.2, 0.05, 1.5, true); // C5
  playTone(1046.50, 'sine', 1.5, start + 0.35, 0.1, 0.05, 1.5, true); // C6
  playTone(1318.51, 'triangle', 1.0, start + 0.35, 0.1, 0.05, 1.0, true); // E6
};

export const playError = () => {
    // "Bonk" / Glitch / Access Denied
    const ctx = getCtx();
    if (!masterGain) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const t = ctx.currentTime;
    
    // Low Sawtooth Drop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.linearRampToValueAtTime(50, t + 0.3);
    
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.35);
};
