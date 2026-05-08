import React from 'react';

const btnBase = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 36,
  height: 36,
  background: '#fff',
  border: '1px solid #d0d7de',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 18,
  color: '#24292f',
  boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
  transition: 'all 0.15s',
  fontFamily: 'monospace',
  lineHeight: 1,
};

function ZoomBtn({ label, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...btnBase,
        background: hover ? '#f3f4f6' : '#fff',
        borderColor: hover ? '#0969da' : '#d0d7de',
        color: hover ? '#0969da' : '#24292f',
      }}
      title={label}
    >
      {label}
    </button>
  );
}

export default function Controls({ onZoomIn, onZoomOut, onReset, onBack, showBack }) {
  return (
    <>
      {/* Back button */}
      {showBack && (
        <button
          onClick={onBack}
          style={{
            position: 'fixed',
            top: 18,
            left: 18,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 16px',
            background: '#fff',
            border: '1.5px solid #d0d7de',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            color: '#24292f',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            zIndex: 300,
            fontFamily: 'inherit',
            transition: 'box-shadow 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.18)')}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)')}
        >
          ← Back to Overview
        </button>
      )}

      {/* Zoom controls */}
      <div
        style={{
          position: 'fixed',
          top: 18,
          right: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          zIndex: 300,
        }}
      >
        <ZoomBtn label="+" onClick={onZoomIn} />
        <ZoomBtn label="−" onClick={onZoomOut} />
        <ZoomBtn label="⊡" onClick={onReset} />
      </div>
    </>
  );
}
