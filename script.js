
/* ============================================================
   RESONANCE — Interactive Audio Engine
   Audio · Visualizer · Pads · Controls · Motion
   ============================================================ */

/* --- Audio Engine --- */
let audioCtx = null
let masterGain = null
let reverbNode = null
let reverbGain = null
let dryGain = null
let analyser = null
let dataArray = null

function initAudio() {
  if (audioCtx) return
  audioCtx = new (window.AudioContext || window.webkitAudioContext)()

  masterGain = audioCtx.createGain()
  masterGain.gain.value = 0.7

  // Analyser for visualizer
  analyser = audioCtx.createAnalyser()
  analyser.fftSize = 256
  analyser.smoothingTimeConstant = 0.8
  dataArray = new Uint8Array(analyser.frequencyBinCount)

  // Reverb via convolver with generated impulse
  reverbNode = audioCtx.createConvolver()
  reverbNode.buffer = createImpulse(2, 2)
  reverbGain = audioCtx.createGain()
  reverbGain.gain.value = 0.3
  dryGain = audioCtx.createGain()
  dryGain.gain.value = 1

  // Routing: source -> dry -> master, source -> reverb -> master
  dryGain.connect(masterGain)
  reverbNode.connect(reverbGain)
  reverbGain.connect(masterGain)
  masterGain.connect(analyser)
  analyser.connect(audioCtx.destination)
}

function createImpulse(duration, decay) {
  const rate = audioCtx.sampleRate
  const length = rate * duration
  const impulse = audioCtx.createBuffer(2, length, rate)
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
    }
  }
  return impulse
}

/* --- Sound Packs --- */
const packs = {
  synth: {
    name: 'Synth Pack',
    sounds: [
      { freq: 261.63, type: 'sine', label: 'C4' },
      { freq: 293.66, type: 'sine', label: 'D4' },
      { freq: 329.63, type: 'sine', label: 'E4' },
      { freq: 349.23, type: 'sine', label: 'F4' },
      { freq: 392.00, type: 'triangle', label: 'G4' },
      { freq: 440.00, type: 'triangle', label: 'A4' },
      { freq: 493.88, type: 'triangle', label: 'B4' },
      { freq: 523.25, type: 'sine', label: 'C5' },
      { freq: 587.33, type: 'sawtooth', label: 'D5' },
      { freq: 659.25, type: 'sawtooth', label: 'E5' },
      { freq: 698.46, type: 'square', label: 'F5' },
      { freq: 783.99, type: 'square', label: 'G5' },
      { freq: 880.00, type: 'sawtooth', label: 'A5' },
      { freq: 987.77, type: 'sine', label: 'B5' },
      { freq: 1046.50, type: 'triangle', label: 'C6' },
      { freq: 1174.66, type: 'sine', label: 'D6' },
    ],
  },
  drums: {
    name: 'Drum Pack',
    sounds: [
      { type: 'kick', label: 'KICK' },
      { type: 'snare', label: 'SNARE' },
      { type: 'hihat', label: 'HAT' },
      { type: 'openhat', label: 'OPEN' },
      { type: 'clap', label: 'CLAP' },
      { type: 'tom-low', label: 'TOM-L' },
      { type: 'tom-mid', label: 'TOM-M' },
      { type: 'tom-high', label: 'TOM-H' },
      { type: 'rim', label: 'RIM' },
      { type: 'cowbell', label: 'COW' },
      { type: 'cymbal', label: 'CYMB' },
      { type: 'shaker', label: 'SHAK' },
      { type: 'tamb', label: 'TAMB' },
      { type: 'kick-2', label: 'KICK2' },
      { type: 'snare-2', label: 'SNAR2' },
      { type: 'hihat-2', label: 'HAT2' },
    ],
  },
  ambient: {
    name: 'Ambient Pack',
    sounds: [
      { freq: 130.81, type: 'sine', label: 'C3', long: true },
      { freq: 164.81, type: 'sine', label: 'E3', long: true },
      { freq: 196.00, type: 'sine', label: 'G3', long: true },
      { freq: 261.63, type: 'sine', label: 'C4', long: true },
      { freq: 220.00, type: 'triangle', label: 'A3', long: true },
      { freq: 246.94, type: 'triangle', label: 'B3', long: true },
      { freq: 293.66, type: 'sine', label: 'D4', long: true },
      { freq: 329.63, type: 'sine', label: 'E4', long: true },
      { freq: 174.61, type: 'sawtooth', label: 'F3', long: true },
      { freq: 207.65, type: 'sawtooth', label: 'G#3', long: true },
      { freq: 277.18, type: 'sine', label: 'C#4', long: true },
      { freq: 311.13, type: 'triangle', label: 'D#4', long: true },
      { freq: 369.99, type: 'sine', label: 'F#4', long: true },
      { freq: 415.30, type: 'sine', label: 'G#4', long: true },
      { freq: 466.16, type: 'triangle', label: 'A#4', long: true },
      { freq: 523.25, type: 'sine', label: 'C5', long: true },
    ],
  },
  bass: {
    name: 'Bass Pack',
    sounds: [
      { freq: 55.00, type: 'sawtooth', label: 'A1' },
      { freq: 61.74, type: 'sawtooth', label: 'B1' },
      { freq: 65.41, type: 'sawtooth', label: 'C2' },
      { freq: 73.42, type: 'sawtooth', label: 'D2' },
      { freq: 82.41, type: 'sawtooth', label: 'E2' },
      { freq: 92.50, type: 'sawtooth', label: 'F#2' },
      { freq: 98.00, type: 'square', label: 'G2' },
      { freq: 110.00, type: 'square', label: 'A2' },
      { freq: 123.47, type: 'sawtooth', label: 'B2' },
      { freq: 130.81, type: 'sawtooth', label: 'C3' },
      { freq: 146.83, type: 'square', label: 'D3' },
      { freq: 164.81, type: 'square', label: 'E3' },
      { freq: 196.00, type: 'sawtooth', label: 'G3' },
      { freq: 220.00, type: 'sawtooth', label: 'A3' },
      { freq: 246.94, type: 'square', label: 'B3' },
      { freq: 261.63, type: 'sawtooth', label: 'C4' },
    ],
  },
  fx: {
    name: 'FX Pack',
    sounds: [
      { type: 'riser', label: 'RISER' },
      { type: 'sweep-up', label: 'SWEEP↑' },
      { type: 'sweep-down', label: 'SWEEP↓' },
      { type: 'impact', label: 'IMPACT' },
      { type: 'laser', label: 'LASER' },
      { type: 'zap', label: 'ZAP' },
      { type: 'boom', label: 'BOOM' },
      { type: 'whoosh', label: 'WHOOSH' },
      { type: 'glitch', label: 'GLITCH' },
      { type: 'sub-drop', label: 'SUB↓' },
      { type: 'shimmer', label: 'SHIMMER' },
      { type: 'pulse', label: 'PULSE' },
      { type: 'noise-burst', label: 'NOISE' },
      { type: 'bell', label: 'BELL' },
      { type: 'reverse', label: 'REVERSE' },
      { type: 'crash', label: 'CRASH' },
    ],
  },
  words: {
    name: 'Words Pack',
    sounds: [
      // A minor pentatonic (A, C, D, E, G) spread across 3 octaves.
      // Adjacent cells are stepwise or a third apart so any combination sounds harmonious.
      { freq: 220.00, type: 'word', label: 'hope',    timbre: 'bell' },   // A3
      { freq: 261.63, type: 'word', label: 'dream',   timbre: 'pad'  },   // C4
      { freq: 293.66, type: 'word', label: 'calm',    timbre: 'bell' },   // D4
      { freq: 329.63, type: 'word', label: 'rise',    timbre: 'pad'  },   // E4
      { freq: 392.00, type: 'word', label: 'glow',    timbre: 'bell' },   // G4
      { freq: 440.00, type: 'word', label: 'breathe', timbre: 'pad'  },   // A4
      { freq: 523.25, type: 'word', label: 'shine',   timbre: 'bell' },   // C5
      { freq: 587.33, type: 'word', label: 'peace',   timbre: 'pad'  },   // D5
      { freq: 659.25, type: 'word', label: 'grow',    timbre: 'bell' },   // E5
      { freq: 783.99, type: 'word', label: 'light',   timbre: 'pad'  },   // G5
      { freq: 880.00, type: 'word', label: 'trust',   timbre: 'bell' },   // A5
      { freq: 261.63, type: 'word', label: 'bloom',   timbre: 'pad'  },   // C4
      { freq: 329.63, type: 'word', label: 'soar',    timbre: 'bell' },   // E4
      { freq: 196.00, type: 'word', label: 'still',   timbre: 'pad'  },   // G3
      { freq: 587.33, type: 'word', label: 'warm',    timbre: 'bell' },   // D5
      { freq: 440.00, type: 'word', label: 'free',    timbre: 'pad'  },   // A4
    ],
  },
}

const padColors = [
  '#e8c468', '#e8a056', '#e87a5d', '#d9628a',
  '#b66ed9', '#8a6ed9', '#6d8ad9', '#6db4d9',
  '#6dd9c8', '#7dc88a', '#c8d97d', '#d9c46d',
  '#d99a6d', '#d96d6d', '#b06dd9', '#6d9ad9',
]

const keyMap = ['1','2','3','4','q','w','e','r','a','s','d','f','z','x','c','v']
const keyToIndex = {}
keyMap.forEach((k, i) => { keyToIndex[k] = i })

let currentPack = 'synth'
let activePads = new Set()
let loopPads = new Set()
let loopMode = false
let recordMode = false
let recordedEvents = []
let recordStartTime = 0
let bpm = 120

/* --- Sound Synthesis --- */
function playSound(sound, padIndex) {
  if (!audioCtx) initAudio()
  if (audioCtx.state === 'suspended') audioCtx.resume()

  const now = audioCtx.currentTime
  const duration = sound.long ? 2.5 : 0.5

  // Route bass sounds through dedicated bass synth
  if (currentPack === 'bass' && sound.freq) {
    playBass(sound, now)
    if (recordMode) {
      recordedEvents.push({ time: now - recordStartTime, pack: currentPack, index: padIndex })
    }
    return
  }

  // Route ambient sounds through dedicated ambient synth
  if (currentPack === 'ambient' && sound.freq) {
    playAmbient(sound, now)
    if (recordMode) {
      recordedEvents.push({ time: now - recordStartTime, pack: currentPack, index: padIndex })
    }
    return
  }

  // Route words through dedicated word synth
  if (currentPack === 'words' && sound.type === 'word') {
    playWord(sound, now)
    if (recordMode) {
      recordedEvents.push({ time: now - recordStartTime, pack: currentPack, index: padIndex })
    }
    return
  }

  if (sound.type === 'kick' || sound.type === 'kick-2') {
    playKick(now, sound.type === 'kick-2' ? 80 : 150)
  } else if (sound.type === 'snare' || sound.type === 'snare-2') {
    playSnare(now, sound.type === 'snare-2')
  } else if (sound.type === 'hihat' || sound.type === 'hihat-2') {
    playHihat(now, false, sound.type === 'hihat-2')
  } else if (sound.type === 'openhat') {
    playHihat(now, true)
  } else if (sound.type === 'clap') {
    playClap(now)
  } else if (sound.type === 'tom-low' || sound.type === 'tom-mid' || sound.type === 'tom-high') {
    const freqs = { 'tom-low': 100, 'tom-mid': 160, 'tom-high': 220 }
    playTom(now, freqs[sound.type])
  } else if (sound.type === 'rim') {
    playRim(now)
  } else if (sound.type === 'cowbell') {
    playCowbell(now)
  } else if (sound.type === 'cymbal') {
    playCymbal(now)
  } else if (sound.type === 'shaker' || sound.type === 'tamb') {
    playShaker(now, sound.type === 'tamb')
  } else if (sound.type === 'riser') {
    playRiser(now)
  } else if (sound.type === 'sweep-up' || sound.type === 'sweep-down') {
    playSweep(now, sound.type === 'sweep-up')
  } else if (sound.type === 'impact') {
    playImpact(now)
  } else if (sound.type === 'laser') {
    playLaser(now)
  } else if (sound.type === 'zap') {
    playZap(now)
  } else if (sound.type === 'boom') {
    playBoom(now)
  } else if (sound.type === 'whoosh') {
    playWhoosh(now)
  } else if (sound.type === 'glitch') {
    playGlitch(now)
  } else if (sound.type === 'sub-drop') {
    playSubDrop(now)
  } else if (sound.type === 'shimmer') {
    playShimmer(now)
  } else if (sound.type === 'pulse') {
    playPulse(now)
  } else if (sound.type === 'noise-burst') {
    playNoiseBurst(now)
  } else if (sound.type === 'bell') {
    playBell(now)
  } else if (sound.type === 'reverse') {
    playReverse(now)
  } else if (sound.type === 'crash') {
    playCrash(now)
  } else {
    playTone(sound, now, duration)
  }

  // Record
  if (recordMode) {
    recordedEvents.push({ time: now - recordStartTime, pack: currentPack, index: padIndex })
  }
}

function playTone(sound, now, duration) {
  const osc = audioCtx.createOscillator()
  const osc2 = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  const filter = audioCtx.createBiquadFilter()

  osc.type = sound.type || 'sine'
  osc.frequency.value = sound.freq
  // Detuned second oscillator for richness
  osc2.type = sound.type || 'sine'
  osc2.frequency.value = sound.freq * 1.005
  osc2.detune.value = 7

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(200, now)
  filter.frequency.exponentialRampToValueAtTime(6000, now + 0.05)
  filter.frequency.exponentialRampToValueAtTime(800, now + duration)
  filter.Q.value = 2

  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.18, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  osc.connect(filter)
  osc2.connect(filter)
  filter.connect(dryGain)
  filter.connect(reverbNode)
  osc.start(now)
  osc2.start(now)
  osc.stop(now + duration)
  osc2.stop(now + duration)
}

function playBass(sound, now) {
  // Sub oscillator
  const sub = audioCtx.createOscillator()
  const subGain = audioCtx.createGain()
  sub.type = 'sine'
  sub.frequency.value = sound.freq
  subGain.gain.setValueAtTime(0, now)
  subGain.gain.linearRampToValueAtTime(0.3, now + 0.01)
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

  // Harmonic oscillator with filter envelope
  const osc = audioCtx.createOscillator()
  const oscGain = audioCtx.createGain()
  const filter = audioCtx.createBiquadFilter()
  osc.type = sound.type || 'sawtooth'
  osc.frequency.value = sound.freq
  filter.type = 'lowpass'
  filter.Q.value = 8
  filter.frequency.setValueAtTime(1500, now)
  filter.frequency.exponentialRampToValueAtTime(200, now + 0.4)
  oscGain.gain.setValueAtTime(0, now)
  oscGain.gain.linearRampToValueAtTime(0.25, now + 0.01)
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

  sub.connect(subGain)
  subGain.connect(dryGain)
  osc.connect(filter)
  filter.connect(oscGain)
  oscGain.connect(dryGain)
  sub.start(now)
  osc.start(now)
  sub.stop(now + 0.5)
  osc.stop(now + 0.5)
}

function playAmbient(sound, now) {
  const duration = 3
  // Two detuned oscillators with slow attack
  const osc1 = audioCtx.createOscillator()
  const osc2 = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  const filter = audioCtx.createBiquadFilter()

  osc1.type = 'sine'
  osc2.type = 'triangle'
  osc1.frequency.value = sound.freq
  osc2.frequency.value = sound.freq * 1.498 // perfect fifth
  osc2.detune.value = 5

  filter.type = 'lowpass'
  filter.frequency.value = 2000
  filter.Q.value = 1

  // Slow attack and release
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.15, now + 0.5)
  gain.gain.linearRampToValueAtTime(0.12, now + 1.5)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  // LFO for subtle vibrato
  const lfo = audioCtx.createOscillator()
  const lfoGain = audioCtx.createGain()
  lfo.frequency.value = 4
  lfoGain.gain.value = 3
  lfo.connect(lfoGain)
  lfoGain.connect(osc1.frequency)
  lfoGain.connect(osc2.frequency)

  osc1.connect(filter)
  osc2.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  osc1.start(now)
  osc2.start(now)
  lfo.start(now)
  osc1.stop(now + duration)
  osc2.stop(now + duration)
  lfo.stop(now + duration)
}

function playWord(sound, now) {
  const duration = 2.0
  const freq = sound.freq
  const isBell = sound.timbre === 'bell'

  // --- Primary oscillator ---
  const osc1 = audioCtx.createOscillator()
  const osc1Gain = audioCtx.createGain()
  osc1.type = isBell ? 'sine' : 'triangle'
  osc1.frequency.value = freq

  // --- Harmonic layer: perfect fifth (×1.5) for bell, octave (×2) for pad ---
  const osc2 = audioCtx.createOscillator()
  const osc2Gain = audioCtx.createGain()
  osc2.type = 'sine'
  osc2.frequency.value = isBell ? freq * 1.5 : freq * 2.0
  osc2.detune.value = isBell ? 3 : -3   // slight detuning for warmth

  // --- Soft sub layer for body ---
  const sub = audioCtx.createOscillator()
  const subGain = audioCtx.createGain()
  sub.type = 'sine'
  sub.frequency.value = freq * 0.5
  subGain.gain.setValueAtTime(0, now)
  subGain.gain.linearRampToValueAtTime(0.06, now + 0.15)
  subGain.gain.linearRampToValueAtTime(0.04, now + 0.8)
  subGain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  // --- Gentle low-pass filter for warmth ---
  const filter = audioCtx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 1.5
  // Bell: brighter attack, faster rolloff; Pad: softer, slower
  filter.frequency.setValueAtTime(isBell ? 3000 : 1200, now)
  filter.frequency.linearRampToValueAtTime(isBell ? 5000 : 2500, now + 0.08)
  filter.frequency.exponentialRampToValueAtTime(isBell ? 800 : 600, now + duration)

  // --- Envelope: gentle attack, long sustain, soft release ---
  const attackTime = isBell ? 0.04 : 0.12   // bell is snappier; pad is softer
  const peakVol    = isBell ? 0.18 : 0.14
  osc1Gain.gain.setValueAtTime(0, now)
  osc1Gain.gain.linearRampToValueAtTime(peakVol, now + attackTime)
  osc1Gain.gain.setValueAtTime(peakVol, now + attackTime + 0.05)
  osc1Gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

  osc2Gain.gain.setValueAtTime(0, now)
  osc2Gain.gain.linearRampToValueAtTime(peakVol * 0.45, now + attackTime + 0.02)
  osc2Gain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.85)

  // --- Routing ---
  osc1.connect(osc1Gain)
  osc2.connect(osc2Gain)
  sub.connect(subGain)

  osc1Gain.connect(filter)
  osc2Gain.connect(filter)
  subGain.connect(dryGain)   // sub bypasses filter for full body

  filter.connect(dryGain)
  filter.connect(reverbNode) // words live naturally in reverb space

  // Start & stop
  osc1.start(now);  osc1.stop(now + duration)
  osc2.start(now);  osc2.stop(now + duration * 0.85)
  sub.start(now);   sub.stop(now + duration)
}

function playKick(now, freq) {
  // Sub oscillator with pitch sweep
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, now)
  osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.4)
  gain.gain.setValueAtTime(0.7, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.4)

  // Click transient for punch
  const click = audioCtx.createOscillator()
  const clickGain = audioCtx.createGain()
  click.type = 'square'
  click.frequency.value = 1200
  clickGain.gain.setValueAtTime(0.15, now)
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.008)
  click.connect(clickGain)
  clickGain.connect(dryGain)
  click.start(now)
  click.stop(now + 0.01)
}

function playSnare(now, alt) {
  // Noise body with bandpass for snap
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.25, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const noiseFilter = audioCtx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.value = alt ? 1200 : 1800
  noiseFilter.Q.value = 0.8

  const noiseGain = audioCtx.createGain()
  noiseGain.gain.setValueAtTime(0.5, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)

  noise.connect(noiseFilter)
  noiseFilter.connect(noiseGain)
  noiseGain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 0.25)

  // Tonal body
  const osc = audioCtx.createOscillator()
  const oscGain = audioCtx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = alt ? 180 : 250
  oscGain.gain.setValueAtTime(0.2, now)
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
  osc.connect(oscGain)
  oscGain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.12)

  // Highpass filtered tail for realism
  const tail = audioCtx.createBufferSource()
  tail.buffer = buffer
  const tailFilter = audioCtx.createBiquadFilter()
  tailFilter.type = 'highpass'
  tailFilter.frequency.value = 3000
  const tailGain = audioCtx.createGain()
  tailGain.gain.setValueAtTime(0.15, now + 0.02)
  tailGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
  tail.connect(tailFilter)
  tailFilter.connect(tailGain)
  tailGain.connect(dryGain)
  tail.start(now + 0.02)
  tail.stop(now + 0.2)
}

function playHihat(now, open, alt) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.3, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  // Bandpass for metallic character
  const filter = audioCtx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = alt ? 4000 : 10000
  filter.Q.value = 0.5

  // Highpass to remove low rumble
  const hp = audioCtx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 6000

  const gain = audioCtx.createGain()
  const dur = open ? 0.3 : 0.05
  gain.gain.setValueAtTime(0.25, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur)

  noise.connect(filter)
  filter.connect(hp)
  hp.connect(gain)
  gain.connect(dryGain)
  noise.start(now)
  noise.stop(now + dur)
}

function playClap(now) {
  for (let i = 0; i < 3; i++) {
    const t = now + i * 0.01
    const noise = audioCtx.createBufferSource()
    const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.1, audioCtx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let j = 0; j < data.length; j++) data[j] = Math.random() * 2 - 1
    noise.buffer = buffer

    const filter = audioCtx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1500
    filter.Q.value = 1

    const gain = audioCtx.createGain()
    gain.gain.setValueAtTime(0.3, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(dryGain)
    noise.start(t)
    noise.stop(t + 0.1)
  }
}

function playTom(now, freq) {
  const osc = audioCtx.createOscillator()
  const osc2 = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  const filter = audioCtx.createBiquadFilter()
  osc.type = 'sine'
  osc2.type = 'triangle'
  osc.frequency.setValueAtTime(freq, now)
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.3)
  osc2.frequency.setValueAtTime(freq * 2, now)
  osc2.frequency.exponentialRampToValueAtTime(freq, now + 0.3)
  filter.type = 'lowpass'
  filter.frequency.value = 800
  filter.Q.value = 3
  gain.gain.setValueAtTime(0.45, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
  osc.connect(filter)
  osc2.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc2.start(now)
  osc.stop(now + 0.3)
  osc2.stop(now + 0.3)
}

function playRim(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'square'
  osc.frequency.value = 800
  gain.gain.setValueAtTime(0.15, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03)
  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.05)
}

function playCowbell(now) {
  const osc1 = audioCtx.createOscillator()
  const osc2 = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc1.type = 'square'
  osc2.type = 'square'
  osc1.frequency.value = 540
  osc2.frequency.value = 800
  gain.gain.setValueAtTime(0.15, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
  osc1.connect(gain)
  osc2.connect(gain)
  gain.connect(dryGain)
  osc1.start(now)
  osc2.start(now)
  osc1.stop(now + 0.2)
  osc2.stop(now + 0.2)
}

function playCymbal(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 1, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 6000

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0.15, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 1)
}

function playShaker(now, isTamb) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.1, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = isTamb ? 3000 : 5000

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.2, now + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 0.1)
}

/* --- FX Sounds --- */
function playRiser(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 1.5, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 2
  filter.frequency.setValueAtTime(200, now)
  filter.frequency.exponentialRampToValueAtTime(8000, now + 1.5)

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.3, now + 1.2)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  noise.start(now)
  noise.stop(now + 1.5)
}

function playSweep(now, up) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  const filter = audioCtx.createBiquadFilter()

  osc.type = 'sawtooth'
  if (up) {
    osc.frequency.setValueAtTime(100, now)
    osc.frequency.exponentialRampToValueAtTime(2000, now + 0.8)
  } else {
    osc.frequency.setValueAtTime(2000, now)
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.8)
  }

  filter.type = 'lowpass'
  filter.frequency.value = 3000
  filter.Q.value = 5

  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.2, now + 0.1)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

  osc.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  osc.start(now)
  osc.stop(now + 0.8)
}

function playImpact(now) {
  // Sub boom
  const osc = audioCtx.createOscillator()
  const oscGain = audioCtx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(120, now)
  osc.frequency.exponentialRampToValueAtTime(30, now + 0.6)
  oscGain.gain.setValueAtTime(0.6, now)
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6)
  osc.connect(oscGain)
  oscGain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.6)

  // Noise burst
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.3, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer
  const nFilter = audioCtx.createBiquadFilter()
  nFilter.type = 'lowpass'
  nFilter.frequency.value = 2000
  const nGain = audioCtx.createGain()
  nGain.gain.setValueAtTime(0.3, now)
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
  noise.connect(nFilter)
  nFilter.connect(nGain)
  nGain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 0.3)
}

function playLaser(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(2000, now)
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.2)
  gain.gain.setValueAtTime(0.25, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.2)
}

function playZap(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'square'
  osc.frequency.setValueAtTime(1500, now)
  osc.frequency.exponentialRampToValueAtTime(100, now + 0.08)
  gain.gain.setValueAtTime(0.2, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 0.1)
}

function playBoom(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(80, now)
  osc.frequency.exponentialRampToValueAtTime(20, now + 1)
  gain.gain.setValueAtTime(0.7, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1)
  osc.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  osc.start(now)
  osc.stop(now + 1)
}

function playWhoosh(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.5, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 1
  filter.frequency.setValueAtTime(300, now)
  filter.frequency.exponentialRampToValueAtTime(4000, now + 0.25)
  filter.frequency.exponentialRampToValueAtTime(200, now + 0.5)

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.25, now + 0.2)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 0.5)
}

function playGlitch(now) {
  for (let i = 0; i < 5; i++) {
    const t = now + i * 0.03
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = i % 2 === 0 ? 'square' : 'sawtooth'
    osc.frequency.value = 200 + Math.random() * 2000
    gain.gain.setValueAtTime(0.12, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.02)
    osc.connect(gain)
    gain.connect(dryGain)
    osc.start(t)
    osc.stop(t + 0.03)
  }
}

function playSubDrop(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(150, now)
  osc.frequency.exponentialRampToValueAtTime(25, now + 1.2)
  gain.gain.setValueAtTime(0.6, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)
  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  osc.stop(now + 1.2)
}

function playShimmer(now) {
  for (let i = 0; i < 4; i++) {
    const t = now + i * 0.05
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 800 + i * 400
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.1, t + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8)
    osc.connect(gain)
    gain.connect(dryGain)
    gain.connect(reverbNode)
    osc.start(t)
    osc.stop(t + 0.8)
  }
}

function playPulse(now) {
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  const lfo = audioCtx.createOscillator()
  const lfoGain = audioCtx.createGain()

  osc.type = 'sine'
  osc.frequency.value = 440
  lfo.frequency.value = 20
  lfoGain.gain.value = 0.15

  lfo.connect(lfoGain)
  lfoGain.connect(gain.gain)
  gain.gain.value = 0.15

  gain.gain.setValueAtTime(0.15, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)

  osc.connect(gain)
  gain.connect(dryGain)
  osc.start(now)
  lfo.start(now)
  osc.stop(now + 0.5)
  lfo.stop(now + 0.5)
}

function playNoiseBurst(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.15, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 2000

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0.3, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  noise.start(now)
  noise.stop(now + 0.15)
}

function playBell(now) {
  const freqs = [880, 1320, 1760, 2640]
  freqs.forEach((f, i) => {
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'sine'
    osc.frequency.value = f
    const vol = 0.2 / (i + 1)
    gain.gain.setValueAtTime(vol, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5)
    osc.connect(gain)
    gain.connect(dryGain)
    gain.connect(reverbNode)
    osc.start(now)
    osc.stop(now + 1.5)
  })
}

function playReverse(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.8, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1500

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.3, now + 0.6)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  noise.start(now)
  noise.stop(now + 0.8)
}

function playCrash(now) {
  const noise = audioCtx.createBufferSource()
  const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 1.5, audioCtx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noise.buffer = buffer

  const filter = audioCtx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 5000

  const gain = audioCtx.createGain()
  gain.gain.setValueAtTime(0.2, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(dryGain)
  gain.connect(reverbNode)
  noise.start(now)
  noise.stop(now + 1.5)
}

/* --- Pad System --- */
const padGrid = document.getElementById('padGrid')
const padElements = []

function buildPads() {
  padGrid.innerHTML = ''
  padGrid.classList.remove('is-entering')
  // Apply words-specific layout class
  padGrid.classList.toggle('pad-grid--words', currentPack === 'words')
  padElements.length = 0
  const pack = packs[currentPack]

  pack.sounds.forEach((sound, i) => {
    const pad = document.createElement('button')
    pad.className = 'pad'
    pad.style.setProperty('--pad-color', padColors[i])
    pad.style.setProperty('--pad-glow', padColors[i] + '55')
    pad.style.setProperty('--pad-soft', padColors[i] + '22')
    pad.dataset.index = i
    pad.style.setProperty('--pad-i', i)

    const keySpan = document.createElement('span')
    keySpan.className = 'pad__key'
    keySpan.textContent = keyMap[i].toUpperCase()

    const labelSpan = document.createElement('span')
    labelSpan.className = 'pad__label'
    labelSpan.textContent = sound.label

    pad.appendChild(keySpan)
    pad.appendChild(labelSpan)

    pad.addEventListener('pointerdown', (e) => {
      e.preventDefault()
      triggerPad(i)
    })

    padGrid.appendChild(pad)
    padElements.push(pad)
  })

  updatePadCount()
}

function triggerPad(index) {
  const pack = packs[currentPack]
  const sound = pack.sounds[index]
  if (!sound) return

  playSound(sound, index)
  flashPad(index)

  if (loopMode) {
    if (loopPads.has(index)) {
      loopPads.delete(index)
      padElements[index].classList.remove('is-looping')
    } else {
      loopPads.add(index)
      padElements[index].classList.add('is-looping')
    }
  }

  updateFreqDisplay(sound.freq || sound.type)
  updatePadCount()
}

function flashPad(index) {
  const pad = padElements[index]
  if (!pad) return
  pad.style.transform = ''
  pad.classList.add('is-active')
  setTimeout(() => {
    pad.classList.remove('is-active')
    pad.style.transform = ''
  }, 300)

  // Ripple
  const ripple = document.createElement('span')
  ripple.className = 'pad__ripple'
  const size = pad.offsetWidth / 2
  ripple.style.width = size + 'px'
  ripple.style.height = size + 'px'
  ripple.style.left = '50%'
  ripple.style.top = '50%'
  ripple.style.transform = 'translate(-50%, -50%)'
  pad.appendChild(ripple)
  setTimeout(() => ripple.remove(), 500)
}

/* --- Loop System --- */
let loopInterval = null

function toggleLoopMode() {
  loopMode = !loopMode
  const btn = document.getElementById('loopBtn')
  btn.classList.toggle('is-active', loopMode)

  if (loopMode) {
    startLoop()
  } else {
    stopLoop()
  }
}

function startLoop() {
  if (loopInterval) clearInterval(loopInterval)
  const interval = (60 / bpm) * 1000 / 2 // eighth notes
  loopInterval = setInterval(() => {
    loopPads.forEach((index) => {
      const pack = packs[currentPack]
      const sound = pack.sounds[index]
      if (sound) {
        playSound(sound, index)
        flashPad(index)
      }
    })
  }, interval)
}

function stopLoop() {
  if (loopInterval) {
    clearInterval(loopInterval)
    loopInterval = null
  }
  loopPads.clear()
  padElements.forEach((p) => p.classList.remove('is-looping'))
  updatePadCount()
}

function restartLoop() {
  if (loopMode) {
    stopLoop()
    startLoop()
  }
}

/* --- Randomizer --- */
function randomize() {
  const count = 3 + Math.floor(Math.random() * 4)
  const indices = []
  while (indices.length < count) {
    const r = Math.floor(Math.random() * 16)
    if (!indices.includes(r)) indices.push(r)
  }

  // Clear existing
  loopPads.clear()
  padElements.forEach((p) => p.classList.remove('is-looping'))

  // Play and add to loop
  indices.forEach((idx, i) => {
    setTimeout(() => {
      triggerPad(idx)
    }, i * 100)
  })
}

/* --- Record --- */
function toggleRecord() {
  recordMode = !recordMode
  const btn = document.getElementById('recordBtn')
  btn.classList.toggle('is-active', recordMode)

  if (recordMode) {
    recordedEvents = []
    recordStartTime = audioCtx ? audioCtx.currentTime : 0
  } else {
    // Playback recording
    if (recordedEvents.length > 0) {
      recordedEvents.forEach((evt) => {
        setTimeout(() => {
          const pack = packs[evt.pack]
          const sound = pack.sounds[evt.index]
          if (sound) {
            playSound(sound, evt.index)
            flashPad(evt.index)
          }
        }, evt.time * 1000)
      })
    }
  }
}

/* --- Controls --- */
function setupControls() {
  // Volume
  const volSlider = document.getElementById('volume')
  const volValue = document.getElementById('volumeValue')
  volSlider.addEventListener('input', (e) => {
    const v = e.target.value
    volValue.textContent = v
    if (masterGain) masterGain.gain.value = v / 100
  })

  // Tempo
  const tempoSlider = document.getElementById('tempo')
  const tempoValue = document.getElementById('tempoValue')
  const bpmDisplay = document.getElementById('bpmValue')
  tempoSlider.addEventListener('input', (e) => {
    bpm = parseInt(e.target.value)
    tempoValue.textContent = bpm
    bpmDisplay.textContent = bpm
    restartLoop()
  })

  // Reverb
  const reverbSlider = document.getElementById('reverb')
  const reverbValue = document.getElementById('reverbValue')
  reverbSlider.addEventListener('input', (e) => {
    const v = e.target.value
    reverbValue.textContent = v
    if (reverbGain) reverbGain.gain.value = v / 100
  })

  // Buttons
  document.getElementById('loopBtn').addEventListener('click', toggleLoopMode)
  document.getElementById('randomBtn').addEventListener('click', randomize)
  document.getElementById('recordBtn').addEventListener('click', () => {
    if (!audioCtx) initAudio()
    toggleRecord()
  })
  document.getElementById('clearBtn').addEventListener('click', () => {
    loopPads.clear()
    padElements.forEach((p) => p.classList.remove('is-looping'))
    recordedEvents = []
    updatePadCount()
  })

  // Pack chips
  document.querySelectorAll('[data-pack]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-pack]').forEach((c) => c.classList.remove('chip--active'))
      chip.classList.add('chip--active')
      currentPack = chip.dataset.pack
      document.getElementById('packName').textContent = packs[currentPack].name
      loopPads.clear()
      buildPads()
      // Re-trigger entrance animation
      requestAnimationFrame(() => {
        requestAnimationFrame(() => padGrid.classList.add('is-entering'))
      })
    })
  })

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', toggleTheme)

  // Info modal
  const modal = document.getElementById('infoModal')
  document.getElementById('infoBtn').addEventListener('click', () => modal.classList.add('is-open'))
  modal.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => modal.classList.remove('is-open'))
  })

  // Keyboard
  document.addEventListener('keydown', handleKey)
}

function handleKey(e) {
  const key = e.key.toLowerCase()
  if (key in keyToIndex) {
    e.preventDefault()
    triggerPad(keyToIndex[key])
    return
  }
  if (e.code === 'Space') {
    e.preventDefault()
    toggleLoopMode()
  } else if (key === 'r' && !e.repeat) {
    randomize()
  } else if (key === 't' && !e.repeat) {
    toggleTheme()
  } else if (e.key === 'Escape') {
    document.getElementById('infoModal').classList.remove('is-open')
  }
}

/* --- Theme --- */
function toggleTheme() {
  const html = document.documentElement
  const current = html.dataset.theme
  html.dataset.theme = current === 'dark' ? 'light' : 'dark'
}

/* --- Display Updates --- */
function updateFreqDisplay(val) {
  const el = document.getElementById('freqValue')
  if (typeof val === 'number') {
    el.textContent = Math.round(val) + 'Hz'
  } else {
    el.textContent = val.toUpperCase()
  }
}

function updatePadCount() {
  const active = loopPads.size
  document.getElementById('padsValue').textContent = active + ' / 16'
}

/* --- Visualizer --- */
const vizCanvas = document.getElementById('visualizer')
const vizCtx = vizCanvas.getContext('2d')
let vizW = 0, vizH = 0

function resizeVisualizer() {
  const rect = vizCanvas.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1
  vizCanvas.width = rect.width * dpr
  vizCanvas.height = rect.height * dpr
  vizCtx.scale(dpr, dpr)
  vizW = rect.width
  vizH = rect.height
}

let vizRotation = 0

function drawVisualizer() {
  requestAnimationFrame(drawVisualizer)

  vizCtx.clearRect(0, 0, vizW, vizH)

  if (!analyser) {
    drawIdleWave()
    return
  }

  analyser.getByteFrequencyData(dataArray)

  // Calculate energy for vinyl reactivity
  let energy = 0
  for (let i = 0; i < 32; i++) energy += dataArray[i]
  energy = energy / (32 * 255)

  // Update vinyl speed based on energy
  const vinyl = document.getElementById('vinyl')
  if (vinyl) {
    if (energy > 0.1) {
      vinyl.classList.add('is-reactive')
    } else {
      vinyl.classList.remove('is-reactive')
    }
  }

  const barCount = 64
  const barWidth = vizW / barCount
  const gap = 2
  const centerY = vizH * 0.55

  // Draw mirrored 3D-style bars from center
  for (let i = 0; i < barCount; i++) {
    const value = dataArray[i] || 0
    const barHeight = (value / 255) * vizH * 0.45
    const x = i * barWidth
    const colorIdx = Math.floor((i / barCount) * 16)
    const color = padColors[colorIdx] || '#e8c468'

    // Top bar (going up from center)
    const gradTop = vizCtx.createLinearGradient(0, centerY - barHeight, 0, centerY)
    gradTop.addColorStop(0, color)
    gradTop.addColorStop(1, color + '22')
    vizCtx.fillStyle = gradTop
    vizCtx.fillRect(x + gap / 2, centerY - barHeight, barWidth - gap, barHeight)

    // Bottom reflection (dimmer)
    const gradBot = vizCtx.createLinearGradient(0, centerY, 0, centerY + barHeight * 0.5)
    gradBot.addColorStop(0, color + '44')
    gradBot.addColorStop(1, color + '00')
    vizCtx.fillStyle = gradBot
    vizCtx.fillRect(x + gap / 2, centerY, barWidth - gap, barHeight * 0.5)

    // 3D top face highlight
    if (barHeight > 4) {
      vizCtx.fillStyle = color + 'cc'
      vizCtx.fillRect(x + gap / 2, centerY - barHeight, barWidth - gap, 2)
    }
  }

  // Center line
  vizCtx.strokeStyle = 'rgba(255,255,255,0.06)'
  vizCtx.lineWidth = 1
  vizCtx.beginPath()
  vizCtx.moveTo(0, centerY)
  vizCtx.lineTo(vizW, centerY)
  vizCtx.stroke()
}

let idlePhase = 0
function drawIdleWave() {
  idlePhase += 0.02
  vizCtx.strokeStyle = 'rgba(232, 196, 104, 0.15)'
  vizCtx.lineWidth = 1.5
  vizCtx.beginPath()
  for (let x = 0; x < vizW; x += 2) {
    const y = vizH / 2 + Math.sin(x * 0.02 + idlePhase) * 20 + Math.sin(x * 0.01 + idlePhase * 1.5) * 10
    if (x === 0) vizCtx.moveTo(x, y)
    else vizCtx.lineTo(x, y)
  }
  vizCtx.stroke()
}

/* --- Ambient Background Canvas --- */
const ambientCanvas = document.getElementById('ambient')
const ambientCtx = ambientCanvas.getContext('2d')
let ambW = 0, ambH = 0
let particles = []

function resizeAmbient() {
  const dpr = window.devicePixelRatio || 1
  ambientCanvas.width = window.innerWidth * dpr
  ambientCanvas.height = window.innerHeight * dpr
  ambientCtx.scale(dpr, dpr)
  ambW = window.innerWidth
  ambH = window.innerHeight
}

function initParticles() {
  particles = []
  const count = 40
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * ambW,
      y: Math.random() * ambH,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 0.5,
      color: padColors[Math.floor(Math.random() * 16)],
      alpha: Math.random() * 0.3 + 0.05,
    })
  }
}

function drawAmbient() {
  requestAnimationFrame(drawAmbient)
  ambientCtx.clearRect(0, 0, ambW, ambH)

  // Audio reactivity
  let energy = 0
  if (analyser) {
    analyser.getByteFrequencyData(dataArray)
    for (let i = 0; i < 32; i++) energy += dataArray[i]
    energy = energy / (32 * 255)
  }

  particles.forEach((p) => {
    const speed = 1 + energy * 3
    p.x += p.vx * speed
    p.y += p.vy * speed

    if (p.x < 0) p.x = ambW
    if (p.x > ambW) p.x = 0
    if (p.y < 0) p.y = ambH
    if (p.y > ambH) p.y = 0

    const radius = p.r * (1 + energy * 2)
    ambientCtx.beginPath()
    ambientCtx.arc(p.x, p.y, radius, 0, Math.PI * 2)
    ambientCtx.fillStyle = p.color + Math.floor(p.alpha * 255 * (0.5 + energy)).toString(16).padStart(2, '0')
    ambientCtx.fill()
  })
}

/* --- Custom Cursor --- */
function setupCursor() {
  const cursor = document.getElementById('cursor')
  const trail = document.getElementById('cursorTrail')
  let mouseX = 0, mouseY = 0
  let trailX = 0, trailY = 0

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
    cursor.style.left = mouseX + 'px'
    cursor.style.top = mouseY + 'px'
  })

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.15
    trailY += (mouseY - trailY) * 0.15
    trail.style.left = trailX + 'px'
    trail.style.top = trailY + 'px'
    requestAnimationFrame(animateTrail)
  }
  animateTrail()

  // Hover states
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('button, .pad, a, input, kbd')) {
      cursor.classList.add('is-active')
      trail.classList.add('is-active')
    }
  })
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('button, .pad, a, input, kbd')) {
      cursor.classList.remove('is-active')
      trail.classList.remove('is-active')
    }
  })
}

/* --- Reveal Animations --- */
function setupReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), i * 100)
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
}

/* --- 3D Pad Tilt --- */
function setupPadTilt() {
  padGrid.addEventListener('mousemove', (e) => {
    const pad = e.target.closest('.pad')
    if (!pad || pad.classList.contains('is-active')) return
    const rect = pad.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    pad.style.transform = `translateY(-3px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateZ(10px)`
  })
  padGrid.addEventListener('mouseleave', () => {
    padElements.forEach((p) => {
      if (!p.classList.contains('is-active')) p.style.transform = ''
    })
  })
}

/* --- Init --- */
function init() {
  buildPads()
  setupControls()
  setupCursor()
  setupReveals()
  setupPadTilt()
  setupParallax()

  // Trigger 3D pad entrance animation
  setTimeout(() => {
    padGrid.classList.add('is-entering')
  }, 1600)

  resizeVisualizer()
  resizeAmbient()
  initParticles()
  drawVisualizer()
  drawAmbient()

  window.addEventListener('resize', () => {
    resizeVisualizer()
    resizeAmbient()
  })

  // Hide loader
  setTimeout(() => {
    document.getElementById('loader').classList.add('is-hidden')
  }, 1400)

  // First interaction initializes audio
  document.addEventListener('pointerdown', () => {
    if (!audioCtx) initAudio()
  }, { once: true })
}

/* --- Parallax scroll for 3D depth --- */
function setupParallax() {
  let ticking = false
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const hero = document.querySelector('.hero__title')
        if (hero) {
          hero.style.transform = `translateZ(${scrollY * -0.3}px)`
          hero.style.opacity = Math.max(0, 1 - scrollY / 400)
        }
        // Tilt pad grid slightly based on scroll
        if (padGrid) {
          const rect = padGrid.getBoundingClientRect()
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const center = rect.top + rect.height / 2
            const offset = (center - window.innerHeight / 2) / window.innerHeight
            padGrid.style.transform = `rotateX(${offset * -5}deg)`
          }
        }
        ticking = false
      })
      ticking = true
    }
  })
}

init()
