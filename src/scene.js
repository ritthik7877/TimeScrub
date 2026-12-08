import { createCharacters, createVehicle } from './characters.js';

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}) => {
  const element = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
};

function add(parent, tag, attrs, text) {
  const element = svg(tag, attrs);
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

function seeded(index) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function drawStars(parent) {
  const stars = add(parent, 'g', { class: 'stars' });
  for (let index = 0; index < 70; index += 1) {
    const x = 70 + seeded(index + 1) * 1300;
    const y = 30 + seeded(index + 101) * 360;
    const radius = 0.7 + seeded(index + 201) * 1.5;
    const star = add(stars, 'circle', {
      class: 'star',
      cx: x.toFixed(1),
      cy: y.toFixed(1),
      r: radius.toFixed(1),
      fill: '#fff5db',
      style: `--twinkle:${(2 + seeded(index + 301) * 4).toFixed(2)}s;animation-delay:${(seeded(index + 401) * 3).toFixed(2)}s`
    });
    star.setAttribute('aria-hidden', 'true');
  }
}

function drawCloud(parent, x, y, scale, className) {
  const cloud = add(parent, 'g', { class: `cloud ${className}`, transform: `translate(${x} ${y}) scale(${scale})` });
  add(cloud, 'path', { d: 'M0 19 Q0 8 12 8 Q16-4 29 1 Q37-9 49 1 Q61-1 64 10 Q77 8 79 19 Q78 27 68 27 H12 Q0 27 0 19Z' });
}

function drawWindows(parent, x, y, cols, rows, width, height, index) {
  const group = add(parent, 'g', { class: 'windows' });
  const gap = 9;
  const cellW = (width - gap * (cols + 1)) / cols;
  const cellH = (height - gap * (rows + 1)) / rows;
  let cellIndex = 0;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const threshold = 0.25 + seeded(index * 100 + cellIndex) * 0.5;
      add(group, 'rect', {
        class: `window ${threshold < 0.34 ? 'window-early' : threshold < 0.67 ? 'window-middle' : 'window-late'}`,
        x: x + gap + col * (cellW + gap),
        y: y + gap + row * (cellH + gap),
        width: cellW,
        height: cellH,
        rx: 1.5,
      });
      cellIndex += 1;
    }
  }
}

function drawBuilding(parent, building, index) {
  const { x, y, width, height, color, roof } = building;
  add(parent, 'path', { d: `M${x} 756 H${x + width} L${x + width + 36} 794 H${x - 36}Z`, fill: '#445164', class: 'shadow' });
  const shape = add(parent, 'g', {});
  if (roof === 'gable') {
    add(shape, 'path', { d: `M${x - 10} ${y + 27} ${x + width / 2} ${y - 24} ${x + width + 10} ${y + 27} V${y + height} H${x - 10}Z`, fill: color });
  } else {
    add(shape, 'rect', { x, y, width, height, fill: color });
    add(shape, 'rect', { x: x - 5, y: y - 9, width: width + 10, height: 12, fill: roof || '#a96954' });
  }
  add(shape, 'rect', { x: x + 7, y: y + height - 32, width: width - 14, height: 7, fill: 'rgb(64 56 60 / 20%)' });
  drawWindows(shape, x + 7, y + 23, Math.max(1, Math.floor(width / 42)), Math.max(1, Math.floor((height - 45) / 48)), width - 14, height - 48, index);
  add(shape, 'rect', { x: x + width * 0.42, y: y + height - 47, width: width * 0.18, height: 47, rx: 2, fill: '#614d4a' });
}

function drawCafe(parent) {
  const g = add(parent, 'g', { class: 'cafe' });
  add(g, 'rect', { x: 337, y: 495, width: 190, height: 261, fill: '#d9b495' });
  add(g, 'rect', { x: 327, y: 481, width: 210, height: 23, fill: '#8c5b4d' });
  add(g, 'rect', { x: 351, y: 454, width: 160, height: 32, rx: 2, fill: '#f6dfbd' });
  add(g, 'text', { x: 431, y: 477, 'text-anchor': 'middle', fill: '#6e5149', 'font-size': 17, 'font-family': 'Georgia,serif', 'letter-spacing': 3 }, 'MORNING');
  for (let index = 0; index < 7; index += 1) {
    add(g, 'path', { d: `M${337 + index * 27} 505h27v34q-13 12-27 0Z`, fill: index % 2 ? '#f1d8b8' : '#bf725b' });
  }
  add(g, 'rect', { x: 350, y: 551, width: 74, height: 88, rx: 3, fill: '#8c6654' });
  add(g, 'rect', { x: 357, y: 558, width: 60, height: 72, fill: '#afd0c7' });
  add(g, 'path', { d: 'M387 558v72M357 594h60', stroke: '#f4e3bf', 'stroke-width': 4 });
  add(g, 'rect', { x: 441, y: 551, width: 68, height: 205, fill: '#ad795e' });
  add(g, 'rect', { x: 451, y: 558, width: 48, height: 77, fill: '#eed19c', class: 'window window-early' });
  add(g, 'rect', { x: 459, y: 650, width: 49, height: 106, fill: '#624c45' });
  add(g, 'circle', { cx: 497, cy: 704, r: 3, fill: '#eecb8e' });
  add(g, 'path', { d: 'M341 755h180', stroke: '#8b6555', 'stroke-width': 7 });
}

function drawBusStop(parent) {
  const g = add(parent, 'g', {});
  add(g, 'path', { d: 'M1068 586h116l-11-18h-94Z', fill: '#516879' });
  add(g, 'rect', { x: 1076, y: 586, width: 5, height: 157, fill: '#65777c' });
  add(g, 'rect', { x: 1170, y: 586, width: 5, height: 157, fill: '#65777c' });
  add(g, 'rect', { x: 1081, y: 598, width: 89, height: 91, fill: '#b7d4cb', opacity: '.62', stroke: '#eff0d6', 'stroke-width': 3 });
  add(g, 'rect', { x: 1090, y: 610, width: 24, height: 42, rx: 2, fill: '#e6e1ca' });
  add(g, 'circle', { cx: 1102, cy: 621, r: 5, fill: '#e89961' });
  add(g, 'path', { d: 'M1093 643h18M1098 652h8', stroke: '#849a91', 'stroke-width': 2 });
  add(g, 'rect', { x: 1059, y: 742, width: 121, height: 9, rx: 4, fill: '#65777c' });
}

function drawLamp(parent, x) {
  const lamp = add(parent, 'g', { class: 'lamp' });
  add(lamp, 'path', { d: `M${x - 18} 758 ${x + 18} 758 ${x + 9} 750 ${x - 9} 750Z`, fill: '#45515c' });
  add(lamp, 'rect', { x: x - 2, y: 551, width: 4, height: 200, fill: '#4d5a5d' });
  add(lamp, 'path', { d: `M${x - 2} 563v-27q0-12 12-12h11v5h-10q-8 0-8 8v26Z`, fill: '#4d5a5d' });
  add(lamp, 'path', { d: `M${x + 3} 530h27v30h-27Z`, fill: '#4d5a5d' });
  add(lamp, 'path', { d: `M${x} 533h33l-5-8h-23Z`, fill: '#4d5a5d' });
  add(lamp, 'ellipse', { class: 'lamp-light lamp-halo', cx: x + 17, cy: 558, rx: 54, ry: 52 });
  add(lamp, 'rect', { class: 'lamp-light lamp-bulb', x: x + 8, y: 538, width: 15, height: 17, rx: 6 });
}

function drawTree(parent) {
  const g = add(parent, 'g', {});
  add(g, 'path', { d: 'M914 718q18-96 4-151h42q-18 83 11 151Z', fill: '#7d5a4b' });
  [
    [916, 540, 56, '#6c8b73'], [879, 571, 48, '#789778'], [950, 577, 52, '#719174'],
    [907, 595, 46, '#829b78'], [965, 535, 43, '#7b9678']
  ].forEach(([x, y, radius, color]) => add(g, 'circle', { cx: x, cy: y, r: radius, fill: color }));
}

function drawBackground() {
  const root = svg('svg', { class: 'street-scene', viewBox: '0 0 1440 900', preserveAspectRatio: 'xMidYMid slice', role: 'img', 'aria-label': 'A hand-drawn neighborhood street with shops, a bus stop, trees and neighbors' });
  const defs = add(root, 'defs', {});
  const gradient = add(defs, 'linearGradient', { id: 'sky-gradient', x1: '0', y1: '0', x2: '0', y2: '1' });
  add(gradient, 'stop', { offset: '0%', 'stop-color': 'var(--sky-top)' });
  add(gradient, 'stop', { offset: '100%', 'stop-color': 'var(--sky-bottom)' });
  add(root, 'rect', { width: 1440, height: 900, fill: 'url(#sky-gradient)' });
  drawStars(root);
  const clouds1 = add(root, 'g', { class: 'cloud-layer-one' });
  drawCloud(clouds1, 150, 210, 1.1, 'cloud-one');
  drawCloud(clouds1, 1000, 150, 0.9, 'cloud-two');
  const clouds2 = add(root, 'g', { class: 'cloud-layer-two' });
  drawCloud(clouds2, 530, 290, 0.72, 'cloud-three');
  drawCloud(clouds2, 1260, 265, 0.6, 'cloud-four');

  add(root, 'circle', { class: 'sun-aura sun', cx: 'var(--sun-x)', cy: 'var(--sun-y)', r: 91 });
  add(root, 'circle', { class: 'sun-disc sun', cx: 'var(--sun-x)', cy: 'var(--sun-y)', r: 37 });
  add(root, 'g', { class: 'moon' });
  const moon = root.querySelector('.moon');
  add(moon, 'circle', { cx: 'var(--moon-x)', cy: 'var(--moon-y)', r: 27, fill: '#f0edda' });
  add(moon, 'circle', { cx: 'var(--moon-x)', cy: 'var(--moon-y)', r: 24, fill: 'var(--sky-top)', transform: 'translate(10 -8)' });

  const distant = add(root, 'g', { class: 'distant' });
  [
    [0, 418, 150, 188, '#9a9790'], [133, 378, 164, 228, '#a49d90'], [279, 420, 120, 186, '#93948c'],
    [400, 355, 170, 251, '#a5a08f'], [557, 408, 133, 198, '#92938b'], [690, 366, 170, 240, '#a5a08f'],
    [853, 410, 125, 196, '#92938b'], [981, 354, 185, 252, '#9f9b8d'], [1159, 404, 149, 202, '#95958c'],
    [1306, 370, 160, 236, '#a29c8d']
  ].forEach((building, index) => drawBuilding(distant, { x: building[0], y: building[1], width: building[2], height: building[3], color: building[4], roof: index % 2 ? '#928578' : 'gable' }, index));
  add(root, 'path', { d: 'M0 624Q210 597 405 624T800 617T1170 624T1440 608V900H0Z', fill: '#c4b397' });

  const middle = add(root, 'g', { class: 'middle' });
  drawBuilding(middle, { x: -18, y: 469, width: 181, height: 291, color: '#b7866a', roof: 'gable' }, 12);
  drawBuilding(middle, { x: 150, y: 429, width: 181, height: 331, color: '#c69a77', roof: '#936857' }, 13);
  drawCafe(middle);
  drawBuilding(middle, { x: 524, y: 448, width: 173, height: 308, color: '#b9947a', roof: 'gable' }, 15);
  drawBuilding(middle, { x: 1210, y: 447, width: 220, height: 313, color: '#bd8d71', roof: '#8e6655' }, 16);
  drawTree(middle);
  drawBusStop(middle);

  const foreground = add(root, 'g', { class: 'foreground' });
  add(foreground, 'path', { d: 'M0 755Q300 738 620 760T1090 748T1440 759V900H0Z', fill: '#8d8a79' });
  add(foreground, 'path', { d: 'M0 808Q380 785 710 811T1440 806V900H0Z', fill: '#77796f' });
  add(foreground, 'path', { d: 'M0 800Q360 780 715 801T1440 797', fill: 'none', stroke: '#e2c99e', 'stroke-width': 4 });
  for (let index = 0; index < 7; index += 1) {
    add(foreground, 'path', { d: `M${90 + index * 220} 860h92`, stroke: '#d7c49f', 'stroke-width': 5, opacity: '.68' });
  }
  [267, 659, 1031, 1251].forEach((x) => drawLamp(foreground, x));
  foreground.append(createCharacters(), createVehicle());

  add(root, 'path', { d: 'M0 757Q340 724 664 756T1440 747V770Q360 755 0 780Z', fill: '#454c4d', class: 'shadow' });
  return root;
}

export function mountScene(target) {
  target.replaceChildren(drawBackground());
}
