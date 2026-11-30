// stamp.js — draws the canopy cover stamp on blended images.
// Used by both the preview in the stamp modal and the exported JPEGs.
'use strict';

const STAMP_FONT     = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const STAMP_NAME_MAX = 28; // characters

// Shorten long names in the middle so the image number and extension survive.
function shortName(name) {
  return name.length <= STAMP_NAME_MAX ? name : `${name.slice(0, 13)}…${name.slice(-14)}`;
}

// mode: 'none' | 'cover' | 'details'
// meta: { cover, filename, datetime, lat, lon }
// All sizes scale with the short side, so the stamp looks the same at any resolution.
function drawStamp(canvas, meta, mode) {
  if (mode === 'none') return;
  const ctx  = canvas.getContext('2d');
  const side = Math.min(canvas.width, canvas.height);
  const big  = side * 0.045, small = big * 0.56, pad = big * 0.5, gap = side * 0.02;

  const lines = [{ text: `${meta.cover.toFixed(1)}%`, font: `700 ${big}px ${STAMP_FONT}`, h: big * 1.3 }];
  if (mode === 'details') {
    const coords = meta.lat !== null && meta.lon !== null ? `${meta.lat.toFixed(5)}, ${meta.lon.toFixed(5)}` : null;
    for (const text of [shortName(meta.filename), meta.datetime, coords]) {
      if (text) lines.push({ text, font: `400 ${small}px ${STAMP_FONT}`, h: small * 1.4 });
    }
  }

  // Box size
  let w = 0, h = pad;
  for (const l of lines) {
    ctx.font = l.font;
    w = Math.max(w, ctx.measureText(l.text).width);
    h += l.h;
  }
  w += pad * 2;
  const x = canvas.width - gap - w;
  let   y = canvas.height - gap - h;

  // 60% black keeps white text readable over any overlay color, even pure white
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';
  y += pad / 2;
  for (const l of lines) {
    ctx.font = l.font;
    ctx.fillText(l.text, x + pad, y + l.h / 2);
    y += l.h;
  }
}
