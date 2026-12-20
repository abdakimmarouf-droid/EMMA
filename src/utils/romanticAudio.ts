import {
  MELODY_LOOP_BEATS,
  MELODY_TEMPO_BPM,
  OPENING_GLISSANDO_NOTES,
  ROMANTIC_MELODY_SEQUENCE,
  getBeatDurationSeconds,
  midiToFrequency,
} from './birthdayLogic';

/**
 * Pure Web Audio API romantic synthesizer — zero external audio dependencies.
 * Generates soft music-box / harp tones, delicate paper rustle, and a lush stereo reverb tail.
 */
class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private musicTimer: number | null = null;
  private isMusicPlaying = false;
  private sfxEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.65;
      this.masterGain.connect(this.ctx.destination);

      this.reverbNode = this.createRomanticReverb(this.ctx);
      const reverbGain = this.ctx.createGain();
      reverbGain.gain.value = 0.36;
      this.reverbNode.connect(reverbGain);
      reverbGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Autoplay policies may still block until next gesture
      });
    }
    return this.ctx;
  }

  private createRomanticReverb(ctx: AudioContext): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const duration = 2.6;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.8);
        data[i] = (Math.random() * 2 - 1) * decay * 0.55;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private playMusicBoxNote(midi: number, when: number, duration: number, velocity: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const freq = midiToFrequency(midi);
    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, when);
    noteGain.gain.exponentialRampToValueAtTime(Math.max(0.001, velocity * 0.24), when + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    // Warm fundamental sine
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, when);

    // Soft glass-harp overtone
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, when);
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, when);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, when + duration * 0.45);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);

    noteGain.connect(master);
    if (this.reverbNode) {
      noteGain.connect(this.reverbNode);
    }

    osc1.start(when);
    osc2.start(when);
    osc1.stop(when + duration + 0.05);
    osc2.stop(when + duration + 0.05);
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public getMusicPlaying(): boolean {
    return this.isMusicPlaying;
  }

  public playEnvelopeOpenSequence(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    // 1. Delicate wax seal pop chime
    this.playMusicBoxNote(77, now, 0.9, 0.45);
    this.playMusicBoxNote(84, now + 0.04, 1.1, 0.35);

    // 2. Soft paper unfolding rustle (bandpass-filtered gentle noise)
    const rustleDuration = 0.52;
    const bufferSize = Math.floor(ctx.sampleRate * rustleDuration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now + 0.08);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.5);
    filter.Q.value = 1.6;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now + 0.08);
    noiseGain.gain.linearRampToValueAtTime(0.075, now + 0.2);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start(now + 0.08);
    noise.stop(now + 0.6);

    // 3. Ascending romantic harp glissando as the letter rises
    OPENING_GLISSANDO_NOTES.forEach((midi, idx) => {
      const time = now + 0.45 + idx * 0.11;
      this.playMusicBoxNote(midi, time, 2.3, 0.42 - idx * 0.02);
    });
  }

  public playEnvelopeCloseSequence(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    // 1. Soft descending harp arpeggio as the letter slides back down
    const descending = [...OPENING_GLISSANDO_NOTES].reverse();
    descending.forEach((midi, idx) => {
      const time = now + 0.12 + idx * 0.095;
      this.playMusicBoxNote(midi, time, 1.6, 0.34 - idx * 0.015);
    });

    // 2. Soft paper tuck rustle
    const rustleDuration = 0.42;
    const bufferSize = Math.floor(ctx.sampleRate * rustleDuration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2800, now + 0.35);
    filter.frequency.exponentialRampToValueAtTime(1100, now + 0.72);
    filter.Q.value = 1.6;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now + 0.35);
    noiseGain.gain.linearRampToValueAtTime(0.06, now + 0.46);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.77);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start(now + 0.35);
    noise.stop(now + 0.79);

    // 3. Soft reseal chime
    this.playMusicBoxNote(72, now + 1.35, 1.1, 0.34);
  }

  public playPetalChime(pitchIndex = 0): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const twinkleScale = [77, 81, 84, 86, 88, 93];
    const midi = twinkleScale[Math.abs(pitchIndex) % twinkleScale.length];
    const now = ctx.currentTime;
    this.playMusicBoxNote(midi, now, 1.35, 0.28);
  }

  public playPetalShowerBurst(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const sparkleNotes = [72, 76, 79, 81, 84, 88];
    sparkleNotes.forEach((midi, idx) => {
      this.playMusicBoxNote(midi, now + idx * 0.055, 1.7, 0.26);
    });
  }

  public startRomanticMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    const beatSec = getBeatDurationSeconds(MELODY_TEMPO_BPM);
    const loopDurationMs = MELODY_LOOP_BEATS * beatSec * 1000;

    const scheduleLoop = () => {
      if (!this.ctx || !this.isMusicPlaying) return;
      const startTime = this.ctx.currentTime + 0.08;
      for (const note of ROMANTIC_MELODY_SEQUENCE) {
        this.playMusicBoxNote(
          note.midi,
          startTime + note.offsetBeats * beatSec,
          note.durationBeats * beatSec * 1.15,
          note.velocity,
        );
      }
    };

    scheduleLoop();
    this.musicTimer = window.setInterval(scheduleLoop, loopDurationMs);
  }

  public stopRomanticMusic(): void {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public toggleRomanticMusic(): boolean {
    if (this.isMusicPlaying) {
      this.stopRomanticMusic();
      return false;
    }
    this.startRomanticMusic();
    return true;
  }
}

export const romanticAudio = new RomanticAudioEngine();
