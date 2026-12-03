// Procedural atmospheric synthesizer using standard Web Audio API
export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private primaryGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private oscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private isMuted: boolean = true;
  private scrollIntensity: number = 0;
  private lastScrollTime: number = Date.now();
  private static readonly STORAGE_KEY = "portfolio-audio-muted";

  constructor() {
    // Always off until user explicitly clicks the audio toggle; remember saved mute preference safely.
    try {
      if (typeof window !== "undefined") {
        const saved = window.localStorage.getItem(AmbientAudioEngine.STORAGE_KEY);
        if (saved === "true") {
          this.isMuted = true;
        }
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  public init() {
    if (this.ctx) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.primaryGain = this.ctx.createGain();
      this.primaryGain.gain.setValueAtTime(0, this.ctx.currentTime);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.setValueAtTime(140, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(4.0, this.ctx.currentTime);

      // Route layout: oscillators -> filter -> primaryGain -> destination
      this.filter.connect(this.primaryGain);
      this.primaryGain.connect(this.ctx.destination);

      // Generate warm, multi-voice sub drones
      const baseFrequencies = [55.0, 110.0, 165.0, 220.0]; // A1, A2, E3, A3
      baseFrequencies.forEach((freq, idx) => {
        if (!this.ctx || !this.filter) return;

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        // Use deep, warm waveforms (sine and triangle)
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Micro-detuning to create gorgeous chorusing chorus effect
        osc.detune.setValueAtTime((Math.random() - 0.5) * 15, this.ctx.currentTime);

        // Lower gain for higher harmonics to prevent harsh tones
        const volume = idx === 0 ? 0.35 : idx === 1 ? 0.25 : 0.12;
        gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);

        // Slow procedural panning/beating modulation
        osc.connect(gainNode);
        gainNode.connect(this.filter);

        osc.start();

        this.oscillators.push({ osc, gain: gainNode });
      });

      this.isMuted = false;
      // Fade in smoothly
      this.primaryGain.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 2.5);
    } catch (e) {
      console.error("Failed to initialize procedural audio engine:", e);
    }
  }

  // Plays a beautiful soft space pulse when a section or node changes
  public triggerPulse() {
    if (!this.ctx || this.isMuted || !this.filter) return;

    try {
      const now = this.ctx.currentTime;
      // Temporarily open the filter and push the resonance up
      this.filter.frequency.cancelScheduledValues(now);
      this.filter.frequency.setValueAtTime(this.filter.frequency.value, now);
      this.filter.frequency.exponentialRampToValueAtTime(680, now + 0.1);
      this.filter.frequency.exponentialRampToValueAtTime(140, now + 1.2);

      // Create a transient soft chord bell sound
      const bellGain = this.ctx.createGain();
      bellGain.gain.setValueAtTime(0, now);
      bellGain.gain.linearRampToValueAtTime(0.08, now + 0.05);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

      const bellFilter = this.ctx.createBiquadFilter();
      bellFilter.type = "bandpass";
      bellFilter.frequency.setValueAtTime(440, now);
      bellFilter.Q.setValueAtTime(8.0, now);

      const bellOsc1 = this.ctx.createOscillator();
      bellOsc1.type = "sine";
      bellOsc1.frequency.setValueAtTime(440, now); // A4

      const bellOsc2 = this.ctx.createOscillator();
      bellOsc2.type = "sine";
      bellOsc2.frequency.setValueAtTime(554.37, now); // C#5 (Warm major third)

      bellOsc1.connect(bellFilter);
      bellOsc2.connect(bellFilter);
      bellFilter.connect(bellGain);
      bellGain.connect(this.ctx.destination);

      bellOsc1.start();
      bellOsc2.start();

      bellOsc1.stop(now + 2.2);
      bellOsc2.stop(now + 2.2);
    } catch (e) {
      // Safely ignore Web Audio interruptions
    }
  }

  // Adjusts synthesizer parameters based on real-time scrolling speed
  public updateScrollIntensity() {
    if (!this.ctx || this.isMuted || !this.filter) return;

    const now = Date.now();
    const timeDelta = Math.max(1, now - this.lastScrollTime);
    this.lastScrollTime = now;

    // Calculate dynamic intensity
    this.scrollIntensity = Math.min(1.0, this.scrollIntensity + 0.15);

    const audioNow = this.ctx.currentTime;
    
    // Smoothly lift the lowpass frequency filter during scroll action
    const targetFreq = 140 + this.scrollIntensity * 320;
    this.filter.frequency.setTargetAtTime(targetFreq, audioNow, 0.1);

    // Gently modulate detune for extra organic grit during motion
    this.oscillators.forEach((oscObj, i) => {
      const baseDetune = (Math.random() - 0.5) * 15;
      const motionDetune = baseDetune + (Math.sin(audioNow * 8 + i) * this.scrollIntensity * 35);
      oscObj.osc.detune.setTargetAtTime(motionDetune, audioNow, 0.25);
    });
  }

  // Decay the scroll intensity parameter over time (called in state loop)
  public decayIntensity() {
    if (!this.ctx || this.isMuted || !this.filter) return;

    this.scrollIntensity = Math.max(0, this.scrollIntensity - 0.04);
    const audioNow = this.ctx.currentTime;

    const targetFreq = 140 + this.scrollIntensity * 320;
    this.filter.frequency.setTargetAtTime(targetFreq, audioNow, 0.3);
  }

  public toggleMute() {
    if (!this.ctx) {
      this.init();
      try {
        window.localStorage.setItem(AmbientAudioEngine.STORAGE_KEY, "false");
      } catch {
        // Ignore storage errors
      }
      return false;
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (this.isMuted) {
      this.isMuted = false;
      this.primaryGain?.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 1.2);
    } else {
      this.isMuted = true;
      this.primaryGain?.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.8);
    }

    try {
      window.localStorage.setItem(AmbientAudioEngine.STORAGE_KEY, String(this.isMuted));
    } catch {
      // Ignore storage errors
    }

    return this.isMuted;
  }

  public getMuteState() {
    return this.isMuted;
  }
}

export const audioEngine = new AmbientAudioEngine();
