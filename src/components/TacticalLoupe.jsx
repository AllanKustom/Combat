import React from 'react';

export default function TacticalLoupe({
  hoveredItem,
  cardFlipped,
  onToggleFlip,
  resolveCounterImage,
  resolveCharacterCardImage
}) {
  if (!hoveredItem) return null;

  const counterImg = resolveCounterImage(hoveredItem);
  const cardImg =
    hoveredItem.kind === 'us' ? resolveCharacterCardImage(hoveredItem.raw, cardFlipped) : null;

  return (
    <aside className="tactical-loupe">
      <div className="loupe-header">
        <div className="loupe-magnified-box">
          {counterImg ? (
            <img src={counterImg} alt={hoveredItem.label} />
          ) : (
            <div style={{ textAlign: 'center', padding: '0.35rem', fontWeight: 700, color: '#f3ebd3' }}>
              <div style={{ fontSize: '0.68rem', color: '#c5a059' }}>
                {hoveredItem.rank || hoveredItem.kind.toUpperCase()}
              </div>
              <div style={{ fontSize: '0.92rem', marginTop: '0.2rem' }}>{hoveredItem.label}</div>
            </div>
          )}
        </div>

        <div style={{ flex: 1, fontSize: '0.75rem' }}>
          <div className="font-stencil" style={{ color: '#c5a059', fontSize: '0.88rem' }}>
            {hoveredItem.raw?.fullName || hoveredItem.label}
          </div>
          {hoveredItem.kind === 'us' && hoveredItem.raw && (
            <>
              <div style={{ color: '#d7ceb6', marginTop: '0.15rem' }}>
                {hoveredItem.raw.role} // {hoveredItem.raw.weapon}
              </div>
              <div style={{ color: '#a8b39e', marginTop: '0.15rem' }}>
                Hex: <strong>{hoveredItem.raw.hex}</strong> | AP:{' '}
                <strong>
                  {hoveredItem.raw.ap}/{hoveredItem.raw.maxAp}
                </strong>
              </div>
              <div style={{ color: '#e6c67e', marginTop: '0.15rem' }}>
                Status: <strong>{hoveredItem.raw.status}</strong> ({hoveredItem.raw.ammo})
              </div>
            </>
          )}
          {hoveredItem.kind !== 'us' && hoveredItem.raw?.detail && (
            <div style={{ color: '#d7ceb6', marginTop: '0.2rem', lineHeight: 1.35 }}>
              {hoveredItem.raw.detail}
            </div>
          )}
        </div>
      </div>

      {hoveredItem.kind === 'us' && (
        <div style={{ borderTop: '1px solid #3a4233', paddingTop: '0.45rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem' }}>
            <span style={{ color: '#a8b39e' }}>
              CHARACTER CARD ({cardFlipped ? 'BACK' : 'FRONT'}) — Press [F]
            </span>
            <button className="btn" style={{ padding: '0.15rem 0.45rem', fontSize: '0.66rem' }} onClick={onToggleFlip}>
              Flip Card
            </button>
          </div>
          {cardImg ? (
            <img src={cardImg} alt="Soldier Character Card" className="loupe-card-preview" />
          ) : (
            <div
              style={{
                marginTop: '0.35rem',
                padding: '0.45rem',
                background: '#141812',
                border: '1px dashed #4a5442',
                borderRadius: '4px',
                fontSize: '0.7rem',
                color: '#a8b39e'
              }}
            >
              Notes: {hoveredItem.raw?.notes || 'Standard Combat Loadout'} — Load <em>Combat Vol. 1 Counters.zip</em>{' '}
              to view full Character Card artwork.
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
