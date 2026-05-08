import React, { useRef, useState, useCallback, useEffect } from 'react';
import SVG_CONTENT from './svgContent.js';
import { SECTIONS, REGIONS, SVG_W, SVG_H } from './sections.js';
import { useViewBox } from './useViewBox.js';
import InfoBar from './InfoBar.jsx';
import Controls from './Controls.jsx';

export default function App() {
  const svgRef         = useRef(null);
  const containerRef   = useRef(null);
  const [activeId, setActiveId]     = useState(null);   // zoomed section id
  const [hoveredId, setHoveredId]   = useState(null);   // hovered hit-rect id
  const [mousePos, setMousePos]     = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragActive = useRef(false);

  const {
    viewBoxStr,
    animateTo,
    zoomAround,
    startDrag,
    moveDrag,
    endDrag,
  } = useViewBox();

  // ── Inject SVG content into the container ─────────────────────────────
  useEffect(() => {
    if (!svgRef.current) return;
    // Parse and inject the raw SVG string
    const parser = new DOMParser();
    const doc    = parser.parseFromString(SVG_CONTENT, 'image/svg+xml');
    const svgEl  = doc.querySelector('svg');
    if (!svgEl) return;

    svgEl.setAttribute('id', 'wf-svg');
    svgEl.removeAttribute('width');
    svgEl.removeAttribute('height');
    svgEl.style.cssText = 'width:100%;height:100%;display:block;';
    svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    svgRef.current.innerHTML = '';
    svgRef.current.appendChild(svgEl);
  }, []);

  // ── Sync viewBox on every render ──────────────────────────────────────
  useEffect(() => {
    const svg = svgRef.current?.querySelector('svg');
    if (svg) svg.setAttribute('viewBox', viewBoxStr);
  }, [viewBoxStr]);

  // ── Section click ─────────────────────────────────────────────────────
  const handleSectionClick = useCallback((id) => {
    if (dragActive.current) return; // don't fire click after drag
    setActiveId(id);
    animateTo(REGIONS[id]);
  }, [animateTo]);

  // ── Back to overview ──────────────────────────────────────────────────
  const handleBack = useCallback(() => {
    setActiveId(null);
    animateTo(REGIONS.overview);
  }, [animateTo]);

  // ── Zoom buttons ──────────────────────────────────────────────────────
  const zoomIn    = useCallback(() => zoomAround(0.5, 0.5, 0.7,  true), [zoomAround]);
  const zoomOut   = useCallback(() => zoomAround(0.5, 0.5, 1.35, true), [zoomAround]);
  const zoomReset = useCallback(() => {
    const region = activeId ? REGIONS[activeId] : REGIONS.overview;
    animateTo(region, 400);
  }, [activeId, animateTo]);

  // ── Keyboard ──────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleBack(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleBack]);

  // ── Scroll-wheel zoom ─────────────────────────────────────────────────
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const svgEl = svgRef.current?.querySelector('svg');
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const fx = (e.clientX - rect.left)  / rect.width;
    const fy = (e.clientY - rect.top)   / rect.height;
    zoomAround(fx, fy, e.deltaY > 0 ? 1.12 : 0.88);
  }, [zoomAround]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  // ── Drag ──────────────────────────────────────────────────────────────
  const handleMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    // Only start drag on background / SVG — not hit rects (handled separately)
    dragActive.current = false;
    startDrag(e.clientX, e.clientY);
    setIsDragging(true);
  }, [startDrag]);

  const handleMouseMove = useCallback((e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    if (!isDragging) return;
    const svgEl = svgRef.current?.querySelector('svg');
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    dragActive.current = true;
    moveDrag(e.clientX, e.clientY, rect.width, rect.height);
  }, [isDragging, moveDrag]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    endDrag();
    setTimeout(() => { dragActive.current = false; }, 50);
  }, [endDrag]);

  // ── Cursor ─────────────────────────────────────────────────────────────
  const cursor = isDragging ? 'grabbing' : hoveredId ? 'pointer' : 'grab';

  return (
    <div
      ref={containerRef}
      style={{
        width: '100vw',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        cursor,
        background: '#f8f9fa',
        // subtle dot-grid background
        backgroundImage:
          'radial-gradient(circle, #c9cdd1 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* SVG host */}
      <div
        ref={svgRef}
        style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      />

      {/* Clickable hit rectangles rendered as an SVG overlay */}
      <HitOverlay
        viewBoxStr={viewBoxStr}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        onSectionClick={handleSectionClick}
        isDragging={isDragging}
      />

      {/* Controls */}
      <Controls
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onReset={zoomReset}
        onBack={handleBack}
        showBack={!!activeId}
      />

      {/* Info bar */}
      <InfoBar activeId={activeId} onBack={handleBack} />
    </div>
  );
}

// ── Overlay SVG with transparent hit rectangles ────────────────────────────
function HitOverlay({ viewBoxStr, hoveredId, setHoveredId, onSectionClick, isDragging }) {
  return (
    <svg
      viewBox={viewBoxStr}
      preserveAspectRatio="xMidYMid meet"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      {SECTIONS.map((s) => {
        const hovered = hoveredId === s.id;
        return (
          <rect
            key={s.id}
            x={s.x}
            y={s.y}
            width={s.w}
            height={s.h}
            rx={20}
            fill={s.color}
            fillOpacity={hovered ? 0.07 : 0}
            stroke={s.color}
            strokeWidth={hovered ? 4 : 0}
            strokeDasharray={hovered ? '12 6' : undefined}
            style={{ pointerEvents: 'all', cursor: isDragging ? 'grabbing' : 'pointer', transition: 'fill-opacity 0.2s, stroke-width 0.2s' }}
            onMouseEnter={() => setHoveredId(s.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={(e) => {
              e.stopPropagation();
              if (!isDragging) onSectionClick(s.id);
            }}
          />
        );
      })}
    </svg>
  );
}
