import React from 'react';

export default function Tooltip({ section, mousePos }) {
  if (!section || !mousePos) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: mousePos.x + 16,
        top:  mousePos.y - 44,
        background: 'rgba(15, 20, 30, 0.9)',
        color: '#fff',
        fontSize: 12,
        fontWeight: 500,
        padding: '6px 14px',
        borderRadius: 8,
        pointerEvents: 'none',
        zIndex: 300,
        maxWidth: 480,
        lineHeight: 1.5,
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        backdropFilter: 'blur(6px)',
        border: `1.5px solid ${section.color}44`,
      }}
    >
      <div style={{ color: section.color, fontWeight: 700, marginBottom: 2 }}>
        {section.label}
      </div>
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>
        {section.description}
      </div>
    </div>
  );
}
