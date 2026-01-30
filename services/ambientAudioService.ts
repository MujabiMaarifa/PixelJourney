
import { SceneType } from '../types';

let currentAmbientSource: AudioBufferSourceNode | null = null;
let currentGainNode: GainNode | null = null;
let currentFilterNode: BiquadFilterNode | null = null;

function createWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export function stopAmbient(fadeTime: number = 1.5) {
  if (currentGainNode) {
    const ctx = currentGainNode.context as AudioContext;
    currentGainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + fadeTime);
    setTimeout(() => {
      currentAmbientSource?.stop();
      currentAmbientSource = null;
    }, fadeTime * 1000);
  }
}

export function playAmbient(sceneType: SceneType, ctx: AudioContext) {
  stopAmbient(1.0); 

  const gainNode = ctx.createGain();
  const filterNode = ctx.createBiquadFilter();
  const noiseBuffer = createWhiteNoiseBuffer(ctx);
  const source = ctx.createBufferSource();

  source.buffer = noiseBuffer;
  source.loop = true;

  let baseGain = 0.05;
  let filterType: BiquadFilterType = 'lowpass';
  let filterFreq = 1000;
  let filterQ = 1;

  switch (sceneType) {
    case SceneType.POINTS:
      filterType = 'bandpass';
      filterFreq = 400;
      filterQ = 10;
      baseGain = 0.02;
      break;
    case SceneType.LINES:
    case SceneType.STRIP:
    case SceneType.LOOP:
      filterType = 'lowpass';
      filterFreq = 1500;
      baseGain = 0.03;
      break;
    case SceneType.POLYGON:
      filterType = 'lowpass';
      filterFreq = 200;
      baseGain = 0.04; // Deep hum for solid polygons
      break;
    case SceneType.DDA:
    case SceneType.BRESENHAM_LINE:
      filterType = 'notch';
      filterFreq = 800;
      baseGain = 0.02;
      break;
    case SceneType.WAVEFORM:
      filterType = 'peaking';
      filterFreq = 1000;
      baseGain = 0.03;
      break;
    case SceneType.FOREST:
      filterType = 'bandpass';
      filterFreq = 800;
      filterQ = 0.5;
      baseGain = 0.03;
      break;
    case SceneType.CITY:
      filterType = 'lowpass';
      filterFreq = 300;
      baseGain = 0.04;
      break;
    case SceneType.OCEAN:
      filterType = 'lowpass';
      filterFreq = 1500;
      baseGain = 0.02;
      break;
    default:
      baseGain = 0.01;
      filterFreq = 100;
  }

  filterNode.type = filterType;
  filterNode.frequency.value = filterFreq;
  filterNode.Q.value = filterQ;

  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(baseGain, ctx.currentTime + 2);

  source.connect(filterNode);
  filterNode.connect(gainNode);
  gainNode.connect(ctx.destination);

  source.start();

  currentAmbientSource = source;
  currentGainNode = gainNode;
  currentFilterNode = filterNode;
}
