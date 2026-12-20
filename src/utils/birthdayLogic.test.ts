import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BIRTHDAY_LINES,
  BIRTHDAY_MESSAGE,
  MELODY_TEMPO_BPM,
  ROMANTIC_MELODY_SEQUENCE,
  createAmbientPetal,
  createBurstPetals,
  createSeededRandom,
  getBeatDurationSeconds,
  letterStateReducer,
  midiToFrequency,
  shouldAutostartFromSearch,
  stepPetalParticle,
} from './birthdayLogic';

test('birthday message matches the requested text verbatim', () => {
  const expected =
    'Happy Birthday! Every year, I feel so lucky to have you in my life. May your day be wonderful and special as you are, and may this year bring you all the happiness you deserve.';
  assert.equal(BIRTHDAY_MESSAGE, expected);
  assert.equal(BIRTHDAY_LINES.join(' '), expected);
});

test('letter state machine transitions cleanly through sealed -> opening -> opened -> closing -> sealed', () => {
  assert.equal(letterStateReducer('sealed', { type: 'OPEN' }), 'opening');
  assert.equal(letterStateReducer('opening', { type: 'OPEN' }), 'opening');
  assert.equal(letterStateReducer('opening', { type: 'FINISH_OPENING' }), 'opened');
  assert.equal(letterStateReducer('sealed', { type: 'FINISH_OPENING' }), 'sealed');
  assert.equal(letterStateReducer('opened', { type: 'CLOSE' }), 'closing');
  assert.equal(letterStateReducer('sealed', { type: 'CLOSE' }), 'sealed');
  assert.equal(letterStateReducer('closing', { type: 'FINISH_CLOSING' }), 'sealed');
  assert.equal(letterStateReducer('opened', { type: 'FINISH_CLOSING' }), 'opened');
  assert.equal(letterStateReducer('opened', { type: 'RESET' }), 'sealed');
  assert.equal(letterStateReducer('sealed', { type: 'SKIP_TO_OPENED' }), 'opened');
});

test('petal simulation moves ambient petals downward and wraps them to top', () => {
  const rng = createSeededRandom(42);
  const initial = createAmbientPetal(1, 800, 600, rng, true);
  const moved = stepPetalParticle(initial, 0.05, 800, 600, rng);
  assert.ok(moved !== null);
  assert.ok(moved.y > initial.y);

  const pastBottom = { ...initial, y: 650 };
  const wrapped = stepPetalParticle(pastBottom, 0.05, 800, 600, rng);
  assert.ok(wrapped !== null);
  assert.ok(wrapped.y < 0);
});

test('burst petals spawn outward and expire cleanly after maxLife', () => {
  const rng = createSeededRandom(99);
  const burst = createBurstPetals(400, 300, 12, 100, rng);
  assert.equal(burst.length, 12);

  const expired = { ...burst[0], life: burst[0].maxLife - 0.01 };
  const afterExpire = stepPetalParticle(expired, 0.05, 800, 600, rng);
  assert.equal(afterExpire, null);
});

test('MIDI note conversion and melody timing produce valid acoustic parameters', () => {
  assert.equal(Math.round(midiToFrequency(69)), 440);
  assert.equal(Math.round(midiToFrequency(81)), 880);
  assert.ok(getBeatDurationSeconds(MELODY_TEMPO_BPM) > 0.5);
  assert.ok(ROMANTIC_MELODY_SEQUENCE.length >= 16);
});

test('autostart query parameter detection works accurately', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);
});
