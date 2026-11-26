// charts.js — hand-rolled SVG charts. No library, no network: every chart is
// drawn from the numbers passed in, so the site works fully offline.
function svgEl(tag, attrs, children) {
  const a = Object.entries(attrs || {}).map(([k, v]) => `${k}="${v}"`).join(' ');
  return `<${tag} ${a}>${children || ''}</${tag}>`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const ticks = [];
  for (let v = Math.ceil(min / s) * s; v <= max + 1e-9; v += s) ticks.push(v);
  return ticks;
}

export function lineChart(series, opts) {
  const { width = 640, height = 260, color = '#0b6b5e', label = '', unit = '' } = opts || {};
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const years = series.years, values = series.values;
  let min = Math.min(...values), max = Math.max(...values);
  if (min > 0 && min / max > 0.7) min = 0;
  if (min < 0) { min = Math.min(min * 1.15, min - 1); max = Math.max(max * 1.05, max + 0.2); }
  const ticks = niceTicks(min, max, 4);
  min = Math.min(min, ticks[0]); max = Math.max(max, ticks[ticks.length - 1]);
  const iw = width - padL - padR, ih = height - padT - padB;
  const x = (i) => padL + (iw * i) / (years.length - 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${padT + ih} ` + pts + ` ${x(years.length - 1).toFixed(1)},${padT + ih}`;
  let g = '';
  ticks.forEach((t) => {
    g += svgEl('line', { x1: padL, y1: y(t), x2: width - padR, y2: y(t), stroke: '#e3e0d6', 'stroke-width': 1 });
    g += svgEl('text', { x: padL - 8, y: y(t) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#6b675c' }, String(t));
  });
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      g += svgEl('text', { x: x(i), y: height - 8, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b675c' }, String(yr));
    }
  });
  g += svgEl('polygon', { points: area, fill: color, opacity: 0.12 });
  g += svgEl('polyline', { points: pts, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  values.forEach((v, i) => {
    g += svgEl('circle', { cx: x(i), cy: y(v), r: 3.5, fill: '#fff', stroke: color, 'stroke-width': 2 });
  });
  const last = values[values.length - 1];
  g += svgEl('text', { x: x(years.length - 1) - 4, y: y(last) - 10, 'text-anchor': 'end', 'font-size': 13, 'font-weight': 700, fill: '#123332' }, `${last}${unit}`);
  return svgEl('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label, class: 'chart' }, g);
}

export function barChart(items, opts) {
  const { width = 640, height = 300, color = '#0b6b5e', valueSuffix = '' } = opts || {};
  const padL = 150, padR = 56, padT = 8, padB = 8;
  const max = Math.max(...items.map((d) => d.value));
  const rowH = (height - padT - padB) / items.length;
  const barH = Math.min(20, rowH * 0.62);
  let g = '';
  items.forEach((d, i) => {
    const cy = padT + rowH * i + rowH / 2;
    const w = ((width - padL - padR) * d.value) / max;
    g += svgEl('text', { x: padL - 10, y: cy + 4, 'text-anchor': 'end', 'font-size': 12, fill: '#2b2a26' }, d.name);
    g += svgEl('rect', { x: padL, y: cy - barH / 2, width: Math.max(1, w).toFixed(1), height: barH, rx: 3, fill: color });
    g += svgEl('text', { x: padL + w + 8, y: cy + 4, 'font-size': 12, 'font-weight': 600, fill: '#123332' }, `${d.value}${valueSuffix}`);
  });
  return svgEl('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', class: 'chart' }, g);
}

export function donutChart(sectors, opts) {
  const { size = 300, colors = ['#0b6b5e', '#c98a1b', '#3d7ea6', '#7a5a9e', '#b4552d', '#4d8a3d', '#8a6d3b', '#54677a', '#a03d5c', '#2f7d6d', '#96865a'] } = opts || {};
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.58;
  const total = sectors.reduce((s, d) => s + d.share, 0);
  let a0 = -Math.PI / 2, paths = '';
  sectors.forEach((d, i) => {
    const a1 = a0 + (d.share / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}" stroke="#fbf9f4" stroke-width="2"/>`;
    a0 = a1;
  });
  const center = svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#123332' }, 'GDP by sector') +
    svgEl('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 12, fill: '#6b675c' }, '% of GDP, 2024');
  return svgEl('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': 'GDP by sector, 2024', class: 'chart donut' }, paths + center);
}

export function pyramidChart(groups, opts) {
  const { width = 640, height = 380 } = opts || {};
  const padL = 44, padR = 44, padT = 26, padB = 26;
  const max = Math.max(...groups.map((g) => Math.max(g.male, g.female)));
  const rowH = (height - padT - padB) / groups.length;
  const mid = padL + (width - padL - padR) / 2;
  const half = (width - padL - padR) / 2 - 8;
  let g = svgEl('text', { x: mid - half / 2, y: 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#0b6b5e' }, 'Male') +
    svgEl('text', { x: mid + half / 2, y: 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#a03d5c' }, 'Female');
  groups.forEach((d, i) => {
    const cy = padT + rowH * i + rowH / 2;
    const bh = Math.min(14, rowH * 0.7);
    const mw = (d.male / max) * half, fw = (d.female / max) * half;
    g += svgEl('rect', { x: mid - mw, y: cy - bh / 2, width: mw.toFixed(1), height: bh, fill: '#0b6b5e' });
    g += svgEl('rect', { x: mid, y: cy - bh / 2, width: fw.toFixed(1), height: bh, fill: '#a03d5c' });
    g += svgEl('rect', { x: mid - 19, y: cy - 8, width: 38, height: 16, rx: 3, fill: '#fbf9f4' });
    g += svgEl('text', { x: mid, y: cy + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: '#2b2a26' }, d.group);
    if (i % 4 === 0) {
      g += svgEl('text', { x: mid - mw - 6, y: cy + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#6b675c' }, `${d.male}%`);
      g += svgEl('text', { x: mid + fw + 6, y: cy + 4, 'font-size': 11, fill: '#6b675c' }, `${d.female}%`);
    }
  });
  g += svgEl('line', { x1: mid, y1: padT - 4, x2: mid, y2: height - padB, stroke: '#d8d4c8', 'stroke-width': 1 });
  return svgEl('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Population by age and sex, 2024', class: 'chart' }, g);
}

export function sparkline(values, opts) {
  const { width = 120, height = 32, color = '#0b6b5e' } = opts || {};
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${((width - 4) * i) / (values.length - 1) + 2},${(height - 4 - ((v - min) / span) * (height - 8)).toFixed(1)}`).join(' ');
  return svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'spark', 'aria-hidden': 'true' },
    svgEl('polyline', { points: pts, fill: 'none', stroke: color, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }));
}
