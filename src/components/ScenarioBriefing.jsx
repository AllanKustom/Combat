import React from 'react';

export default function ScenarioBriefing({
  scenarios,
  selectedScenarioId,
  onSelectScenario,
  maps,
  onLaunchMission
}) {
  const currentIndex = scenarios.findIndex((s) => s.id === selectedScenarioId);
  const scenario = scenarios[currentIndex] || scenarios[0];
  const assignedMap = maps.find((m) => m.id === scenario.defaultMapId) || maps[0];

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + scenarios.length) % scenarios.length;
    onSelectScenario(scenarios[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % scenarios.length;
    onSelectScenario(scenarios[nextIdx].id);
  };

  return (
    <div className="dossier-shell">
      <div className="manila-folder">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            borderBottom: '2px solid #b8aa88',
            paddingBottom: '1rem',
            marginBottom: '1rem'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#524c3e' }}>
              HEADQUARTERS // 82ND & 101ST AIRBORNE EXPEDITIONARY OPERATIONS
            </div>
            <h1 className="font-stencil" style={{ margin: '0.2rem 0', fontSize: '1.85rem', color: '#1f1d18' }}>
              COMBAT! MISSION DOSSIER (MISSIONS 1–12)
            </h1>
            <div className="font-typewriter" style={{ fontSize: '0.9rem', color: '#3b362b' }}>
              Select any mission below to auto-deploy U.S. forces, German contacts, map, and turn tracker.
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="stamp-box">CONFIDENTIAL // EYES ONLY</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, marginTop: '0.45rem', color: '#3b362b' }}>
              TURN LIMIT: {scenario.turns} TURNS
            </div>
          </div>
        </div>

        {/* Quick Mission 1-12 Selector Strip */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.85rem' }}>
          {scenarios.map((s) => (
            <button
              key={s.id}
              className={`btn ${s.id === scenario.id ? 'btn-active' : ''}`}
              style={{ padding: '0.25rem 0.55rem', fontSize: '0.74rem' }}
              onClick={() => onSelectScenario(s.id)}
            >
              M{s.id}
            </button>
          ))}
        </div>

        <div className="dossier-controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <button className="btn" onClick={handlePrev}>
              ◀ PREV
            </button>
            <select
              className="dossier-select"
              value={scenario.id}
              onChange={(e) => onSelectScenario(Number(e.target.value))}
            >
              {scenarios.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.turns} Turns)
                </option>
              ))}
            </select>
            <button className="btn" onClick={handleNext}>
              NEXT ▶
            </button>
          </div>

          <button
            className="btn btn-crimson"
            style={{ fontSize: '0.9rem', padding: '0.55rem 1.1rem' }}
            onClick={() => onLaunchMission(scenario)}
          >
            ★ AUTO-DEPLOY {scenario.title.toUpperCase()}
          </button>
        </div>

        <div className="dossier-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="dossier-card">
              <h3>SITUATION REPORT // {scenario.date}</h3>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#524c3e', marginBottom: '0.5rem' }}>
                SECTOR: {scenario.location}
              </div>
              <p className="font-typewriter" style={{ margin: 0, lineHeight: 1.55, fontSize: '0.92rem' }}>
                {scenario.briefing}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              <div className="dossier-card">
                <h3>U.S. ORDER OF BATTLE</h3>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  {scenario.usOob.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="dossier-card">
                <h3>GERMAN ORDER OF BATTLE</h3>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  {scenario.germanOob.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dossier-card">
              <h3>SPECIAL SCENARIO RULES</h3>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.5 }}>
                {scenario.specialRules.map((rule, i) => (
                  <li key={i}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="dossier-card" style={{ borderLeft: '4px solid #8b1e1e' }}>
              <h3>VICTORY CONDITIONS</h3>
              <p style={{ margin: 0, fontSize: '0.86rem', fontWeight: 700, lineHeight: 1.5 }}>
                {scenario.victoryConditions}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="dossier-card">
              <h3>TACTICAL MAP RECONNAISSANCE // {assignedMap.code}</h3>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#524c3e', marginBottom: '0.5rem' }}>
                {scenario.mapLayout}
              </div>
              <div
                style={{
                  border: '2px solid #7c7158',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  background: '#1d2219'
                }}
              >
                <img
                  src={assignedMap.src}
                  alt={assignedMap.name}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.8rem', color: '#3b362b' }}>
                {assignedMap.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
