const NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs = {}) {
  const element = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function person(className, x, y, color, scale = 1) {
  const group = svg('g', { class: className, transform: `translate(${x} ${y}) scale(${scale})` });
  group.append(
    svg('circle', { cx: 0, cy: -15, r: 4.5, fill: '#e7aa81' }),
    svg('path', { d: 'M-6-10 Q0-14 6-10 L8 3 5 4 4 16 0 16 -1 4 -4 16 -8 16 -5 3Z', fill: color }),
    svg('path', { d: 'M-5 0 -11 8 M5 0 11 8', fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round' })
  );
  return group;
}

export function createCharacters() {
  const group = svg('g', { class: 'characters' });
  group.append(
    person('baker', 455, 657, '#f3e5c9', 1.05),
    person('commuters', 580, 665, '#465c74', 0.92),
    person('commuters', 612, 665, '#bb765a', 0.88),
    person('lamplighter', 1002, 668, '#344353', 1),
    svg('g', { class: 'cat-sleep', transform: 'translate(766 686)' }),
    svg('g', { class: 'cat-prowl', transform: 'translate(770 684)' })
  );
  const sleepingCat = group.querySelector('.cat-sleep');
  sleepingCat.append(
    svg('ellipse', { cx: 0, cy: 0, rx: 17, ry: 7, fill: '#b96949' }),
    svg('circle', { cx: 11, cy: -5, r: 6, fill: '#c47a56' }),
    svg('path', { d: 'M7-9 8-15 12-10 M14-10 18-14 18-7', fill: '#c47a56' }),
    svg('path', { d: 'M-14-2 Q-25-3-21-9', fill: 'none', stroke: '#b96949', 'stroke-width': 3, 'stroke-linecap': 'round' })
  );
  const prowlingCat = group.querySelector('.cat-prowl');
  prowlingCat.append(
    svg('ellipse', { cx: 0, cy: -4, rx: 14, ry: 6, fill: '#b96949' }),
    svg('circle', { cx: 12, cy: -9, r: 5, fill: '#c47a56' }),
    svg('path', { d: 'M9-13 9-19 13-14 M15-13 19-17 18-11', fill: '#c47a56' }),
    svg('path', { d: 'M-5 0-6 7 M6 0 8 7 M-13-5 Q-23-8-20-15', fill: 'none', stroke: '#b96949', 'stroke-width': 2.5, 'stroke-linecap': 'round' })
  );
  return group;
}

export function createVehicle() {
  const car = svg('g', { class: 'car', transform: 'translate(0 719)' });
  car.append(
    svg('path', { d: 'M-80 0  -72-18 -51-23 -37-39 25-39 42-21 68-16 78-3 76 8-80 8Z', fill: '#d76951' }),
    svg('path', { d: 'M-30-35 22-35 36-21-44-21Z', fill: '#c5e0dc' }),
    svg('circle', { cx: -49, cy: 7, r: 11, fill: '#29394a' }),
    svg('circle', { cx: 47, cy: 7, r: 11, fill: '#29394a' }),
    svg('circle', { cx: -49, cy: 7, r: 4, fill: '#f3d9af' }),
    svg('circle', { cx: 47, cy: 7, r: 4, fill: '#f3d9af' }),
    svg('rect', { x: 67, y: -11, width: 8, height: 5, rx: 2, fill: '#f5dd9f' })
  );
  return car;
}
