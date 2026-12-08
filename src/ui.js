import { clamp, setScrollTime } from './time.js';

const formatClock = (time) => {
  const totalMinutes = Math.round(time * 60) % 1440;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return {
    text: `${String(hours % 12 || 12).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    period: hours < 12 ? 'AM' : 'PM',
    icon: hours >= 5 && hours < 20 ? '☀' : '☾'
  };
};

export function initUI(onTimeChange) {
  const handle = document.querySelector('#scrubber-handle');
  const scrubber = document.querySelector('#scrubber');
  let dragging = false;
  let lastClockText = '';
  let lastPhase = '';
  let lastAriaValue = '';
  let lastAriaPhase = '';

  function setFromPointer(event) {
    const bounds = scrubber.getBoundingClientRect();
    const progress = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
    onTimeChange(progress * 24);
  }

  scrubber.addEventListener('pointerdown', (event) => {
    dragging = true;
    scrubber.setPointerCapture(event.pointerId);
    setFromPointer(event);
  });
  scrubber.addEventListener('pointermove', (event) => {
    if (dragging) setFromPointer(event);
  });
  scrubber.addEventListener('pointerup', () => { dragging = false; });
  scrubber.addEventListener('pointercancel', () => { dragging = false; });

  window.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const current = Number(document.documentElement.style.getPropertyValue('--time')) || 0;
    onTimeChange(clamp(current + (event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -0.25 : 0.25), 0, 24));
  });

  return {
    update(time, phase) {
      const clock = formatClock(time);
      const clockText = `${clock.text} ${clock.period}`;
      if (clockText !== lastClockText) {
        document.querySelector('#clock-time').textContent = clock.text;
        document.querySelector('#clock-period').textContent = clock.period;
        document.querySelector('#clock-icon').textContent = clock.icon;
        lastClockText = clockText;
      }
      if (phase !== lastPhase) {
        document.querySelector('#phase-label').textContent = phase;
        lastPhase = phase;
      }
      const ariaValue = String(Math.round(time * 60) % 1440);
      if (ariaValue !== lastAriaValue || phase !== lastAriaPhase) {
        handle.setAttribute('aria-valuenow', ariaValue);
        handle.setAttribute('aria-valuetext', `${clockText}, ${phase}`);
        lastAriaValue = ariaValue;
        lastAriaPhase = phase;
      }
    }
  };
}
