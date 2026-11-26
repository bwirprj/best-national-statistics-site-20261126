// Nusa Angka - one job: draw the site's charts as plain SVG strings.
// No chart library, no remote assets: every axis, tick and label is generated
// from the numbers handed in by the pages.

const INK = '#23384a';
const MUTED = '#6b7c8a';
const GRID = '#d9e0df';
const TEAL = '#0b7a75';
const CORAL = '#dd6847';

function escapeText(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceStep(raw) {
  const exponent = Math.floor(Math.log10(raw));
  const fraction = raw / 10 ** exponent;
  const rounded = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return rounded * 10 ** exponent;
}

function scale(values, forced) {
  if (forced && forced.length === 2) {
    const [min, max] = forced;
    const step = (max - min) / 4;
    return { min, max, step };
  }
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  if (lowest === highest) return { min: lowest - 1, max: highest + 1, step: 0.5 };
  const step = niceStep((highest - lowest) / 4);
  return { min: Math.floor(lowest / step) * step, max: Math.ceil(highest / step) * step, step };
}

function gridLine(x1, y1, x2, y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GRID}" stroke-width="1"/>`;
}

// A line chart with labelled axes. Each point carries its own tooltip title.
export function lineChart(points, options = {}) {
  const width = options.width ?? 760;
  const height = options.height ?? 288;
  const left = 66;
  const right = 22;
  const top = 16;
  const bottom = 58;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const key = options.key ?? 'value';
  const valid = points.filter((point) => typeof point[key] === 'number');
  const bounds = scale(valid.map((point) => point[key]), options.domain);
  const format = options.format ?? ((value) => String(value));
  const x = (index) => left + (plotW * index) / Math.max(points.length - 1, 1);
  const y = (value) => top + plotH - ((value - bounds.min) / (bounds.max - bounds.min)) * plotH;
  const labelEvery = points.length > 8 ? 2 : 1;
  const parts = [`<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeText(options.aria ?? 'Line chart')}">`];

  for (let tick = bounds.min; tick <= bounds.max + 1e-9; tick += bounds.step) {
    const lineY = y(tick);
    parts.push(gridLine(left, lineY, width - right, lineY));
    parts.push(`<text class="tick" x="${left - 10}" y="${lineY + 4}" text-anchor="end">${escapeText(format(tick))}</text>`);
  }
  parts.push(gridLine(left, top, left, top + plotH));
  parts.push(gridLine(left, top + plotH, width - right, top + plotH));

  points.forEach((point, index) => {
    if (index % labelEvery !== 0 && index !== points.length - 1) return;
    parts.push(`<text class="tick" x="${x(index)}" y="${top + plotH + 20}" text-anchor="middle">${point.year}</text>`);
  });

  const path = valid.map((point) => `${x(points.indexOf(point))},${y(point[key])}`).join(' ');
  if (options.area !== false && valid.length > 1) {
    const firstX = x(points.indexOf(valid[0]));
    const lastX = x(points.indexOf(valid[valid.length - 1]));
    const base = top + plotH;
    parts.push(`<polygon points="${firstX},${base} ${path} ${lastX},${base}" fill="${options.fill ?? '#c9e3df'}" opacity="0.55"/>`);
  }
  parts.push(`<polyline points="${path}" fill="none" stroke="${options.color ?? TEAL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);
  valid.forEach((point) => {
    parts.push(`<circle cx="${x(points.indexOf(point))}" cy="${y(point[key])}" r="4.5" fill="#fffdf7" stroke="${options.color ?? TEAL}" stroke-width="2.5"><title>${point.year}: ${escapeText(format(point[key]))}</title></circle>`);
  });

  parts.push(`<text class="axis-title" x="${left + plotW / 2}" y="${height - 8}" text-anchor="middle">${escapeText(options.xLabel ?? 'Year')}</text>`);
  parts.push(`<text class="axis-title" transform="translate(17 ${top + plotH / 2}) rotate(-90)" text-anchor="middle">${escapeText(options.yLabel ?? 'Value')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}

// Horizontal bar chart with a value label on every bar and a numeric axis.
export function barChart(items, options = {}) {
  const width = options.width ?? 760;
  const labelWidth = options.labelWidth ?? 156;
  const barHeight = options.barHeight ?? 26;
  const gap = 14;
  const top = 12;
  const bottom = 48;
  const right = 76;
  const rowHeight = barHeight + gap;
  const height = top + items.length * rowHeight + bottom;
  const trackStart = labelWidth;
  const trackEnd = width - right;
  const trackW = trackEnd - trackStart;
  const bounds = scale(items.map((item) => item.value), options.domain);
  const format = options.format ?? ((value) => String(value));
  const parts = [`<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeText(options.aria ?? 'Bar chart')}">`];

  for (let tick = bounds.min; tick <= bounds.max + 1e-9; tick += bounds.step) {
    const lineX = trackStart + ((tick - bounds.min) / (bounds.max - bounds.min)) * trackW;
    parts.push(gridLine(lineX, top, lineX, top + items.length * rowHeight - gap));
    parts.push(`<text class="tick" x="${lineX}" y="${height - bottom + 20}" text-anchor="middle">${escapeText(format(tick))}</text>`);
  }

  items.forEach((item, index) => {
    const barY = top + index * rowHeight;
    const barW = Math.max(((item.value - bounds.min) / (bounds.max - bounds.min)) * trackW, 2);
    parts.push(`<text class="bar-label" x="${labelWidth - 12}" y="${barY + barHeight / 2 + 5}" text-anchor="end">${escapeText(item.label)}</text>`);
    parts.push(`<rect x="${trackStart}" y="${barY}" width="${trackW}" height="${barHeight}" rx="5" fill="#e8eeec"/>`);
    parts.push(`<rect x="${trackStart}" y="${barY}" width="${barW}" height="${barHeight}" rx="5" fill="${index === 0 ? TEAL : options.color ?? '#4b9a91'}"><title>${escapeText(item.label)}: ${escapeText(format(item.value))}</title></rect>`);
    parts.push(`<text class="bar-value" x="${trackStart + barW + 8}" y="${barY + barHeight / 2 + 5}">${escapeText(format(item.value))}</text>`);
  });

  parts.push(`<text class="axis-title" x="${trackStart + trackW / 2}" y="${height - 8}" text-anchor="middle">${escapeText(options.xLabel ?? 'Value')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}

// A single 100 percent bar, used for the age split.
export function stackedBar(items, options = {}) {
  const width = options.width ?? 760;
  const height = options.height ?? 128;
  const left = 24;
  const right = width - 24;
  const barY = 30;
  const barH = 46;
  const colors = options.colors ?? [TEAL, '#4b9a91', CORAL];
  const parts = [`<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeText(options.aria ?? 'Stacked percentage bar')}">`];
  let cursor = left;

  items.forEach((item, index) => {
    const segmentWidth = ((right - left) * item.value) / 100;
    parts.push(`<rect x="${cursor}" y="${barY}" width="${segmentWidth}" height="${barH}" fill="${colors[index % colors.length]}"><title>${escapeText(item.label)}: ${item.value}%</title></rect>`);
    if (segmentWidth > 64) {
      parts.push(`<text class="stack-value" x="${cursor + segmentWidth / 2}" y="${barY + barH / 2 + 7}" text-anchor="middle">${item.value}%</text>`);
    }
    const dotX = left + index * ((right - left) / 3);
    parts.push(`<rect x="${dotX}" y="${barY + barH + 18}" width="12" height="12" rx="3" fill="${colors[index % colors.length]}"/>`);
    parts.push(`<text class="tick" x="${dotX + 19}" y="${barY + barH + 29}">${escapeText(item.label)}</text>`);
    cursor += segmentWidth;
  });

  [0, 25, 50, 75, 100].forEach((tick) => {
    const lineX = left + ((right - left) * tick) / 100;
    parts.push(`<text class="tick" x="${lineX}" y="${barY - 9}" text-anchor="middle">${tick}%</text>`);
  });
  parts.push(`<text class="axis-title" x="${width / 2}" y="${height - 5}" text-anchor="middle">${escapeText(options.xLabel ?? 'Share of population')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}
