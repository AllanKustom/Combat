import React, { useState, useEffect, useCallback } from 'react';
import { SCENARIOS, DEFAULT_MAPS } from './data/scenarios';
import { INITIAL_US_SQUAD } from './data/squads';
import { TUTORIAL_SETUP, TUTORIAL_STEPS } from './data/tutorial';
import HeaderBar from './components/HeaderBar';
import ScenarioBriefing from './components/ScenarioBriefing';
import TacticalBoard from './components/TacticalBoard';
import SquadRoster from './components/SquadRoster';
import CounterTray from './components/CounterTray';
import TacticalLoupe from './components/TacticalLoupe';
import DiceChronicle from './components/DiceChronicle';
import TutorialCoach from './components/TutorialCoach';
import { CountersUploadModal, MapsUploadModal } from './components/AssetModals';

export default function App() {
  const [activeView, setActiveView] = useState('briefing');
  const [selectedScenarioId, setSelectedScenarioId] = useState(1);
  const [deviceMode, setDeviceMode] = useState('pc');

  const [maps, setMaps] = useState(DEFAULT_MAPS);
  const [activeMapId, setActiveMapId] = useState('map1');
  const [playableCols, setPlayableCols] = useState(null);

  const [turn, setTurn] = useState(1);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [objectiveControlled, setObjectiveControlled] = useState(false);

  const [squad, setSquad] = useState(INITIAL_US_SQUAD);
  const [boardMarkers, setBoardMarkers] = useState([
    { instanceId: 'init-1', templateId: 'unspotted', label: '? UNSPOTTED', faction: 'german', hex: '2105', detail: 'Unidentified German contact.' },
    { instanceId: 'init-2', templateId: 'unspotted', label: '? UNSPOTTED', faction: 'german', hex: '2304', detail: 'Stone Farmhouse garrison contact.' },
    { instanceId: 'init-3', templateId: 'unspotted', label: '? UNSPOTTED', faction: 'german', hex: '2608', detail: 'Road bend sentry contact.' }
  ]);

  const [selectedToken, setSelectedToken] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [cardFlipped, setCardFlipped] = useState(false);

  const [tutorialActive, setTutorialActive] = useState(false);
  const [tutorialStepIdx, setTutorialStepIdx] = useState(0);

  const [counterAssets, setCounterAssets] = useState({});
  const [loadedCountersCount, setLoadedCountersCount] = useState(0);
  const [showCountersModal, setShowCountersModal] = useState(false);
  const [showMapsModal, setShowMapsModal] = useState(false);

  const [undoStack, setUndoStack] = useState([]);
  const [logs, setLogs] = useState([
    '[0630 HRS] Mission 1: First Blood initialized on Map 1 (The Farmhouse).',
    '[0630 HRS] Able Squad positioned along western orchard edge (Cols 04–07).'
  ]);

  const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];
  const currentTutorialStep = tutorialActive ? TUTORIAL_STEPS[tutorialStepIdx] : null;

  const addLog = useCallback((msg) => {
    setLogs((prev) => [`[T${turn}] ${msg}`, ...prev]);
  }, [turn]);

  const pushUndoSnapshot = useCallback(() => {
    setUndoStack((prev) => [
      {
        squad: JSON.parse(JSON.stringify(squad)),
        boardMarkers: JSON.parse(JSON.stringify(boardMarkers)),
        objectiveControlled
      },
      ...prev.slice(0, 19)
    ]);
  }, [squad, boardMarkers, objectiveControlled]);

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const [latest, ...rest] = undoStack;
    setSquad(latest.squad);
    setBoardMarkers(latest.boardMarkers);
    setObjectiveControlled(latest.objectiveControlled);
    setUndoStack(rest);
    addLog('Undid last tactical board/roster action.');
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key.toLowerCase() === 'f' && hoveredItem?.kind === 'us') {
        setCardFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hoveredItem]);

  const startGuidedTutorial = () => {
    pushUndoSnapshot();
    setTutorialActive(true);
    setTutorialStepIdx(0);
    setActiveView('mission');
    setActiveMapId(TUTORIAL_SETUP.mapId);
    setPlayableCols(TUTORIAL_SETUP.playableCols);
    setSquad(JSON.parse(JSON.stringify(TUTORIAL_SETUP.squad)));
    setBoardMarkers(JSON.parse(JSON.stringify(TUTORIAL_SETUP.enemyContacts)));
    setTurn(1);
    setPhaseIndex(0);
    setSelectedToken(null);
    addLog('Started Guided Tutorial: Introductory Scenario 1 — A Meeting of Patrols (Cols 18–35).');
  };

  const exitGuidedTutorial = () => {
    setTutorialActive(false);
    setPlayableCols(null);
    addLog('Exited Guided Tutorial mode. Free play active.');
  };

  const handleRunTutorialAction = (step) => {
    if (step.id === 1) {
      setTutorialStepIdx(1);
    } else if (step.id === 2) {
      const taylor = squad.find((s) => s.id === 'taylor');
      if (taylor) {
        setHoveredItem({
          uid: 'us-taylor',
          kind: 'us',
          id: 'taylor',
          label: taylor.shortName,
          rank: taylor.rank,
          status: taylor.status,
          hex: taylor.hex,
          raw: taylor
        });
      }
      addLog('Tutorial: Inspected Sgt. Taylor (TQ 7 / WS 6).');
      setTutorialStepIdx(2);
    } else if (step.id === 3) {
      setPhaseIndex(1);
      addLog('Tutorial: Friendly Card played — Initiative set (Able = 2, Baker = 4). Advancing to Orders.');
      setTutorialStepIdx(3);
    } else if (step.id === 4) {
      pushUndoSnapshot();
      setSquad((prev) =>
        prev.map((s) => (s.id === 'taylor' ? { ...s, hex: '2513', ap: Math.max(0, s.ap - 2) } : s))
      );
      addLog('Tutorial: Sgt. Taylor advanced from 2516 to hedgerow cover at 2513.');
      setTutorialStepIdx(4);
    } else if (step.id === 5) {
      pushUndoSnapshot();
      setPhaseIndex(2);
      setSquad((prev) =>
        prev.map((s) => (s.id === 'brubaker' ? { ...s, hex: '2613', ap: Math.max(0, s.ap - 2) } : s))
      );
      addLog('Tutorial: Pvt. Brubaker (BAR) moved to 2613; Enemy AI phase checked.');
      setTutorialStepIdx(5);
    } else if (step.id === 6) {
      pushUndoSnapshot();
      setPhaseIndex(3);
      setSquad((prev) =>
        prev.map((s) => (s.id === 'cragg' ? { ...s, hex: '2413', ap: Math.max(0, s.ap - 2) } : s))
      );
      addLog('Tutorial: Pvt. Cragg moved to 2413; running Impulses 1–4.');
      setTutorialStepIdx(6);
    } else if (step.id === 7) {
      const roll = Math.floor(Math.random() * 10);
      const hit = roll <= 6;
      addLog(
        `Tutorial Fire Check vs hex 2406: Rolled 1D10 = [${roll}] vs WS 6 → ${
          hit ? 'HIT! Contact at 2406 spotted & suppressed!' : 'MISS! Rounds strike the bocage bank.'
        }`
      );
      setTutorialStepIdx(7);
    }
  };

  const handleLaunchMission = (sc) => {
    setTutorialActive(false);
    setPlayableCols(null);
    setSelectedScenarioId(sc.id);
    setActiveMapId(sc.defaultMapId || 'map1');
    setTurn(1);
    setPhaseIndex(0);
    setObjectiveControlled(false);
    setActiveView('mission');
    addLog(`Deployed ${sc.title} on ${sc.mapLayout}.`);
  };

  const handleUpdateSoldier = (id, patch) => {
    pushUndoSnapshot();
    setSquad((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleRefreshAllAp = () => {
    pushUndoSnapshot();
    setSquad((prev) => prev.map((s) => ({ ...s, ap: s.maxAp })));
    addLog('Refreshed Action Points (AP) for all U.S. soldiers.');
  };

  const handlePlaceOrMoveToHex = (token, hexId) => {
    pushUndoSnapshot();
    if (token.kind === 'us') {
      setSquad((prev) => prev.map((s) => (s.id === token.id ? { ...s, hex: hexId } : s)));
      addLog(`${token.label} moved to hex ${hexId}.`);
    } else if (token.kind === 'marker') {
      setBoardMarkers((prev) =>
        prev.map((m) => (m.instanceId === token.id ? { ...m, hex: hexId } : m))
      );
      addLog(`Relocated ${token.label} to hex ${hexId}.`);
    } else if (token.kind === 'template') {
      const newMarker = {
        instanceId: `mk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        templateId: token.templateId,
        label: token.label,
        faction: token.faction,
        detail: token.raw?.detail || '',
        hex: hexId
      };
      setBoardMarkers((prev) => [...prev, newMarker]);
      addLog(`Placed ${token.label} marker in hex ${hexId}.`);
    }
  };

  const resolveCounterImage = (tok) => {
    if (!tok || loadedCountersCount === 0) return null;
    if (tok.kind === 'us' && tok.raw) {
      const isSuppressed = tok.raw.status === 'Suppressed' || tok.raw.status === 'Pinned';
      const preferred = isSuppressed ? tok.raw.counterKeys[1] : tok.raw.counterKeys[0];
      return (
        counterAssets[preferred.toLowerCase()] ||
        counterAssets[tok.raw.counterKeys[0].toLowerCase()] ||
        null
      );
    }
    const keys = tok.raw?.imageKeys || [];
    for (const k of keys) {
      if (counterAssets[k.toLowerCase()]) return counterAssets[k.toLowerCase()];
    }
    return null;
  };

  const resolveCharacterCardImage = (soldier, flipped) => {
    if (!soldier || loadedCountersCount === 0) return null;
    const key = flipped ? soldier.cardBackKey : soldier.cardFrontKey;
    return key ? counterAssets[key.toLowerCase()] || null : null;
  };

  const resolveDiceImage = (sides, value) => {
    if (loadedCountersCount === 0) return null;
    if (sides === 6) {
      return counterAssets[`d6 - ${value}.png`] || null;
    }
    if (sides === 10) {
      const idx = String(value % 10).padStart(2, '0');
      return counterAssets[`d10-w${idx}.gif`] || counterAssets[`d10-b${idx}a.gif`] || null;
    }
    return null;
  };

  const kiaCount = squad.filter((s) => s.status === 'Down / KIA').length;
  const activeEnemies = boardMarkers.filter((m) => m.faction === 'german').length;

  return (
    <div>
      <HeaderBar
        activeView={activeView}
        setActiveView={setActiveView}
        scenario={scenario}
        turn={turn}
        setTurn={setTurn}
        phaseIndex={phaseIndex}
        setPhaseIndex={setPhaseIndex}
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
        canUndo={undoStack.length > 0}
        onUndo={handleUndo}
        onOpenCountersModal={() => setShowCountersModal(true)}
        onOpenMapsModal={() => setShowMapsModal(true)}
        loadedCountersCount={loadedCountersCount}
        tutorialActive={tutorialActive}
        onStartTutorial={startGuidedTutorial}
      />

      {activeView === 'briefing' ? (
        <ScenarioBriefing
          scenarios={SCENARIOS}
          selectedScenarioId={selectedScenarioId}
          onSelectScenario={setSelectedScenarioId}
          maps={maps}
          onLaunchMission={handleLaunchMission}
        />
      ) : (
        <main className={`workspace-shell ${deviceMode === 'ipad' ? 'ipad-mode' : ''}`}>
          <TutorialCoach
            isOpen={tutorialActive}
            stepIndex={tutorialStepIdx}
            steps={TUTORIAL_STEPS}
            onPrevStep={() => setTutorialStepIdx((i) => Math.max(0, i - 1))}
            onNextStep={() => setTutorialStepIdx((i) => Math.min(TUTORIAL_STEPS.length - 1, i + 1))}
            onSelectStep={setTutorialStepIdx}
            onRunStepAction={handleRunTutorialAction}
            onExitTutorial={exitGuidedTutorial}
          />

          {/* Victory & Objective Ribbon */}
          <div className="status-ribbon">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem', fontSize: '0.8rem' }}>
              <span>
                <strong style={{ color: '#c5a059' }}>OBJECTIVE:</strong>{' '}
                {tutorialActive
                  ? 'Introductory Scenario 1: Scout Hedgerow Contacts (Cols 18–35)'
                  : scenario.objectiveLabel}
              </span>
              <button
                className={`btn ${objectiveControlled ? 'btn-active' : ''}`}
                style={{ padding: '0.22rem 0.55rem', fontSize: '0.72rem' }}
                onClick={() => {
                  pushUndoSnapshot();
                  setObjectiveControlled(!objectiveControlled);
                  addLog(
                    !objectiveControlled
                      ? `Objective ${scenario.objectiveLabel} SECURED by U.S. forces.`
                      : `Objective ${scenario.objectiveLabel} marked CONTESTED.`
                  );
                }}
              >
                {objectiveControlled ? '★ SECURED' : '☆ CONTESTED'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', fontWeight: 700 }}>
              <span style={{ color: '#8bb8e8' }}>GERMAN CONTACTS: {activeEnemies}</span>
              <span style={{ color: kiaCount > 0 ? '#e06c6c' : '#a8b39e' }}>
                U.S. CASUALTIES: {kiaCount} / {squad.length}
              </span>
            </div>
          </div>

          <div className="workspace-grid">
            <div>
              <TacticalBoard
                maps={maps}
                activeMapId={activeMapId}
                onSelectMap={setActiveMapId}
                squad={squad}
                boardMarkers={boardMarkers}
                selectedToken={selectedToken}
                onSelectToken={setSelectedToken}
                onPlaceOrMoveToHex={handlePlaceOrMoveToHex}
                onHoverItem={(item) => setHoveredItem(item)}
                onLeaveHover={() => setHoveredItem(null)}
                resolveCounterImage={resolveCounterImage}
                onOpenMapsModal={() => setShowMapsModal(true)}
                highlightedHexes={currentTutorialStep?.highlightHexes || []}
                playableCols={playableCols}
              />
            </div>

            <div>
              <SquadRoster
                squad={squad}
                selectedToken={selectedToken}
                onSelectToken={setSelectedToken}
                onUpdateSoldier={handleUpdateSoldier}
                onRefreshAllAp={handleRefreshAllAp}
                onHoverItem={(item) => setHoveredItem(item)}
                onLeaveHover={() => setHoveredItem(null)}
                resolveCounterImage={resolveCounterImage}
              />

              <CounterTray
                selectedToken={selectedToken}
                onSelectToken={setSelectedToken}
                boardMarkers={boardMarkers}
                onRemoveMarker={(instanceId) => {
                  pushUndoSnapshot();
                  setBoardMarkers((prev) => prev.filter((m) => m.instanceId !== instanceId));
                }}
                onClearAllMarkers={() => {
                  pushUndoSnapshot();
                  setBoardMarkers([]);
                  addLog('Cleared all deployed tactical markers.');
                }}
                onHoverItem={(item) => setHoveredItem(item)}
                onLeaveHover={() => setHoveredItem(null)}
                resolveCounterImage={resolveCounterImage}
              />

              <DiceChronicle
                logs={logs}
                onAddLog={addLog}
                onClearLogs={() => setLogs([])}
                resolveDiceImage={resolveDiceImage}
              />
            </div>
          </div>
        </main>
      )}

      <TacticalLoupe
        hoveredItem={hoveredItem}
        cardFlipped={cardFlipped}
        onToggleFlip={() => setCardFlipped((prev) => !prev)}
        resolveCounterImage={resolveCounterImage}
        resolveCharacterCardImage={resolveCharacterCardImage}
      />

      <CountersUploadModal
        isOpen={showCountersModal}
        onClose={() => setShowCountersModal(false)}
        onCountersLoaded={(mapObj, count) => {
          setCounterAssets(mapObj);
          setLoadedCountersCount(count);
          addLog(`Mounted ${count} counter & card assets from Combat Vol. 1 Counters.zip.`);
        }}
        loadedCount={loadedCountersCount}
      />

      <MapsUploadModal
        isOpen={showMapsModal}
        onClose={() => setShowMapsModal(false)}
        maps={maps}
        onAddMaps={(newMaps) => setMaps((prev) => [...prev, ...newMaps])}
        onSelectMap={setActiveMapId}
      />
    </div>
  );
}
