import React from 'react';
import { SECTIONS } from './sections.js';

export default function InfoBar({ activeId, onBack }) {
  const section = SECTIONS.find((s) => s.id === activeId);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.95)',
        border: '1px solid #e1e4e8',
        borderRadius: 12,
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 12,
        color: '#57606a',
        boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(8px)',
        zIndex: 200,
        maxWidth: '85vw',
        flexWrap: 'wrap',
        justifyContent: 'center',
        textAlign: 'center',
        pointerEvents: 'none',
        transition: 'all 0.3s ease',
      }}
    >
      {section ? (
        <>
          <span
            style={{
              display: 'inline-block',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: section.color,
              flexShrink: 0,
              boxShadow: `0 0 6px ${section.color}88`,
            }}
          />
          <span style={{ fontWeight: 700, color: '#24292f', fontSize: 12, fontFamily: 'monospace' }}>
            {section.label}
          </span>
          <span style={{ color: '#d0d7de' }}>·</span>
          <span style={{ fontSize: 11 }}>{section.description}</span>
        </>
      ) : (
        <>
          <span style={{ fontWeight: 600, color: '#24292f' }}>Full Workflow</span>
          <span style={{ color: '#d0d7de' }}>·</span>
          <span>Click any highlighted section to zoom in · Scroll to zoom · Drag to pan</span>
        </>
      )}
    </div>
  );
}
