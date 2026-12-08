import React, { useState } from 'react';
import { TACTICAL_MARKERS } from '../data/counters';

const CATEGORIES = ['All', 'Enemy', 'Orders', 'Terrain', 'Casualties'];

export default function CounterTray({
  selectedToken,
  onSelectToken,
  boardMarkers,
  onRemoveMarker,
  onClearAllMarkers,
  onHoverItem,
  onLeaveHover,
  resolveCounterImage
}) {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All' ? TACTICAL_MARKERS : TACTICAL_MARKERS.filter((m) => m.category === activeCat);

  return (
    <div className="panel-box">
      <div className="panel-title">
        <span>🎲 TACTICAL COUNTER TRAY</span>
        {boardMarkers.length > 0 && (
          <button
            className="btn"
            style={{ padding: '0.18rem 0.45rem', fontSize: '0.68rem' }}
            onClick={onClearAllMarkers}
          >
            Clear Deployed ({boardMarkers.length})
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.55rem' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`btn ${activeCat === cat ? 'btn-active' : ''}`}
            style={{ padding: '0.2rem 0.45rem', fontSize: '0.68rem' }}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {filtered.map((m) => {
          const tok = {
            uid: `template-${m.id}`,
            kind: 'template',
            templateId: m.id,
            label: m.label,
            faction: m.faction,
            raw: m
          };
          const imgUrl = resolveCounterImage(tok);
          const isSelected = selectedToken && selectedToken.uid === tok.uid;

          return (
            <div
              key={m.id}
              className={`combat-counter ${m.faction === 'german' ? 'german' : 'marker'} ${
                isSelected ? 'selected' : ''
              }`}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify(tok))}
              onClick={() => onSelectToken(tok)}
              onMouseEnter={() => onHoverItem(tok)}
              onMouseLeave={onLeaveHover}
            >
              {imgUrl ? (
                <img src={imgUrl} alt={m.label} />
              ) : (
                <span style={{ fontSize: '0.56rem', padding: '2px' }}>{m.label}</span>
              )}
            </div>
          );
        })}
      </div>

      {boardMarkers.length > 0 && (
        <div style={{ marginTop: '0.65rem', borderTop: '1px solid #3a4233', paddingTop: '0.45rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#a8b39e', marginBottom: '0.3rem' }}>
            DEPLOYED COUNTERS ON MAP (Click × to remove):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            {boardMarkers.map((bm) => (
              <span
                key={bm.instanceId}
                style={{
                  background: '#161a13',
                  border: '1px solid #4a5442',
                  borderRadius: '3px',
                  padding: '0.15rem 0.4rem',
                  fontSize: '0.68rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <span>
                  {bm.label} @ <strong>{bm.hex}</strong>
                </span>
                <button
                  onClick={() => onRemoveMarker(bm.instanceId)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#e06c6c',
                    cursor: 'pointer',
                    fontWeight: 700,
                    padding: 0
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
