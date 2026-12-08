import React, { useState } from 'react';

export default function DiceChronicle({ logs, onAddLog, onClearLogs, resolveDiceImage }) {
  const [modifier, setModifier] = useState(0);
  const [lastRoll, setLastRoll] = useState(null);
  const [customNote, setCustomNote] = useState('');

  const rollDie = (sides) => {
    const raw = Math.floor(Math.random() * sides) + 1;
    const total = raw + modifier;
    const entry = {
      sides,
      raw,
      modifier,
      total,
      imgUrl: resolveDiceImage(sides, raw)
    };
    setLastRoll(entry);
    const modStr = modifier === 0 ? '' : modifier > 0 ? ` +${modifier}` : ` ${modifier}`;
    onAddLog(`Rolled 1D${sides}: [${raw}]${modStr} = ${total}`);
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!customNote.trim()) return;
    onAddLog(customNote.trim());
    setCustomNote('');
  };

  const downloadChronicle = () => {
    const blob = new Blob([logs.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'combat_mission_chronicle.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="panel-box">
      <div className="panel-title">
        <span>🎲 COMBAT! DICE & MISSION CHRONICLE</span>
        <button className="btn" style={{ padding: '0.18rem 0.45rem', fontSize: '0.68rem' }} onClick={downloadChronicle}>
          ⬇ Export .TXT
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem', marginBottom: '0.55rem' }}>
        <button className="btn btn-active" onClick={() => rollDie(6)}>
          1D6
        </button>
        <button className="btn btn-active" onClick={() => rollDie(10)}>
          1D10
        </button>
        <button className="btn btn-active" onClick={() => rollDie(100)}>
          D100
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', marginLeft: 'auto', fontSize: '0.72rem' }}>
          <span>MOD:</span>
          {[-2, -1, 0, 1, 2].map((m) => (
            <button
              key={m}
              className={`btn ${modifier === m ? 'btn-active' : ''}`}
              style={{ padding: '0.15rem 0.35rem', fontSize: '0.68rem' }}
              onClick={() => setModifier(m)}
            >
              {m > 0 ? `+${m}` : m}
            </button>
          ))}
        </div>
      </div>

      {lastRoll && (
        <div
          style={{
            background: '#141812',
            border: '1px solid #c5a059',
            borderRadius: '4px',
            padding: '0.45rem 0.65rem',
            marginBottom: '0.55rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem'
          }}
        >
          {lastRoll.imgUrl && (
            <img src={lastRoll.imgUrl} alt="Die" style={{ width: '34px', height: '34px', objectFit: 'contain' }} />
          )}
          <div style={{ fontSize: '0.8rem' }}>
            <strong style={{ color: '#c5a059' }}>1D{lastRoll.sides} RESULT: {lastRoll.total}</strong>{' '}
            <span style={{ color: '#9ba592' }}>
              (Raw: {lastRoll.raw}
              {lastRoll.modifier !== 0 ? `, Mod: ${lastRoll.modifier > 0 ? '+' : ''}${lastRoll.modifier}` : ''})
            </span>
          </div>
        </div>
      )}

      <div
        style={{
          background: '#121510',
          border: '1px solid #3a4233',
          borderRadius: '3px',
          padding: '0.45rem',
          height: '140px',
          overflowY: 'auto',
          fontSize: '0.72rem',
          lineHeight: 1.45,
          marginBottom: '0.45rem'
        }}
      >
        {logs.map((entry, idx) => (
          <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '0.15rem 0' }}>
            {entry}
          </div>
        ))}
      </div>

      <form onSubmit={handleNoteSubmit} style={{ display: 'flex', gap: '0.35rem' }}>
        <input
          type="text"
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          placeholder="Add tactical chronicle entry..."
          style={{
            flex: 1,
            background: '#141812',
            color: '#e6dec8',
            border: '1px solid #4a5442',
            padding: '0.3rem 0.5rem',
            fontSize: '0.74rem',
            borderRadius: '3px'
          }}
        />
        <button type="submit" className="btn">
          Log
        </button>
        <button type="button" className="btn" onClick={onClearLogs}>
          Clear
        </button>
      </form>
    </div>
  );
}
