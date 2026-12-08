export const DAY_HOURS = 24;
export const INITIAL_TIME = 5;

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function scrollProgressToTime(scrollTop, maxScroll) {
  if (maxScroll <= 0) return INITIAL_TIME;
  return clamp(scrollTop / maxScroll, 0, 1) * DAY_HOURS;
}

export function timeToScrollTop(time, maxScroll) {
  return (clamp(time, 0, DAY_HOURS) / DAY_HOURS) * Math.max(0, maxScroll);
}

export function lerp(current, target, amount) {
  return current + (target - current) * amount;
}

export function getMaxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

export function setScrollTime(time, behavior = 'auto') {
  window.scrollTo({ top: timeToScrollTop(time, getMaxScroll()), behavior });
}
