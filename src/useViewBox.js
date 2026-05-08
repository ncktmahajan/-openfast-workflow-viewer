import { useRef, useState, useCallback, useEffect } from 'react';
import { SVG_W, SVG_H, REGIONS } from './sections.js';

function ease(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function lerp(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    w: a.w + (b.w - a.w) * t,
    h: a.h + (b.h - a.h) * t,
  };
}

export function useViewBox() {
  const [vb, setVb] = useState({ ...REGIONS.overview });
  const vbRef    = useRef({ ...REGIONS.overview });
  const animRef  = useRef(null);
  const dragRef  = useRef(null);

  // Animate from current to target viewbox
  const animateTo = useCallback((target, ms = 680) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const start = { ...vbRef.current };
    const t0 = performance.now();

    function step(now) {
      const t  = Math.min((now - t0) / ms, 1);
      const et = ease(t);
      const next = lerp(start, target, et);
      vbRef.current = next;
      setVb({ ...next });
      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        vbRef.current = { ...target };
        setVb({ ...target });
        animRef.current = null;
      }
    }
    animRef.current = requestAnimationFrame(step);
  }, []);

  // Jump without animation (used during drag)
  const setImmediate = useCallback((next) => {
    if (animRef.current) { cancelAnimationFrame(animRef.current); animRef.current = null; }
    vbRef.current = next;
    setVb({ ...next });
  }, []);

  // Zoom centred on (fx, fy) — fractions of SVG element size
  const zoomAround = useCallback((fx, fy, factor, animate = false) => {
    const cur = vbRef.current;
    const mx  = cur.x + fx * cur.w;
    const my  = cur.y + fy * cur.h;
    const nw  = Math.max(80, Math.min(SVG_W * 3, cur.w * factor));
    const nh  = Math.max(80, Math.min(SVG_H * 3, cur.h * factor));
    const next = { x: mx - fx * nw, y: my - fy * nh, w: nw, h: nh };
    if (animate) animateTo(next, 280);
    else setImmediate(next);
  }, [animateTo, setImmediate]);

  // Start drag
  const startDrag = useCallback((clientX, clientY) => {
    dragRef.current = { cx: clientX, cy: clientY, vb: { ...vbRef.current } };
  }, []);

  // Move drag
  const moveDrag = useCallback((clientX, clientY, rectW, rectH) => {
    if (!dragRef.current) return;
    const { cx, cy, vb: orig } = dragRef.current;
    const scaleX = orig.w / rectW;
    const scaleY = orig.h / rectH;
    const next = {
      x: orig.x - (clientX - cx) * scaleX,
      y: orig.y - (clientY - cy) * scaleY,
      w: orig.w,
      h: orig.h,
    };
    setImmediate(next);
  }, [setImmediate]);

  const endDrag = useCallback(() => {
    dragRef.current = null;
  }, []);

  const isDragging = useCallback(() => !!dragRef.current, []);

  const viewBoxStr = `${vb.x} ${vb.y} ${vb.w} ${vb.h}`;

  return { vb, viewBoxStr, animateTo, zoomAround, startDrag, moveDrag, endDrag, isDragging };
}
