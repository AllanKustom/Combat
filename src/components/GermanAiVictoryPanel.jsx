import React, { useState, useMemo } from 'react';
import { GERMAN_AI_POSTURES, SCENARIO_OBJECTIVES } from '../data/scenarioObjectives';
import { calculateHexDistance } from '../data/combatRules';

export default function GermanAiVictoryPanel({
  scenario,
  turn,
  squad,
  boardMarkers,
  objectiveControlled,
  onToggleObjective,
  onPlaceOrMoveToHex,
  onRemoveMarker,
  onAddLog
}) {
  const [selectedPostureId, setSelectedPostureId] = useState('alert');
  const [completedChecklistIds, setCompletedChecklistIds] = useState([]);

  const objData = SCENARIO_OBJECTIVES[scenario?.id] || SCENARIO_OBJECTIVES[1];
  const posture =
    GERMAN_AI_POSTURES.find((p) => p.id === selectedPostureId) || GERMAN_AI_POSTURES[0];

  const germanContacts = useMemo(
    () => boardMarkers.filter((m) => m.faction === 'german' && m.hex),
    [boardMarkers]
  );

  const activeUs = useMemo(
    () => squad.filter((s) => s.hex && s.status !== 'Down / KIA'),
    [squad]
  );

  // Pick nearest German contact to any active U.S. soldier for quick AI prompt guidance
  const nearestPair = useMemo(() => {
    let best = null;
    germanContacts.forEach((g) => {
      activeUs.forEach((u) => {
        const d = calculateHexDistance(g.hex, u.hex);
        if (d !== null && (!best || d < best.dist)) {
          best = { german: g, us: u, dist: d };
        }
      });
    });
    return best;
  }, [germanContacts, activeUs]);

  const toggleChecklistItem = (id) => {
    setCompletedChecklistIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      return next;
    });
  };

  const handleAssignOrderMarker = () => {
    if (!nearestPair?.german?.hex) {
      onAddLog('No German contact on map to assign an order marker.');
      return;
    }
    const targetHex = nearestPair.german.hex;
    const token = {
      uid: `template-${posture.markerTemplateId}`,
      kind: 'template',
      templateId: posture.markerTemplateId,
      label: posture.label,
      faction: 'marker',
      raw: {
        imageKeys:
          posture.markerTemplateId === 'alert'
            ? ['Alert.png', 'german_alert.png']
            : posture.markerTemplateId === 'aggressive'
            ? ['aggressive.png', 'Agress.png']
            : posture.markerTemplateId === 'cautious'
            ? ['cautious.png']
            : ['G Order- Duck Back.png', 'german_duck_back.png'],
        detail: posture.summary
      }
    };
    onPlaceOrMoveToHex(token, targetHex);
    onAddLog(`[GERMAN AI] Placed ${posture.label} order marker at hex ${targetHex}.`);
  };

  const handleRevealOrClearContact = (mode) => {
    if (!nearestPair?.german) return;
    const g = nearestPair.german;
    if (mode === 'dummy') {
      onRemoveMarker(g.instanceId);
      onAddLog(`[RECON] Contact at ${g.hex} identified as DUMMY and removed.`);
    } else {
      onPlaceOrMoveToHex(
        {
          uid: `mk-${g.instanceId}`,
          kind: 'marker',
          id: g.instanceId,
          label: 'GRENADIER',
          faction: 'german',
          hex: g.hex,
          raw: {
            ...g,
            label: 'GRENADIER',
            imageKeys: ['blue_soldat_scholz.png', 'blue_soldat_horn.png'],
            detail: 'Revealed Wehrmacht rifle team.'
          }
        },
        g.hex
      );
      onAddLog(`[RECON] Revealed German contact at ${g.hex} as GRENADIER.`);
    }
  };

  const turnWarning = turn > objData.turnLimit;

  return (
    <div className="panel-box" style={{ borderColor: '#7c6744' }}>
      <div className="panel-title">
        <span>🎖️ GERMAN AI & MISSION CHECKLIST</span>
        <span style={{ fontSize: '0.7rem', color: turnWarning ? '#e06c6c' : '#c5a059' }}>
          TURN {turn} / {objData.turnLimit}
        </span>
      </div>

      {/* German AI Posture Selector */}
      <div style={{ marginBottom: '0.55rem' }}>
        <div style={{ fontSize: '0.68rem', color: '#a8b39e', marginBottom: '0.25rem' }}>
          GERMAN AI POSTURE & ORDER PROMPT
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginBottom: '0.4rem' }}>
          {GERMAN_AI_POSTURES.map((p) => (
            <button
              key={p.id}
              className={`btn ${p.id === selectedPostureId ? 'btn-active' : ''}`}
              style={{ padding: '0.2rem 0.48rem', fontSize: '0.69rem' }}
              onClick={() => setSelectedPostureId(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div
          style={{
            background: '#151912',
            border: '1px solid #3f4837',
            borderRadius: '4px',
            padding: '0.45rem 0.55rem',
            fontSize: '0.74rem',
            lineHeight: 1.45
          }}
        >
          <div>
            <strong style={{ color: '#8bb8e8' }}>[{posture.label}]</strong> {posture.summary}
          </div>
          {nearestPair && (
            <div style={{ marginTop: '0.25rem', fontSize: '0.71rem', color: '#c5a059' }}>
              Closest Contact: <strong>{nearestPair.german.label}</strong> @ <strong>{nearestPair.german.hex}</strong>{' '}
              ({nearestPair.dist} hexes from {nearestPair.us.shortName} @ {nearestPair.us.hex})
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.38rem' }}>
          <button
            className="btn btn-active"
            style={{ padding: '0.24rem 0.5rem', fontSize: '0.7rem' }}
            onClick={handleAssignOrderMarker}
          >
            + Place {posture.label} on Closest Contact
          </button>
          {nearestPair && (
            <>
              <button
                className="btn"
                style={{ padding: '0.24rem 0.45rem', fontSize: '0.69rem' }}
                onClick={() => handleRevealOrClearContact('reveal')}
              >
                Reveal Contact
              </button>
              <button
                className="btn"
                style={{ padding: '0.24rem 0.45rem', fontSize: '0.69rem' }}
                onClick={() => handleRevealOrClearContact('dummy')}
              >
                Clear Dummy
              </button>
            </>
          )}
        </div>
      </div>

      {/* Scenario Objective & Victory Checklist */}
      <div style={{ borderTop: '1px solid #3a4233', paddingTop: '0.5rem', fontSize: '0.74rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
          <strong style={{ color: '#c5a059' }}>
            {objData.code}: {objData.title}
          </strong>
          <button
            className={`btn ${objectiveControlled ? 'btn-active' : ''}`}
            style={{ padding: '0.18rem 0.45rem', fontSize: '0.68rem' }}
            onClick={onToggleObjective}
          >
            {objectiveControlled ? '★ Objective Held' : '☆ Mark Held'}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.4rem' }}>
          {objData.checklist.map((item) => {
            const done = completedChecklistIds.includes(item.id);
            return (
              <label
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.38rem',
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  color: done ? '#9cb08c' : '#e6ecdf',
                  textDecoration: done ? 'line-through' : 'none'
                }}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleChecklistItem(item.id)}
                  style={{ marginTop: '0.15rem' }}
                />
                <span>{item.label}</span>
              </label>
            );
          })}
        </div>

        <div style={{ fontSize: '0.7rem', color: '#aeb8a5', fontStyle: 'italic' }}>
          {objData.aiNotes}
        </div>
      </div>
    </div>
  );
}
