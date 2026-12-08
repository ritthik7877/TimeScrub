import '../style.css';
import { getMaxScroll, INITIAL_TIME, lerp, scrollProgressToTime, setScrollTime } from './time.js';
import { getPhase, getSkyState } from './sky.js';
import { mountScene } from './scene.js';
import { initUI } from './ui.js';

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.history.scrollRestoration = 'manual';
const sceneTarget = document.querySelector('#scene-root');
mountScene(sceneTarget);

let targetTime = INITIAL_TIME;
let currentTime = INITIAL_TIME;
let previousFrame = 0;
let initialized = false;
const ui = initUI((time) => {
  targetTime = time;
  setScrollTime(time);
});

function setVariable(name, value) {
  root.style.setProperty(name, typeof value === 'number' ? value.toFixed(4) : value);
}

function updateScene(time) {
  const state = getSkyState(time);
  const nightFactor = state.night;
  const sunsetProgress = Math.max(0, Math.min(1, (time - 18.1) / 2.4));
  const carWindow = time >= 8.15 && time <= 8.75 || time >= 17.1 && time <= 17.8;
  const carProgress = time >= 17 ? (time - 17.1) / 0.7 : (time - 8.15) / 0.6;
  const normalizedCar = ((carProgress % 1) + 1) % 1;
  const commuterOpacity = Math.max(0, 1 - Math.abs(time - 8.5) / 1.1) * 0.9 + Math.max(0, 1 - Math.abs(time - 17.4) / 1) * 0.7;
  setVariable('--time', time);
  setVariable('--time-progress', `${(time / 24 * 100).toFixed(3)}%`);
  setVariable('--sky-top', state.top);
  setVariable('--sky-bottom', state.bottom);
  setVariable('--sun-x', state.sun.x * 1440);
  setVariable('--sun-y', state.sun.y * 900);
  setVariable('--moon-x', state.moon.x * 1440);
  setVariable('--moon-y', state.moon.y * 900);
  setVariable('--sun-opacity', state.sunOpacity);
  setVariable('--moon-opacity', state.moonOpacity);
  setVariable('--sun-glow', state.glow);
  setVariable('--cloud-tint', state.cloud);
  setVariable('--star-opacity', state.starOpacity);
  setVariable('--shadow-angle', `${state.shadowAngle.toFixed(1)}deg`);
  setVariable('--shadow-skew', `${state.shadowSkew.toFixed(1)}deg`);
  setVariable('--shadow-length', state.shadowLength);
  setVariable('--shadow-opacity', 0.04 + state.lightIntensity * 0.2);
  setVariable('--light-intensity', state.lightIntensity);
  setVariable('--window-glow', sunsetProgress * nightFactor);
  setVariable('--window-early', Math.max(0, Math.min(1, (time - 18.15) / 0.9)));
  setVariable('--window-middle', Math.max(0, Math.min(1, (time - 18.55) / 0.9)));
  setVariable('--window-late', Math.max(0, Math.min(1, (time - 18.95) / 0.9)));
  setVariable('--lamp-glow', Math.max(0, Math.min(1, (time - 18.3) / 1.1)) * (time > 5 && time < 18 ? 0 : 1));
  setVariable('--cloud-drift', reducedMotion ? '0px' : `${(time * 18) % 260}px`);
  setVariable('--commuter-opacity', commuterOpacity);
  setVariable('--commuter-play-state', commuterOpacity > 0.1 && !reducedMotion ? 'running' : 'paused');
  setVariable('--baker-opacity', time >= 5.8 && time <= 14 ? 1 : 0);
  setVariable('--lamplighter-opacity', Math.max(0, 1 - Math.abs(time - 19.1) / 0.8));
  setVariable('--cat-sleep-opacity', time >= 10 && time < 18 ? 1 : 0);
  setVariable('--cat-prowl-opacity', time >= 21 || time < 4.5 ? 1 : 0);
  setVariable('--car-x', `${-260 + normalizedCar * 1900}px`);
  setVariable('--car-opacity', carWindow ? Math.max(0, Math.sin(Math.PI * normalizedCar)) : 0);

  ui.update(time, getPhase(time));
}

function animate(timestamp) {
  if (!initialized) {
    initialized = true;
    previousFrame = timestamp;
  }
  const elapsed = Math.min(64, timestamp - previousFrame);
  const smoothing = 1 - Math.exp(-elapsed / (reducedMotion ? 1 : 110));
  currentTime = lerp(currentTime, targetTime, smoothing);
  if (Math.abs(targetTime - currentTime) < 0.001) currentTime = targetTime;
  updateScene(currentTime);
  previousFrame = timestamp;
  requestAnimationFrame(animate);
}

function syncScrollTarget() {
  targetTime = scrollProgressToTime(window.scrollY, getMaxScroll());
}

window.addEventListener('scroll', syncScrollTarget, { passive: true });
window.addEventListener('resize', syncScrollTarget);
setScrollTime(INITIAL_TIME);
syncScrollTarget();
requestAnimationFrame(animate);
