import { clamp } from './time.js';

const KEYFRAMES = [
  { time: 0, top: '#10192f', bottom: '#293951', glow: '#8d9dc2', cloud: '#77819e' },
  { time: 4.5, top: '#c87f70', bottom: '#eeb18d', glow: '#ffc286', cloud: '#e2a99a' },
  { time: 6, top: '#e58d70', bottom: '#f5c18b', glow: '#ffd393', cloud: '#ffe0bc' },
  { time: 9, top: '#70b7d0', bottom: '#d8e5c4', glow: '#fff0ad', cloud: '#fff8df' },
  { time: 12, top: '#5eafd0', bottom: '#c3e1d8', glow: '#fff4bd', cloud: '#fbf7e5' },
  { time: 16, top: '#70a9c5', bottom: '#f2c08d', glow: '#ffd28a', cloud: '#ffe1bd' },
  { time: 18.5, top: '#dc796c', bottom: '#eeb087', glow: '#ffb579', cloud: '#f5c09d' },
  { time: 20, top: '#302c4d', bottom: '#73536b', glow: '#d48b89', cloud: '#b18b9c' },
  { time: 24, top: '#10192f', bottom: '#293951', glow: '#8d9dc2', cloud: '#77819e' }
];

function parseHex(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16));
}

function toHex(rgb) {
  return `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;
}

export function colorLerp(from, to, amount) {
  const a = parseHex(from);
  const b = parseHex(to);
  return toHex(a.map((channel, index) => channel + (b[index] - channel) * amount));
}

function interpolateFrame(time) {
  let left = KEYFRAMES[0];
  let right = KEYFRAMES[KEYFRAMES.length - 1];
  for (let index = 1; index < KEYFRAMES.length; index += 1) {
    if (time <= KEYFRAMES[index].time) {
      left = KEYFRAMES[index - 1];
      right = KEYFRAMES[index];
      break;
    }
  }
  const amount = clamp((time - left.time) / (right.time - left.time), 0, 1);
  return {
    top: colorLerp(left.top, right.top, amount),
    bottom: colorLerp(left.bottom, right.bottom, amount),
    glow: colorLerp(left.glow, right.glow, amount),
    cloud: colorLerp(left.cloud, right.cloud, amount)
  };
}

function daylightAt(time) {
  const sunrise = 4.8;
  const sunset = 19.2;
  if (time < sunrise || time > sunset) return 0;
  return Math.sin(Math.PI * (time - sunrise) / (sunset - sunrise));
}

function arcPosition(time, start, duration) {
  const progress = (((time - start) / duration) % 1 + 1) % 1;
  return {
    x: 0.15 + progress * 0.8,
    y: 0.44 - Math.sin(progress * Math.PI) * 0.34
  };
}

function nightVisibility(time) {
  if (time < 4.5 || time >= 20.5) return 0.9;
  if (time < 5.2) return 0.9 * (1 - (time - 4.5) / 0.7);
  if (time < 18.5) return 0;
  return 0.9 * Math.min(1, (time - 18.5) / 2);
}

export function getSkyState(time) {
  const t = clamp(time, 0, 24);
  const daylight = daylightAt(t);
  const night = 1 - daylight;
  const sun = arcPosition(t, 5, 14);
  const moon = arcPosition(t, 19, 10);
  const frame = interpolateFrame(t);
  const lowSun = Math.max(0, 1 - Math.abs(t - 12) / 7);
  const shadowLength = 0.12 + (1 - daylight) * 0.42 + (1 - lowSun) * daylight * 0.5;
  const shadowSkew = (0.5 - sun.x) * (1 - daylight) * 70;

  return {
    ...frame,
    sun,
    moon,
    daylight,
    night,
    starOpacity: nightVisibility(t),
    sunOpacity: daylight > 0.03 ? 1 : 0,
    moonOpacity: nightVisibility(t),
    lightIntensity: daylight,
    shadowLength,
    shadowAngle: Math.atan2(sun.y - 0.57, sun.x - 0.5) * 180 / Math.PI,
    shadowSkew
  };
}

export function getPhase(time) {
  if (time < 4.8) return 'Before dawn';
  if (time < 7) return 'First light';
  if (time < 10) return 'Morning';
  if (time < 15) return 'High noon';
  if (time < 17.5) return 'Afternoon';
  if (time < 19.5) return 'Golden hour';
  if (time < 21) return 'Blue hour';
  return 'Night';
}
