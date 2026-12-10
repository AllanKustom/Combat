import React, { useState, useMemo } from 'react';
import {
  TERRAIN_COVER_MODIFIERS,
  SITUATION_MODIFIERS,
  IMPULSE_PHASES,
  SOLDIER_COMBAT_STATS,
  calculateHexDistance
} from '../data/combatRules';

export default function CombatAssistantPanel({
  squad,
  boardMarkers,
  phaseIndex,
  setPhaseIndex,
  turn,
  setTurn,
  onUpdateSoldier,
  onRemoveMarker,
  onAddLog
}) {
  const [activeTab, setActiveTab] = useState('fire'); // 'fire' | 'spot' | 'morale' | 'impulse'
  const [selectedShooterId, setSelectedShooterId] = useState(squad[0]?.id || 'mayfield');
  const [selectedTargetId, setSelectedTargetId] = useState('');
  const [coverId, setCoverId] = useState('brush');
  const [activeMods, setActiveMods] = useState([]);
  const [lastCheckResult, setLastCheckResult] = useState(null);

  const activeSoldiers = useMemo(
    () => squad.filter((s) => s.hex && s.status !== 'Down / KIA'),
    [squad]
  );

  const enemyTargets = useMemo(
    () => boardMarkers.filter((m) => m.faction === 'german' && m.hex),
    [boardMarkers]
  );

  const shooter =
    activeSoldiers.find((s) => s.id === selectedShooterId) || activeSoldiers[0] || squad[0];
  const target =
    enemyTargets.find((t) => t.instanceId === selectedTargetId) || enemyTargets[0] || null;

  const stats = SOLDIER_COMBAT_STATS[shooter?.id] || {
    tq: 6,
    ws: 6,
    effectiveRange: 10,
    maxRange: 16
  };

  const hexDistance = useMemo(() => {
    if (!shooter?.hex || !target?.hex) return null;
    return calculateHexDistance(shooter.hex, target.hex);
  }, [shooter, target]);

  const coverObj =
    TERRAIN_COVER_MODIFIERS.find((c) => c.id === coverId) || TERRAIN_COVER_MODIFIERS[0];

  const situationSum = useMemo(() => {
    return activeMods.reduce((acc, modId) => {
      const found = SITUATION_MODIFIERS.find((m) => m.id === modId);
      return acc + (found ? found.modifier : 0);
    }, 0);
  }, [activeMods]);

  const rangeAutoMod = useMemo(() => {
    if (hexDistance === null) return 0;
    if (hexDistance <= 2) return 1;
    if (hexDistance > stats.effectiveRange) return -1;
    return 0;
  }, [hexDistance, stats.effectiveRange]);

  const toggleMod = (id) => {
    setActiveMods((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  // Combat! Vol. 1 uses 0-9 D10 roll-under (0 is always critical success, 9 is always miss/jam)
  const rollCombatD10 = () => Math.floor(Math.random() * 10);

  const handleResolveFire = (apCost = 2) => {
    if (!shooter) return;
    const baseWs = stats.ws;
    const targetNumber = Math.max(0, Math.min(8, baseWs + coverObj.modifier + situationSum + rangeAutoMod));
    const roll = rollCombatD10();

    const isCrit = roll === 0;
    const isFumble = roll === 9;
    const isHit = isCrit || (!isFumble && roll <= targetNumber);

    const distLabel = hexDistance !== null ? `${hexDistance} hexes` : 'unknown range';
    const targetLabel = target ? `${target.label} @ ${target.hex}` : 'target hex';

    let headline = '';
    let detail = '';
    if (isCrit) {
      headline = `CRITICAL HIT! Rolled [${roll}] (Target ≤ ${targetNumber})`;
      detail = `${shooter.shortName} scores a dead-on burst against ${targetLabel} (${distLabel}). Target takes Suppression + Casualty check!`;
    } else if (isHit) {
      headline = `HIT! Rolled [${roll}] (Target ≤ ${targetNumber})`;
      detail = `${shooter.shortName} hits ${targetLabel} (${distLabel}). Apply Suppressed / Hit marker or eliminate if already suppressed.`;
    } else if (isFumble) {
      headline = `MISS / WEAPON JAM! Rolled [${roll}] (Target ≤ ${targetNumber})`;
      detail = `${shooter.shortName}'s weapon jams or fires wide at ${distLabel}. Spend 1 AP to clear before firing again.`;
    } else {
      headline = `MISS — Rolled [${roll}] (Needed ≤ ${targetNumber})`;
      detail = `Rounds impact ${coverObj.label.toLowerCase()} near ${targetLabel} (${distLabel}).`;
    }

    setLastCheckResult({ type: isHit ? 'success' : 'fail', roll, targetNumber, headline, detail });

    if (shooter.ap >= apCost) {
      onUpdateSoldier(shooter.id, { ap: Math.max(0, shooter.ap - apCost) });
    }
    onAddLog(
      `[FIRE] ${shooter.shortName} → ${targetLabel} (${distLabel}): D10=[${roll}] vs TN ${targetNumber} → ${
        isHit ? 'HIT!' : 'MISS'
      }`
    );
  };

  const handleResolveSpot = () => {
    if (!shooter) return;
    // Spotting uses Troop Quality (TQ) modified by distance & cover
    const distPenalty = hexDistance !== null && hexDistance > 8 ? -2 : hexDistance !== null && hexDistance > 4 ? -1 : 0;
    const scoutBonus = shooter.id === 'oconnell' ? 1 : 0;
    const targetNumber = Math.max(1, Math.min(8, stats.tq + coverObj.modifier + distPenalty + scoutBonus));
    const roll = rollCombatD10();
    const success = roll === 0 || (roll !== 9 && roll <= targetNumber);
    const targetLabel = target ? `${target.label} @ ${target.hex}` : 'contact';

    const headline = success
      ? `CONTACT SPOTTED! Rolled [${roll}] (Needed ≤ ${targetNumber})`
      : `NO VISUAL — Rolled [${roll}] (Needed ≤ ${targetNumber})`;
    const detail = success
      ? `${shooter.shortName} spots ${targetLabel}! Flip/replace ? Unspotted marker with revealed German unit (or remove if Dummy).`
      : `${shooter.shortName} scans ${coverObj.label.toLowerCase()} but sees no movement.`;

    setLastCheckResult({ type: success ? 'success' : 'fail', roll, targetNumber, headline, detail });
    onAddLog(
      `[SPOT] ${shooter.shortName} scans ${targetLabel}: D10=[${roll}] vs TQ TN ${targetNumber} → ${
        success ? 'SPOTTED!' : 'Unspotted'
      }`
    );
  };

  const handleResolveMorale = (actionType) => {
    if (!shooter) return;
    // Sgt. Mayfield within 4 hexes grants +1 Rally/Morale
    const mayfield = activeSoldiers.find((s) => s.id === 'mayfield');
    const leaderDist =
      mayfield && shooter.id !== 'mayfield' ? calculateHexDistance(shooter.hex, mayfield.hex) : null;
    const leaderBonus = leaderDist !== null && leaderDist <= 4 ? 1 : 0;
    const targetNumber = Math.max(1, Math.min(8, stats.tq + leaderBonus));
    const roll = rollCombatD10();
    const success = roll === 0 || (roll !== 9 && roll <= targetNumber);

    const label = actionType === 'rally' ? 'RALLY CHECK' : 'MORALE / PIN CHECK';
    const headline = success
      ? `${label} PASSED! Rolled [${roll}] (Needed ≤ ${targetNumber})`
      : `${label} FAILED! Rolled [${roll}] (Needed ≤ ${targetNumber})`;
    const detail = success
      ? `${shooter.shortName} steadies nerves${leaderBonus ? ' (+1 Sgt. Mayfield in Command Radius)' : ''} and returns to Ready status.`
      : `${shooter.shortName} keeps head down — set status to Suppressed / Pinned.`;

    setLastCheckResult({ type: success ? 'success' : 'fail', roll, targetNumber, headline, detail });
    if (success && shooter.status !== 'Ready') {
      onUpdateSoldier(shooter.id, { status: 'Ready' });
    } else if (!success && actionType === 'morale') {
      onUpdateSoldier(shooter.id, { status: 'Suppressed' });
    }
    onAddLog(
      `[${label}] ${shooter.shortName}: D10=[${roll}] vs TQ TN ${targetNumber} → ${
        success ? 'PASSED' : 'FAILED'
      }`
    );
  };

  const currentPhase = IMPULSE_PHASES[phaseIndex] || IMPULSE_PHASES[0];

  return (
    <div className="panel-box" style={{ borderColor: '#6f7c5e' }}>
      <div className="panel-title">
        <span>🎯 COMBAT & IMPULSE RESOLVER (D10 ROLL-UNDER)</span>
        <span style={{ fontSize: '0.7rem', color: '#c5a059' }}>0 = CRIT // 9 = MISS</span>
      </div>

      {/* Mode Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.6rem' }}>
        {[
          { id: 'fire', label: '🔫 Fire Check' },
          { id: 'spot', label: '👁️ Spot Contact' },
          { id: 'morale', label: '🛡️ Morale / Rally' },
          { id: 'impulse', label: '⏱️ Turn & Impulse Guide' }
        ].map((t) => (
          <button
            key={t.id}
            className={`btn ${activeTab === t.id ? 'btn-active' : ''}`}
            style={{ padding: '0.26rem 0.55rem', fontSize: '0.72rem' }}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'impulse' ? (
        <div style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#151912',
              border: '1px solid #4a5442',
              borderRadius: '4px',
              padding: '0.45rem 0.6rem',
              marginBottom: '0.5rem'
            }}
          >
            <div>
              <strong style={{ color: '#c5a059' }}>
                {currentPhase.code}: {currentPhase.name}
              </strong>
              <div style={{ fontSize: '0.74rem', color: '#d7ded0' }}>{currentPhase.summary}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              <button
                className="btn"
                style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
                onClick={() => setPhaseIndex((p) => (p + 1) % IMPULSE_PHASES.length)}
              >
                Next Phase ▶
              </button>
              <button
                className="btn btn-active"
                style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
                onClick={() => {
                  setTurn((t) => t + 1);
                  setPhaseIndex(0);
                  onAddLog(`Advanced to Turn ${turn + 1}, Phase 1.`);
                }}
              >
                End Turn (+1)
              </button>
            </div>
          </div>

          <ul style={{ margin: 0, paddingLeft: '1.15rem', color: '#cfd6c7', fontSize: '0.75rem' }}>
            {currentPhase.checklist.map((item, idx) => (
              <li key={idx} style={{ marginBottom: '0.2rem' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.76rem' }}>
          {/* Shooter & Target Selectors */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.68rem', color: '#a8b39e', marginBottom: '0.15rem' }}>
                ACTING U.S. SOLDIER
              </label>
              <select
                value={shooter?.id || ''}
                onChange={(e) => setSelectedShooterId(e.target.value)}
                style={{
                  width: '100%',
                  background: '#141812',
                  color: '#eef2e6',
                  border: '1px solid #4a5442',
                  borderRadius: '3px',
                  padding: '0.3rem',
                  fontSize: '0.74rem'
                }}
              >
                {activeSoldiers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName} (Hex {s.hex} | AP {s.ap})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.68rem', color: '#a8b39e', marginBottom: '0.15rem' }}>
                TARGET CONTACT ({hexDistance !== null ? `${hexDistance} HEXES` : 'SELECT'})
              </label>
              <select
                value={target?.instanceId || ''}
                onChange={(e) => setSelectedTargetId(e.target.value)}
                style={{
                  width: '100%',
                  background: '#141812',
                  color: '#eef2e6',
                  border: '1px solid #4a5442',
                  borderRadius: '3px',
                  padding: '0.3rem',
                  fontSize: '0.74rem'
                }}
              >
                {enemyTargets.length === 0 ? (
                  <option value="">No German contacts on map</option>
                ) : (
                  enemyTargets.map((t) => (
                    <option key={t.instanceId} value={t.instanceId}>
                      {t.label} @ {t.hex}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          {/* Soldier Quick Stat Strip */}
          {shooter && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.4rem',
                background: '#141812',
                border: '1px solid #3c4535',
                borderRadius: '3px',
                padding: '0.3rem 0.5rem',
                fontSize: '0.72rem'
              }}
            >
              <span>
                <strong>TQ:</strong> {stats.tq} | <strong>WS:</strong> {stats.ws}
              </span>
              <span>
                <strong>Weapon:</strong> {shooter.weapon}
              </span>
              <span style={{ color: '#c5a059', fontWeight: 700 }}>
                {hexDistance !== null
                  ? `Range: ${hexDistance} hexes (${rangeAutoMod > 0 ? '+1 Point-Blank' : rangeAutoMod < 0 ? '-1 Long' : 'Effective'})`
                  : 'Range: —'}
              </span>
            </div>
          )}

          {/* Cover & Modifiers (shown for Fire & Spot) */}
          {(activeTab === 'fire' || activeTab === 'spot') && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '0.68rem', color: '#a8b39e', marginBottom: '0.15rem' }}>
                  TARGET TERRAIN / COVER
                </label>
                <select
                  value={coverId}
                  onChange={(e) => setCoverId(e.target.value)}
                  style={{
                    width: '100%',
                    background: '#141812',
                    color: '#eef2e6',
                    border: '1px solid #4a5442',
                    borderRadius: '3px',
                    padding: '0.28rem',
                    fontSize: '0.73rem'
                  }}
                >
                  {TERRAIN_COVER_MODIFIERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} ({c.modifier === 0 ? '0' : c.modifier})
                    </option>
                  ))}
                </select>
              </div>

              {activeTab === 'fire' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                  {SITUATION_MODIFIERS.map((m) => {
                    const active = activeMods.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        className={`btn ${active ? 'btn-active' : ''}`}
                        style={{ padding: '0.18rem 0.42rem', fontSize: '0.67rem' }}
                        onClick={() => toggleMod(m.id)}
                        title={m.note}
                      >
                        {m.label} ({m.modifier > 0 ? `+${m.modifier}` : m.modifier})
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.15rem' }}>
            {activeTab === 'fire' && (
              <>
                <button
                  className="btn btn-crimson"
                  style={{ padding: '0.36rem 0.7rem', fontSize: '0.75rem', fontWeight: 700 }}
                  onClick={() => handleResolveFire(2)}
                >
                  🎲 Roll Snap/Standard Fire (2 AP)
                </button>
                <button
                  className="btn btn-active"
                  style={{ padding: '0.36rem 0.7rem', fontSize: '0.75rem' }}
                  onClick={() => handleResolveFire(3)}
                >
                  🎲 Roll Aimed / BAR Burst (3 AP)
                </button>
              </>
            )}

            {activeTab === 'spot' && (
              <>
                <button
                  className="btn btn-active"
                  style={{ padding: '0.36rem 0.75rem', fontSize: '0.75rem', fontWeight: 700 }}
                  onClick={handleResolveSpot}
                >
                  👁️ Roll D10 Spot Check (TQ {stats.tq})
                </button>
                {target && (
                  <button
                    className="btn"
                    style={{ padding: '0.36rem 0.65rem', fontSize: '0.72rem' }}
                    onClick={() => {
                      onRemoveMarker(target.instanceId);
                      onAddLog(`Removed ${target.label} at hex ${target.hex} (Dummy / Eliminated).`);
                    }}
                  >
                    ✕ Remove Contact ({target.hex})
                  </button>
                )}
              </>
            )}

            {activeTab === 'morale' && (
              <>
                <button
                  className="btn btn-active"
                  style={{ padding: '0.36rem 0.7rem', fontSize: '0.75rem', fontWeight: 700 }}
                  onClick={() => handleResolveMorale('rally')}
                >
                  🛡️ Roll Rally Check (TQ {stats.tq})
                </button>
                <button
                  className="btn"
                  style={{ padding: '0.36rem 0.7rem', fontSize: '0.75rem' }}
                  onClick={() => handleResolveMorale('morale')}
                >
                  ⚡ Roll Under-Fire Morale Check
                </button>
              </>
            )}
          </div>

          {/* Clear Visual Result Box */}
          {lastCheckResult && (
            <div
              style={{
                background:
                  lastCheckResult.type === 'success'
                    ? 'rgba(72, 130, 68, 0.28)'
                    : 'rgba(155, 48, 48, 0.28)',
                border: `1px solid ${lastCheckResult.type === 'success' ? '#7bc475' : '#e06c6c'}`,
                borderRadius: '4px',
                padding: '0.45rem 0.6rem',
                marginTop: '0.15rem'
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  color: lastCheckResult.type === 'success' ? '#a5e89f' : '#f29b9b'
                }}
              >
                {lastCheckResult.headline}
              </div>
              <div style={{ fontSize: '0.73rem', color: '#eef2e6', marginTop: '0.15rem' }}>
                {lastCheckResult.detail}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
