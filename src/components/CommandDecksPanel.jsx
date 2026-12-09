import React, { useState } from 'react';
import { GERMAN_DECK_CARDS, FRIENDLY_DECK_CARDS } from '../data/decks';

function shuffleCards(cards) {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function CommandDecksPanel({
  resolveAssetKey,
  onAddLog,
  onHoverItem,
  onLeaveHover
}) {
  const [friendlyDraw, setFriendlyDraw] = useState(() => shuffleCards(FRIENDLY_DECK_CARDS));
  const [friendlyHand, setFriendlyHand] = useState([]);
  const [friendlyDiscard, setFriendlyDiscard] = useState([]);
  const [activeFriendlyCard, setActiveFriendlyCard] = useState(null);
  const [friendlyShowBack, setFriendlyShowBack] = useState(false);

  const [germanDraw, setGermanDraw] = useState(() => shuffleCards(GERMAN_DECK_CARDS));
  const [germanDiscard, setGermanDiscard] = useState([]);
  const [activeGermanCard, setActiveGermanCard] = useState(null);
  const [germanShowBack, setGermanShowBack] = useState(false);

  const [modalCard, setModalCard] = useState(null);

  const handleDrawFriendly = () => {
    let pool = [...friendlyDraw];
    let disc = [...friendlyDiscard];
    if (pool.length === 0) {
      if (disc.length === 0) return;
      pool = shuffleCards(disc);
      disc = [];
      onAddLog('Reshuffled Friendly Command discard pile into draw deck.');
    }
    const drawn = pool[0];
    const rest = pool.slice(1);
    setFriendlyDraw(rest);
    setFriendlyDiscard(disc);
    setFriendlyHand((prev) => [...prev, drawn]);
    setActiveFriendlyCard(drawn);
    setFriendlyShowBack(false);
    onAddLog(`Drew ${drawn.name} to Friendly hand (${rest.length} left in deck).`);
  };

  const handlePlayFriendlyCard = (card) => {
    setFriendlyHand((prev) => prev.filter((c) => c.id !== card.id));
    setFriendlyDiscard((prev) => [card, ...prev]);
    setActiveFriendlyCard(card);
    setFriendlyShowBack(false);
    onAddLog(`Played ${card.name} to table / discard.`);
  };

  const handleDiscardAllFriendlyHand = () => {
    if (friendlyHand.length === 0) return;
    setFriendlyDiscard((prev) => [...friendlyHand, ...prev]);
    setFriendlyHand([]);
    onAddLog(`Discarded ${friendlyHand.length} Friendly hand card(s) for cleanup.`);
  };

  const handleResetFriendlyDeck = () => {
    const reshuffled = shuffleCards(FRIENDLY_DECK_CARDS);
    setFriendlyDraw(reshuffled);
    setFriendlyHand([]);
    setFriendlyDiscard([]);
    setActiveFriendlyCard(null);
    setFriendlyShowBack(false);
    onAddLog(`Reset & shuffled all ${FRIENDLY_DECK_CARDS.length} Friendly Command Cards.`);
  };

  const handleDrawGerman = () => {
    let pool = [...germanDraw];
    let disc = [...germanDiscard];
    if (pool.length === 0) {
      if (disc.length === 0) return;
      pool = shuffleCards(disc);
      disc = [];
      onAddLog('Reshuffled German AI discard pile into draw deck.');
    }
    const drawn = pool[0];
    const rest = pool.slice(1);
    if (activeGermanCard) {
      disc = [activeGermanCard, ...disc];
    }
    setGermanDraw(rest);
    setGermanDiscard(disc);
    setActiveGermanCard(drawn);
    setGermanShowBack(false);
    onAddLog(`German AI drew ${drawn.name} (${rest.length} left in deck).`);
  };

  const handleResetGermanDeck = () => {
    const reshuffled = shuffleCards(GERMAN_DECK_CARDS);
    setGermanDraw(reshuffled);
    setGermanDiscard([]);
    setActiveGermanCard(null);
    setGermanShowBack(false);
    onAddLog(`Reset & shuffled all ${GERMAN_DECK_CARDS.length} German AI Cards.`);
  };

  const friendlyBackUrl = resolveAssetKey('US Cards Back.png');
  const germanBackUrl = resolveAssetKey('German Cards Back.png');

  return (
    <div className="panel-box">
      <div className="panel-title">
        <span>🃏 COMMAND & ENEMY AI CARD DECKS</span>
        <span style={{ fontSize: '0.68rem', color: '#a8b39e' }}>
          US: {FRIENDLY_DECK_CARDS.length} CARDS // GER: {GERMAN_DECK_CARDS.length} CARDS
        </span>
      </div>

      {/* Friendly Command Deck Section */}
      <div
        style={{
          background: '#171b14',
          border: '1px solid #4a5442',
          borderRadius: '4px',
          padding: '0.6rem',
          marginBottom: '0.7rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.35rem',
            marginBottom: '0.5rem'
          }}
        >
          <strong style={{ color: '#e6c67e', fontSize: '0.78rem' }}>
            🇺🇸 FRIENDLY COMMAND DECK ({friendlyDraw.length} draw / {friendlyHand.length} hand / {friendlyDiscard.length} played)
          </strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            <button
              className="btn btn-active"
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
              onClick={handleDrawFriendly}
            >
              + Draw Card
            </button>
            {friendlyHand.length > 0 && (
              <button
                className="btn"
                style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
                onClick={handleDiscardAllFriendlyHand}
              >
                Discard Hand
              </button>
            )}
            <button
              className="btn"
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
              onClick={handleResetFriendlyDeck}
            >
              ↻ Shuffle
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '115px minmax(0, 1fr)', gap: '0.6rem', alignItems: 'start' }}>
          <div>
            <div
              onClick={handleDrawFriendly}
              style={{
                cursor: 'pointer',
                border: '1px solid #c5a059',
                borderRadius: '4px',
                overflow: 'hidden',
                background: '#10130e'
              }}
              title="Click to draw a Friendly Command Card"
            >
              {friendlyBackUrl ? (
                <img src={friendlyBackUrl} alt="Friendly Card Back" style={{ width: '100%', display: 'block' }} />
              ) : (
                <div style={{ padding: '1rem 0.4rem', textAlign: 'center', fontSize: '0.7rem' }}>US DECK BACK</div>
              )}
            </div>
            <div style={{ fontSize: '0.66rem', color: '#9ba592', textAlign: 'center', marginTop: '0.25rem' }}>
              Click back to draw
            </div>
          </div>

          <div>
            {activeFriendlyCard ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#f3ebd3' }}>
                    {activeFriendlyCard.name} ({friendlyShowBack ? 'BACK' : 'FRONT'})
                  </span>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button
                      className="btn"
                      style={{ padding: '0.14rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => setFriendlyShowBack((b) => !b)}
                    >
                      Flip
                    </button>
                    <button
                      className="btn"
                      style={{ padding: '0.14rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => setModalCard({ card: activeFriendlyCard, showBack: friendlyShowBack })}
                    >
                      Zoom
                    </button>
                  </div>
                </div>
                <img
                  src={resolveAssetKey(friendlyShowBack ? activeFriendlyCard.backKey : activeFriendlyCard.frontKey)}
                  alt={activeFriendlyCard.name}
                  onClick={() => setModalCard({ card: activeFriendlyCard, showBack: friendlyShowBack })}
                  style={{
                    width: '100%',
                    maxHeight: '190px',
                    objectFit: 'contain',
                    borderRadius: '4px',
                    border: '1px solid #4a5442',
                    background: '#10130e',
                    cursor: 'zoom-in'
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  padding: '0.85rem',
                  background: '#121510',
                  border: '1px dashed #4a5442',
                  borderRadius: '4px',
                  fontSize: '0.74rem',
                  color: '#a8b39e',
                  lineHeight: 1.45
                }}
              >
                No Friendly Command Card active yet. Click <strong>+ Draw Card</strong> to draw from the 52-card deck.
              </div>
            )}
          </div>
        </div>

        {/* Friendly Hand Strip */}
        {friendlyHand.length > 0 && (
          <div style={{ marginTop: '0.55rem', borderTop: '1px solid #2e3628', paddingTop: '0.45rem' }}>
            <div style={{ fontSize: '0.68rem', color: '#c5a059', fontWeight: 700, marginBottom: '0.3rem' }}>
              IN HAND ({friendlyHand.length}) — Click Inspect to view, or Play to discard:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
              {friendlyHand.map((card) => (
                <div
                  key={card.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#22281e',
                    border: '1px solid #3f4838',
                    borderRadius: '3px',
                    padding: '0.25rem 0.45rem',
                    fontSize: '0.72rem'
                  }}
                >
                  <span>{card.name}</span>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button
                      className="btn"
                      style={{ padding: '0.12rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => {
                        setActiveFriendlyCard(card);
                        setFriendlyShowBack(false);
                      }}
                    >
                      Inspect
                    </button>
                    <button
                      className="btn btn-crimson"
                      style={{ padding: '0.12rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => handlePlayFriendlyCard(card)}
                    >
                      Play
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* German AI Deck Section */}
      <div
        style={{
          background: '#171b14',
          border: '1px solid #4a5442',
          borderRadius: '4px',
          padding: '0.6rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.35rem',
            marginBottom: '0.5rem'
          }}
        >
          <strong style={{ color: '#9bc2e6', fontSize: '0.78rem' }}>
            🇩🇪 GERMAN AI DECK ({germanDraw.length} draw / {germanDiscard.length} played)
          </strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            <button
              className="btn btn-active"
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
              onClick={handleDrawGerman}
            >
              ⚡ Draw German AI Card
            </button>
            <button
              className="btn"
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.7rem' }}
              onClick={handleResetGermanDeck}
            >
              ↻ Shuffle
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '115px minmax(0, 1fr)', gap: '0.6rem', alignItems: 'start' }}>
          <div>
            <div
              onClick={handleDrawGerman}
              style={{
                cursor: 'pointer',
                border: '1px solid #7d9ab8',
                borderRadius: '4px',
                overflow: 'hidden',
                background: '#10130e'
              }}
              title="Click to draw a German AI Card"
            >
              {germanBackUrl ? (
                <img src={germanBackUrl} alt="German Card Back" style={{ width: '100%', display: 'block' }} />
              ) : (
                <div style={{ padding: '1rem 0.4rem', textAlign: 'center', fontSize: '0.7rem' }}>GERMAN BACK</div>
              )}
            </div>
            <div style={{ fontSize: '0.66rem', color: '#9ba592', textAlign: 'center', marginTop: '0.25rem' }}>
              Click back to draw
            </div>
          </div>

          <div>
            {activeGermanCard ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#f3ebd3' }}>
                    {activeGermanCard.name} ({germanShowBack ? 'BACK' : 'FRONT'})
                  </span>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button
                      className="btn"
                      style={{ padding: '0.14rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => setGermanShowBack((b) => !b)}
                    >
                      Flip
                    </button>
                    <button
                      className="btn"
                      style={{ padding: '0.14rem 0.4rem', fontSize: '0.66rem' }}
                      onClick={() => setModalCard({ card: activeGermanCard, showBack: germanShowBack })}
                    >
                      Zoom
                    </button>
                  </div>
                </div>
                <img
                  src={resolveAssetKey(germanShowBack ? activeGermanCard.backKey : activeGermanCard.frontKey)}
                  alt={activeGermanCard.name}
                  onClick={() => setModalCard({ card: activeGermanCard, showBack: germanShowBack })}
                  style={{
                    width: '100%',
                    maxHeight: '190px',
                    objectFit: 'contain',
                    borderRadius: '4px',
                    border: '1px solid #4a5442',
                    background: '#10130e',
                    cursor: 'zoom-in'
                  }}
                />
                <div style={{ fontSize: '0.69rem', color: '#b7c2ad', marginTop: '0.3rem', lineHeight: 1.35 }}>
                  {activeGermanCard.postureHint}
                </div>
              </div>
            ) : (
              <div
                style={{
                  padding: '0.85rem',
                  background: '#121510',
                  border: '1px dashed #4a5442',
                  borderRadius: '4px',
                  fontSize: '0.74rem',
                  color: '#a8b39e',
                  lineHeight: 1.45
                }}
              >
                No German AI Card drawn yet. Click <strong>Draw German AI Card</strong> during Enemy AI or Impulse checks.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Large Card Zoom Modal */}
      {modalCard && (
        <div className="modal-backdrop" onClick={() => setModalCard(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="panel-title">
              <span>
                {modalCard.card.name} ({modalCard.showBack ? 'CARD BACK' : 'CARD FRONT'})
              </span>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  className="btn"
                  style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}
                  onClick={() => setModalCard((m) => ({ ...m, showBack: !m.showBack }))}
                >
                  Flip Card
                </button>
                <button className="btn" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }} onClick={() => setModalCard(null)}>
                  ✕ Close
                </button>
              </div>
            </div>
            <img
              src={resolveAssetKey(modalCard.showBack ? modalCard.card.backKey : modalCard.card.frontKey)}
              alt={modalCard.card.name}
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '4px' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
