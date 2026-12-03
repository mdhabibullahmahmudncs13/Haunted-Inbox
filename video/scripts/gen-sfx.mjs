import fs from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 44100;
const OUT_DIR = path.resolve("public", "sfx");
fs.mkdirSync(OUT_DIR, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  fs.writeFileSync(path.join(OUT_DIR, filename), buffer);
}

// Deterministic PRNG so WAVs are reproducible
function createRng(seed = 1337) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

// 1. Soft filtered noise-burst whoosh (0.32s)
function genWhoosh() {
  const dur = 0.32;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  const rng = createRng(42);
  let lp = 0;

  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.sin(Math.PI * t) ** 1.4;
    const cutoff = 0.04 + 0.18 * Math.sin(Math.PI * t);
    lp = lp + cutoff * (rng() - lp);
    out[i] = lp * env * 0.65;
  }
  writeWav("whoosh.wav", out);
}

// 2. Crisp pitch-drop pop (0.14s) for ghost reveals & UI taps
function genPop() {
  const dur = 0.14;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  let phase = 0;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const norm = i / len;
    const freq = 580 * Math.exp(-norm * 3.5) + 140;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.exp(-t * 28);
    out[i] = Math.sin(phase) * env * 0.45;
  }
  writeWav("pop.wav", out);
}

// 3. Sub-bass thump (0.28s) for major hits & verdict
function genThump() {
  const dur = 0.28;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  let phase = 0;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 135 * Math.exp(-t * 14) + 46;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 12);
    out[i] = Math.sin(phase) * env * 0.7;
  }
  writeWav("thump.wav", out);
}

// 4. Loopable 10s detuned-sine ambient bed (quiet, eerie, zero harshness)
function genPad() {
  const dur = 10.0;
  const len = Math.floor(SAMPLE_RATE * dur);
  const out = new Float32Array(len);
  // Frequencies chosen as integer cycles over 10s for seamless looping
  const freqs = [110.0, 164.8, 220.0, 261.6];

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (let f = 0; f < freqs.length; f++) {
      const cycles = Math.round(freqs[f] * dur) / dur;
      sum += Math.sin(2 * Math.PI * cycles * t) * (0.28 / (f + 1));
    }
    const lfo = 0.8 + 0.2 * Math.sin(2 * Math.PI * 0.2 * t);
    out[i] = sum * lfo * 0.32;
  }
  writeWav("pad.wav", out);
}

genWhoosh();
genPop();
genThump();
genPad();
console.log("Generated SFX kit in", OUT_DIR);
