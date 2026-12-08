import React from 'react';

const PHASES = ['1. CARD', '2. ORDERS', '3. ENEMY AI', '4. IMPULSES 1–4', '5. CLEANUP'];

export default function HeaderBar({
  activeView,
  setActiveView,
  scenario,
  turn,
  setTurn,
  phaseIndex,
  setPhaseIndex,
  deviceMode,
  setDeviceMode,
  canUndo,
  onUndo,
  onOpenCountersModal,
  onOpenMapsModal,
  loadedCountersCount,
  tutorialActive,
  onStartTutorial
}) {
  return (
    <header className="cmd-header">
      <div className="brand-block">
        <div className="star-badge">★</div>
        <div>
          <div className="font-stencil" style={{ fontSize: '1.1rem', color: '#f3ebd3' }}>
            COMBAT!
          </div>
          <div style={{ fontSize: '0.7rem', color: '#a8b39e' }}>
            {tutorialActive
              ? 'BOOTCAMP // INTRODUCTORY SCENARIO 1: A MEETING OF PATROLS'
              : `SCENARIO BOOK v1.36 // ${scenario.title.toUpperCase()}`}
          </div>
        </div>
      </div>

      {activeView === 'mission' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: '#141812',
              border: '1px solid #4a5442',
              padding: '0.25rem 0.55rem',
              borderRadius: '3px'
            }}
          >
            <span style={{ fontSize: '0.72rem', color: '#c5a059', fontWeight: 700 }}>TURN</span>
            <button
              className="btn"
              style={{ padding: '0.15rem 0.45rem' }}
              onClick={() => setTurn(Math.max(1, turn - 1))}
            >
              -
            </button>
            <span style={{ fontWeight: 700, fontSize: '0.85rem', minWidth: '46px', textAlign: 'center' }}>
              {turn} / {scenario.turns}
            </span>
            <button
              className="btn"
              style={{ padding: '0.15rem 0.45rem' }}
              onClick={() => setTurn(Math.min(scenario.turns, turn + 1))}
            >
              +
            </button>
          </div>

          <div className="phase-pills">
            {PHASES.map((p, idx) => (
              <button
                key={p}
                className={`phase-pill ${phaseIndex === idx ? 'active' : ''}`}
                onClick={() => setPhaseIndex(idx)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="nav-group">
        <button
          className={`btn ${tutorialActive ? 'btn-active' : 'btn-crimson'}`}
          onClick={onStartTutorial}
          title="Launch step-by-step interactive Combat! tutorial"
        >
          🎓 Guided Tutorial
        </button>
        <button
          className={`btn ${activeView === 'briefing' && !tutorialActive ? 'btn-active' : ''}`}
          onClick={() => setActiveView('briefing')}
        >
          📋 Front Page
        </button>
        <button
          className={`btn ${activeView === 'mission' && !tutorialActive ? 'btn-active' : ''}`}
          onClick={() => setActiveView('mission')}
        >
          🎯 Tactical Board
        </button>
        <button
          className="btn"
          onClick={() => setDeviceMode(deviceMode === 'pc' ? 'ipad' : 'pc')}
          title="Switch layout between PC split-screen and iPad full-width stacked panels"
        >
          {deviceMode === 'pc' ? '🖥️ PC View' : '📱 iPad View'}
        </button>
        {activeView === 'mission' && (
          <button className="btn" disabled={!canUndo} onClick={onUndo} title="Undo last board/roster action">
            ↩ Undo
          </button>
        )}
        <button className="btn" onClick={onOpenMapsModal}>
          🗺️ Maps
        </button>
        <button className="btn" onClick={onOpenCountersModal}>
          📦 Counters {loadedCountersCount > 0 ? `(${loadedCountersCount})` : ''}
        </button>
      </div>
    </header>
  );
}
