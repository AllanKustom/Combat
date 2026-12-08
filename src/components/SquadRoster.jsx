import React from 'react';

const STATUS_OPTIONS = ['Ready', 'Suppressed', 'Pinned', 'Wounded', 'Down / KIA'];

export default function SquadRoster({
  squad,
  selectedToken,
  onSelectToken,
  onUpdateSoldier,
  onRefreshAllAp,
  onHoverItem,
  onLeaveHover,
  resolveCounterImage
}) {
  return (
    <div className="panel-box">
      <div className="panel-title">
        <span>🪖 U.S. SQUAD ROSTER ({squad.length} MEN)</span>
        <button className="btn" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }} onClick={onRefreshAllAp}>
          ↻ Refresh AP
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '360px', overflowY: 'auto' }}>
        {squad.map((s) => {
          const tok = {
            uid: `us-${s.id}`,
            kind: 'us',
            id: s.id,
            label: s.shortName,
            rank: s.rank,
            status: s.status,
            hex: s.hex,
            raw: s
          };
          const imgUrl = resolveCounterImage(tok);
          const isSelected = selectedToken && selectedToken.uid === tok.uid;

          return (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                background: isSelected ? 'rgba(197, 160, 89, 0.18)' : '#181c15',
                border: `1px solid ${isSelected ? '#c5a059' : '#3a4233'}`,
                borderRadius: '4px',
                padding: '0.35rem 0.5rem'
              }}
            >
              {/* Counter-First Thumbnail with Hover Magnification */}
              <div
                className={`combat-counter ${isSelected ? 'selected' : ''}`}
                style={{ flexShrink: 0 }}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify(tok))}
                onClick={() => onSelectToken(tok)}
                onMouseEnter={() => onHoverItem(tok)}
                onMouseLeave={onLeaveHover}
              >
                {imgUrl ? (
                  <img src={imgUrl} alt={s.shortName} />
                ) : (
                  <>
                    <span style={{ fontSize: '0.55rem' }}>{s.rank}</span>
                    <span>{s.shortName.replace(/^(SGT|PVT)\s+/, '')}</span>
                  </>
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0, fontSize: '0.74rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: '#f3ebd3' }}>{s.shortName}</strong>
                  <span style={{ color: '#c5a059', fontWeight: 700 }}>
                    AP: {s.ap}/{s.maxAp}
                  </span>
                </div>
                <div style={{ color: '#9ba592', fontSize: '0.68rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {s.weapon}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.25rem' }}>
                  <select
                    value={s.status}
                    onChange={(e) => onUpdateSoldier(s.id, { status: e.target.value })}
                    style={{
                      background: '#252b22',
                      color: '#e6dec8',
                      border: '1px solid #4a5442',
                      fontSize: '0.68rem',
                      padding: '0.1rem 0.25rem',
                      borderRadius: '2px'
                    }}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <button
                    className="btn"
                    style={{ padding: '0.08rem 0.35rem', fontSize: '0.68rem' }}
                    onClick={() => onUpdateSoldier(s.id, { ap: Math.max(0, s.ap - 1) })}
                  >
                    -AP
                  </button>
                  <button
                    className="btn"
                    style={{ padding: '0.08rem 0.35rem', fontSize: '0.68rem' }}
                    onClick={() => onUpdateSoldier(s.id, { ap: Math.min(s.maxAp, s.ap + 1) })}
                  >
                    +AP
                  </button>
                  <input
                    type="text"
                    value={s.hex}
                    maxLength={4}
                    onChange={(e) => onUpdateSoldier(s.id, { hex: e.target.value.toUpperCase() })}
                    title="Hex coordinate (CCRR)"
                    style={{
                      width: '44px',
                      background: '#11140f',
                      color: '#c5a059',
                      border: '1px solid #4a5442',
                      fontSize: '0.68rem',
                      textAlign: 'center',
                      borderRadius: '2px'
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
