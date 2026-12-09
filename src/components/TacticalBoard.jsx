import React, { useState, useMemo } from 'react';

const DEFAULT_CALIBRATION = {
  offsetX: 1.25,
  offsetY: 2.94,
  widthPct: 97.1,
  heightPct: 95.8,
  cols: 35,
  rows: 19,
  oddColDown: true
};

export default function TacticalBoard({
  maps,
  activeMapId,
  onSelectMap,
  squad,
  boardMarkers,
  selectedToken,
  onSelectToken,
  onPlaceOrMoveToHex,
  onHoverItem,
  onLeaveHover,
  resolveCounterImage,
  onOpenMapsModal,
  highlightedHexes = [],
  playableCols = null
}) {
  const [showGrid, setShowGrid] = useState(true);
  const [showHexIds, setShowHexIds] = useState(false);
  const [snapToHex, setSnapToHex] = useState(true);
  const [confirmMove, setConfirmMove] = useState(false);
  const [showCalibrator, setShowCalibrator] = useState(false);
  const [zoomPct, setZoomPct] = useState(100);
  const [hoveredHex, setHoveredHex] = useState('—');

  const [calibration, setCalibration] = useState(() => {
    try {
      const saved = localStorage.getItem('combat_hex_calibration_v2');
      return saved ? { ...DEFAULT_CALIBRATION, ...JSON.parse(saved) } : DEFAULT_CALIBRATION;
    } catch {
      return DEFAULT_CALIBRATION;
    }
  });

  const activeMap = maps.find((m) => m.id === activeMapId) || maps[0];

  const updateCal = (key, val) => {
    setCalibration((prev) => ({ ...prev, [key]: val }));
  };

  const saveCalibration = () => {
    try {
      localStorage.setItem('combat_hex_calibration_v2', JSON.stringify(calibration));
    } catch {
      // ignore storage errors
    }
  };

  const resetCalibration = () => {
    setCalibration(DEFAULT_CALIBRATION);
    try {
      localStorage.removeItem('combat_hex_calibration_v2');
    } catch {
      // ignore
    }
  };

  const hexCells = useMemo(() => {
    const vbW = 1000;
    const vbH = 650;
    const cols = Math.max(5, Number(calibration.cols) || 35);
    const rows = Math.max(5, Number(calibration.rows) || 19);

    const startX = (calibration.offsetX / 100) * vbW;
    const startY = (calibration.offsetY / 100) * vbH;
    const spanX = (calibration.widthPct / 100) * vbW;
    const spanY = (calibration.heightPct / 100) * vbH;

    // Column centers span from col 1 to col `cols`; row centers span `rows` intervals
    const colStep = cols > 1 ? spanX / (cols - 1) : spanX;
    const rowStep = rows > 0 ? spanY / rows : spanY;

    // Flat-top hex radii calibrated to match the printed hex grid
    const rx = colStep * 0.67;
    const ry = rowStep * 0.57735;

    const list = [];
    for (let c = 1; c <= cols; c++) {
      const isOdd = c % 2 === 1;
      // Odd columns sit lower than even columns on Combat! maps
      const stagger = calibration.oddColDown ? (isOdd ? 0 : -rowStep * 0.5) : (isOdd ? -rowStep * 0.5 : 0);
      const cx = startX + (c - 1) * colStep;
      const outOfSector =
        Array.isArray(playableCols) && (c < playableCols[0] || c > playableCols[1]);

      for (let r = 1; r <= rows; r++) {
        const cy = startY + (r - 1) * rowStep + stagger;
        const hexId = `${String(c).padStart(2, '0')}${String(r).padStart(2, '0')}`;
        const pts = [
          [cx - rx, cy],
          [cx - rx * 0.5, cy - ry],
          [cx + rx * 0.5, cy - ry],
          [cx + rx, cy],
          [cx + rx * 0.5, cy + ry],
          [cx - rx * 0.5, cy + ry]
        ]
          .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
          .join(' ');

        list.push({
          hexId,
          col: c,
          row: r,
          outOfSector,
          cxPct: (cx / vbW) * 100,
          cyPct: (cy / vbH) * 100,
          cx,
          cy,
          pts
        });
      }
    }
    return list;
  }, [calibration, playableCols]);

  const hexCenterMap = useMemo(() => {
    const map = {};
    hexCells.forEach((h) => {
      map[h.hexId] = h;
    });
    return map;
  }, [hexCells]);

  const tokensByHex = useMemo(() => {
    const groups = {};
    squad.forEach((s) => {
      if (!s.hex) return;
      if (!groups[s.hex]) groups[s.hex] = [];
      groups[s.hex].push({
        uid: `us-${s.id}`,
        kind: 'us',
        id: s.id,
        label: s.shortName,
        rank: s.rank,
        status: s.status,
        hex: s.hex,
        raw: s
      });
    });
    boardMarkers.forEach((m) => {
      if (!m.hex) return;
      if (!groups[m.hex]) groups[m.hex] = [];
      groups[m.hex].push({
        uid: `mk-${m.instanceId}`,
        kind: 'marker',
        id: m.instanceId,
        label: m.label,
        faction: m.faction,
        hex: m.hex,
        raw: m
      });
    });
    return groups;
  }, [squad, boardMarkers]);

  const handleHexClick = (hexId) => {
    if (!selectedToken) return;
    if (confirmMove) {
      const ok = window.confirm(`Move ${selectedToken.label} to hex ${hexId}?`);
      if (!ok) return;
    }
    onPlaceOrMoveToHex(selectedToken, hexId);
  };

  const handleDropOnHex = (e, hexId) => {
    e.preventDefault();
    const payload = e.dataTransfer.getData('text/plain');
    if (!payload) return;
    try {
      const parsed = JSON.parse(payload);
      if (confirmMove) {
        const ok = window.confirm(`Deploy/move ${parsed.label} to hex ${hexId}?`);
        if (!ok) return;
      }
      onPlaceOrMoveToHex(parsed, hexId);
    } catch {
      // ignore invalid drag data
    }
  };

  return (
    <div className="panel-box">
      <div className="panel-title">
        <span>🗺️ TACTICAL MAP BOARD // {activeMap.name.toUpperCase()}</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {maps.map((m) => (
            <button
              key={m.id}
              className={`btn ${m.id === activeMapId ? 'btn-active' : ''}`}
              style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
              onClick={() => onSelectMap(m.id)}
            >
              {m.code}
            </button>
          ))}
          <button
            className="btn"
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={onOpenMapsModal}
          >
            + Upload Maps
          </button>
        </div>
      </div>

      {/* Board Toolbar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.55rem',
          fontSize: '0.75rem'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
          <button
            className={`btn ${showGrid ? 'btn-active' : ''}`}
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setShowGrid(!showGrid)}
          >
            {showGrid ? '☑ Hex Grid' : '☐ Hex Grid'}
          </button>
          <button
            className={`btn ${showHexIds ? 'btn-active' : ''}`}
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setShowHexIds(!showHexIds)}
          >
            {showHexIds ? '☑ Hex IDs' : '☐ Hex IDs'}
          </button>
          <button
            className={`btn ${snapToHex ? 'btn-active' : ''}`}
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setSnapToHex(!snapToHex)}
          >
            {snapToHex ? '🧲 Snap-to-Hex' : 'Free Hex'}
          </button>
          <button
            className={`btn ${confirmMove ? 'btn-active' : ''}`}
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setConfirmMove(!confirmMove)}
          >
            {confirmMove ? '☑ Confirm Move' : '☐ Confirm Move'}
          </button>
          <button
            className={`btn ${showCalibrator ? 'btn-active' : ''}`}
            style={{ padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setShowCalibrator(!showCalibrator)}
          >
            ⌖ Calibrate Grid
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span
            style={{
              background: '#141812',
              border: '1px solid #4a5442',
              padding: '0.2rem 0.55rem',
              borderRadius: '3px',
              color: '#c5a059',
              fontWeight: 700
            }}
          >
            HEX: {hoveredHex}
          </span>
          <button
            className="btn"
            style={{ padding: '0.2rem 0.45rem' }}
            onClick={() => setZoomPct(Math.max(100, zoomPct - 25))}
          >
            -
          </button>
          <span style={{ fontWeight: 700 }}>{zoomPct}%</span>
          <button
            className="btn"
            style={{ padding: '0.2rem 0.45rem' }}
            onClick={() => setZoomPct(Math.min(200, zoomPct + 25))}
          >
            +
          </button>
        </div>
      </div>

      {/* Collapsible Hex Grid Calibration Console */}
      {showCalibrator && (
        <div
          style={{
            background: '#161a13',
            border: '1px solid #c5a059',
            borderRadius: '4px',
            padding: '0.65rem',
            marginBottom: '0.65rem',
            fontSize: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
            <strong style={{ color: '#c5a059' }}>HEX GRID CALIBRATION CONSOLE (35×19 FLAT-TOP)</strong>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button className="btn btn-active" style={{ padding: '0.18rem 0.5rem' }} onClick={saveCalibration}>
                Save Preset
              </button>
              <button className="btn" style={{ padding: '0.18rem 0.5rem' }} onClick={resetCalibration}>
                Reset Default
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
            <label>
              Left Offset ({calibration.offsetX}%)
              <input
                type="range"
                min="0"
                max="8"
                step="0.05"
                value={calibration.offsetX}
                onChange={(e) => updateCal('offsetX', parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              Top Offset ({calibration.offsetY}%)
              <input
                type="range"
                min="0"
                max="8"
                step="0.05"
                value={calibration.offsetY}
                onChange={(e) => updateCal('offsetY', parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              Grid Width ({calibration.widthPct}%)
              <input
                type="range"
                min="88"
                max="100"
                step="0.1"
                value={calibration.widthPct}
                onChange={(e) => updateCal('widthPct', parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
            <label>
              Grid Height ({calibration.heightPct}%)
              <input
                type="range"
                min="88"
                max="100"
                step="0.1"
                value={calibration.heightPct}
                onChange={(e) => updateCal('heightPct', parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          </div>
        </div>
      )}

      {/* Active Selection Hint */}
      {selectedToken && (
        <div
          style={{
            background: 'rgba(197, 160, 89, 0.16)',
            border: '1px solid #c5a059',
            borderRadius: '3px',
            padding: '0.35rem 0.65rem',
            marginBottom: '0.55rem',
            fontSize: '0.76rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>
            ACTIVE COUNTER: <strong>{selectedToken.label}</strong> — Click any hex on the map to deploy/move.
          </span>
          <button className="btn" style={{ padding: '0.15rem 0.45rem' }} onClick={() => onSelectToken(null)}>
            Clear Selection
          </button>
        </div>
      )}

      {/* Full-Width Map Viewport */}
      <div className="map-viewport">
        <div className="map-stage-inner" style={{ width: `${zoomPct}%` }}>
          <img src={activeMap.src} alt={activeMap.name} className="map-img-full" />

          <svg viewBox="0 0 1000 650" preserveAspectRatio="none" className="hex-svg-overlay">
            {hexCells.map((cell) => {
              const isHovered = hoveredHex === cell.hexId;
              const isHighlighted = highlightedHexes.includes(cell.hexId);

              let fill = 'transparent';
              if (cell.outOfSector) fill = 'rgba(10, 13, 9, 0.56)';
              if (isHighlighted) fill = 'rgba(255, 204, 64, 0.34)';
              if (isHovered) fill = 'rgba(255, 224, 130, 0.32)';

              let stroke = 'transparent';
              if (showGrid) {
                if (isHighlighted) stroke = '#ffd859';
                else if (isHovered) stroke = 'rgba(255, 224, 130, 0.9)';
                else stroke = 'rgba(255, 255, 255, 0.16)';
              } else if (isHighlighted) {
                stroke = '#ffd859';
              }

              return (
                <g
                  key={cell.hexId}
                  onMouseEnter={() => setHoveredHex(cell.hexId)}
                  onClick={() => handleHexClick(cell.hexId)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDropOnHex(e, cell.hexId)}
                  style={{ cursor: selectedToken ? 'crosshair' : 'pointer' }}
                >
                  <polygon
                    points={cell.pts}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isHighlighted || isHovered ? '2' : '0.7'}
                    className={isHighlighted ? 'tutorial-hex-pulse' : ''}
                  />
                  {(showHexIds || isHighlighted) && (
                    <text
                      x={cell.cx}
                      y={cell.cy + 3}
                      textAnchor="middle"
                      fontSize={isHighlighted ? '7.5' : '6.5'}
                      fontWeight={isHighlighted ? '700' : '400'}
                      fill={isHighlighted ? '#fff6cf' : 'rgba(255,255,255,0.72)'}
                      pointerEvents="none"
                    >
                      {cell.hexId}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Counter Tokens Layer */}
          <div className="map-markers-layer">
            {Object.entries(tokensByHex).map(([hexId, stack]) => {
              const center = hexCenterMap[hexId];
              if (!center) return null;

              return stack.map((tok, idx) => {
                const fanOffsetX = idx * 6;
                const fanOffsetY = -idx * 5;
                const imgUrl = resolveCounterImage(tok);
                const isSelected = selectedToken && selectedToken.uid === tok.uid;

                return (
                  <div
                    key={tok.uid}
                    className="map-token-wrap"
                    style={{
                      left: `calc(${center.cxPct}% + ${fanOffsetX}px)`,
                      top: `calc(${center.cyPct}% + ${fanOffsetY}px)`
                    }}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', JSON.stringify(tok));
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectToken(tok);
                    }}
                    onMouseEnter={() => onHoverItem(tok)}
                    onMouseLeave={onLeaveHover}
                  >
                    <div
                      className={`combat-counter ${tok.faction === 'german' ? 'german' : ''} ${
                        tok.kind === 'marker' && tok.faction !== 'german' ? 'marker' : ''
                      } ${isSelected ? 'selected' : ''}`}
                    >
                      {imgUrl ? (
                        <img src={imgUrl} alt={tok.label} />
                      ) : (
                        <>
                          <span style={{ fontSize: '0.56rem', opacity: 0.85 }}>{tok.rank || tok.kind.toUpperCase()}</span>
                          <span>{tok.label.replace(/^(SGT|PVT)\s+/, '')}</span>
                        </>
                      )}
                    </div>
                    {stack.length > 1 && idx === stack.length - 1 && (
                      <span className="stack-badge">{stack.length}</span>
                    )}
                  </div>
                );
              });
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
