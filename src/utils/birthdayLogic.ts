export const RECIPIENT_NAME = 'EMMA';

export const BIRTHDAY_MESSAGE =
  'Happy Birthday! Every year, I feel so lucky to have you in my life. May your day be wonderful and special as you are, and may this year bring you all the happiness you deserve.';

export const BIRTHDAY_LINES = [
  'Happy Birthday!',
  'Every year, I feel so lucky to have you in my life.',
  'May your day be wonderful and special as you are,',
  'and may this year bring you all the happiness you deserve.',
] as const;

export type LetterStage = 'sealed' | 'opening' | 'opened' | 'closing';

export const OPEN_SEQUENCE_DURATION_MS = 2500;
export const CLOSE_SEQUENCE_DURATION_MS = 2100;

export type LetterAction =
  | { type: 'OPEN' }
  | { type: 'FINISH_OPENING' }
  | { type: 'CLOSE' }
  | { type: 'FINISH_CLOSING' }
  | { type: 'RESET' }
  | { type: 'SKIP_TO_OPENED' };

export function letterStateReducer(state: LetterStage, action: LetterAction): LetterStage {
  switch (action.type) {
    case 'OPEN':
      return state === 'sealed' ? 'opening' : state;
    case 'FINISH_OPENING':
      return state === 'opening' ? 'opened' : state;
    case 'CLOSE':
      return state === 'opened' ? 'closing' : state;
    case 'FINISH_CLOSING':
      return state === 'closing' ? 'sealed' : state;
    case 'RESET':
      return 'sealed';
    case 'SKIP_TO_OPENED':
      return 'opened';
    default:
      return state;
  }
}

export interface RosePetalParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  color: string;
  edgeColor: string;
  kind: 'ambient' | 'burst';
  life: number;
  maxLife: number;
}

export const PETAL_PALETTE: ReadonlyArray<{ fill: string; edge: string }> = [
  { fill: '#F4A6BC', edge: '#D97293' },
  { fill: '#F9C9D7', edge: '#E69BB1' },
  { fill: '#E37397', edge: '#B33F66' },
  { fill: '#C93862', edge: '#8C1B3E' },
  { fill: '#FCE1E9', edge: '#E8B2C2' },
];

export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function createAmbientPetal(
  id: number,
  width: number,
  height: number,
  rng: () => number,
  spawnAtTop = false,
): RosePetalParticle {
  const swatch = PETAL_PALETTE[Math.floor(rng() * PETAL_PALETTE.length)];
  const size = 9 + rng() * 14;
  return {
    id,
    x: rng() * Math.max(width, 320),
    y: spawnAtTop ? -size - rng() * 40 : rng() * Math.max(height, 480),
    vx: (rng() - 0.5) * 18,
    vy: 26 + rng() * 34,
    size,
    rotation: rng() * Math.PI * 2,
    rotationSpeed: (rng() - 0.5) * 1.4,
    swayPhase: rng() * Math.PI * 2,
    swaySpeed: 0.9 + rng() * 1.1,
    swayAmp: 16 + rng() * 26,
    tilt: rng() * Math.PI,
    tiltSpeed: 1.0 + rng() * 1.6,
    opacity: 0.58 + rng() * 0.36,
    color: swatch.fill,
    edgeColor: swatch.edge,
    kind: 'ambient',
    life: 0,
    maxLife: Number.POSITIVE_INFINITY,
  };
}

export function createBurstPetals(
  originX: number,
  originY: number,
  count: number,
  startId: number,
  rng: () => number,
): RosePetalParticle[] {
  const petals: RosePetalParticle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2;
    const speed = 110 + rng() * 290;
    const swatch = PETAL_PALETTE[Math.floor(rng() * PETAL_PALETTE.length)];
    petals.push({
      id: startId + i,
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 130,
      size: 10 + rng() * 14,
      rotation: rng() * Math.PI * 2,
      rotationSpeed: (rng() - 0.5) * 5.2,
      swayPhase: rng() * Math.PI * 2,
      swaySpeed: 1.6 + rng() * 1.6,
      swayAmp: 18 + rng() * 28,
      tilt: rng() * Math.PI,
      tiltSpeed: 2.2 + rng() * 2.8,
      opacity: 0.85 + rng() * 0.15,
      color: swatch.fill,
      edgeColor: swatch.edge,
      kind: 'burst',
      life: 0,
      maxLife: 3.4 + rng() * 2.0,
    });
  }
  return petals;
}

export function stepPetalParticle(
  petal: RosePetalParticle,
  dt: number,
  width: number,
  height: number,
  rng: () => number,
): RosePetalParticle | null {
  const clampedDt = Math.min(Math.max(dt, 0), 0.05);
  const nextSwayPhase = petal.swayPhase + petal.swaySpeed * clampedDt;
  const swayOffset = Math.sin(nextSwayPhase) * petal.swayAmp * clampedDt;

  if (petal.kind === 'burst') {
    const nextLife = petal.life + clampedDt;
    if (nextLife >= petal.maxLife) {
      return null;
    }
    const drag = Math.pow(0.28, clampedDt);
    const nextVx = petal.vx * drag;
    const nextVy = Math.min(petal.vy + 145 * clampedDt, 150);
    const fadeStart = petal.maxLife * 0.6;
    const lifeAlpha =
      nextLife > fadeStart ? 1 - (nextLife - fadeStart) / (petal.maxLife - fadeStart) : 1;

    return {
      ...petal,
      x: petal.x + nextVx * clampedDt + swayOffset,
      y: petal.y + nextVy * clampedDt,
      vx: nextVx,
      vy: nextVy,
      rotation: petal.rotation + petal.rotationSpeed * clampedDt,
      swayPhase: nextSwayPhase,
      tilt: petal.tilt + petal.tiltSpeed * clampedDt,
      life: nextLife,
      opacity: Math.max(0, Math.min(1, petal.opacity * (lifeAlpha > 0 ? 1 : 0))) === 0 ? 0 : lifeAlpha * 0.92,
    };
  }

  let nextX = petal.x + petal.vx * clampedDt + swayOffset;
  let nextY = petal.y + petal.vy * clampedDt;

  if (nextX < -petal.size * 2) {
    nextX = width + petal.size;
  } else if (nextX > width + petal.size * 2) {
    nextX = -petal.size;
  }

  if (nextY > height + petal.size * 2) {
    return createAmbientPetal(petal.id, width, height, rng, true);
  }

  return {
    ...petal,
    x: nextX,
    y: nextY,
    rotation: petal.rotation + petal.rotationSpeed * clampedDt,
    swayPhase: nextSwayPhase,
    tilt: petal.tilt + petal.tiltSpeed * clampedDt,
  };
}

/** Musical note to Hz conversion (A4 = 440Hz) */
export function midiToFrequency(midiNote: number): number {
  return 440 * Math.pow(2, (midiNote - 69) / 12);
}

export interface MelodyNote {
  midi: number;
  offsetBeats: number;
  durationBeats: number;
  velocity: number;
}

/**
 * Romantic Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4/C music-box progression
 */
export const ROMANTIC_MELODY_SEQUENCE: readonly MelodyNote[] = [
  // Measure 1: Fmaj7 (F4 A4 C5 E5)
  { midi: 65, offsetBeats: 0, durationBeats: 2.5, velocity: 0.42 },
  { midi: 69, offsetBeats: 0.5, durationBeats: 2.0, velocity: 0.36 },
  { midi: 72, offsetBeats: 1.0, durationBeats: 2.2, velocity: 0.4 },
  { midi: 76, offsetBeats: 1.5, durationBeats: 2.5, velocity: 0.46 },
  { midi: 74, offsetBeats: 2.5, durationBeats: 1.2, velocity: 0.38 },
  { midi: 72, offsetBeats: 3.0, durationBeats: 1.6, velocity: 0.34 },

  // Measure 2: Dm7 (D4 F4 A4 C5)
  { midi: 62, offsetBeats: 4.0, durationBeats: 2.6, velocity: 0.4 },
  { midi: 69, offsetBeats: 4.5, durationBeats: 2.0, velocity: 0.34 },
  { midi: 74, offsetBeats: 5.0, durationBeats: 2.4, velocity: 0.44 },
  { midi: 77, offsetBeats: 5.5, durationBeats: 2.6, velocity: 0.46 },
  { midi: 76, offsetBeats: 6.5, durationBeats: 1.2, velocity: 0.36 },
  { midi: 72, offsetBeats: 7.0, durationBeats: 1.6, velocity: 0.34 },

  // Measure 3: Bbmaj7 (Bb3 D4 F4 A4)
  { midi: 58, offsetBeats: 8.0, durationBeats: 2.6, velocity: 0.42 },
  { midi: 65, offsetBeats: 8.5, durationBeats: 2.0, velocity: 0.34 },
  { midi: 69, offsetBeats: 9.0, durationBeats: 2.2, velocity: 0.4 },
  { midi: 74, offsetBeats: 9.5, durationBeats: 2.5, velocity: 0.44 },
  { midi: 72, offsetBeats: 10.5, durationBeats: 1.2, velocity: 0.36 },
  { midi: 69, offsetBeats: 11.0, durationBeats: 1.6, velocity: 0.34 },

  // Measure 4: Csus4 -> C7 (C4 F4 G4 E5)
  { midi: 60, offsetBeats: 12.0, durationBeats: 2.8, velocity: 0.42 },
  { midi: 65, offsetBeats: 12.5, durationBeats: 1.6, velocity: 0.34 },
  { midi: 67, offsetBeats: 13.0, durationBeats: 2.0, velocity: 0.38 },
  { midi: 72, offsetBeats: 13.5, durationBeats: 2.2, velocity: 0.42 },
  { midi: 76, offsetBeats: 14.5, durationBeats: 1.6, velocity: 0.42 },
  { midi: 72, offsetBeats: 15.2, durationBeats: 1.4, velocity: 0.32 },
] as const;

export const OPENING_GLISSANDO_NOTES: readonly number[] = [
  65, 69, 72, 76, 77, 81, 84, 88,
];

export const MELODY_LOOP_BEATS = 16;
export const MELODY_TEMPO_BPM = 78;

export function getBeatDurationSeconds(bpm: number): number {
  return 60 / bpm;
}

export function shouldAutostartFromSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
