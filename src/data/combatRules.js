export const TERRAIN_COVER_MODIFIERS = [
  { id: 'open', label: 'Open Ground / Road / Stream', modifier: 0, note: 'No cover protection (0)' },
  { id: 'brush', label: 'Brush / Orchard / Light Woods / Crater', modifier: -1, note: 'Light cover (-1 to hit)' },
  { id: 'woods', label: 'Heavy Woods / Bocage / Hedgerow / Foxhole', modifier: -2, note: 'Solid cover (-2 to hit)' },
  { id: 'stone', label: 'Stone Wall / Farmhouse / Ruin / Bunker', modifier: -3, note: 'Hard cover (-3 to hit)' }
];

export const SITUATION_MODIFIERS = [
  { id: 'aimed', label: 'Aimed Fire (+1 AP)', modifier: 1, note: '+1 to hit when spending an extra AP to aim' },
  { id: 'point_blank', label: 'Point-Blank Range (1–2 Hexes)', modifier: 1, note: '+1 close-quarters bonus' },
  { id: 'long_range', label: 'Long Range (Beyond Effective)', modifier: -1, note: '-1 penalty at extended range' },
  { id: 'moving_target', label: 'Target Moved / Pinned / Prone', modifier: -1, note: '-1 harder to hit' },
  { id: 'suppressed_firer', label: 'Firer Suppressed / Shaken', modifier: -2, note: '-2 penalty while under fire' },
  { id: 'smoke', label: 'Firing Through Smoke / Dusk', modifier: -2, note: '-2 obscured visibility' }
];

export const IMPULSE_PHASES = [
  {
    index: 0,
    code: 'PHASE 1',
    name: 'Friendly Command & Initiative',
    summary: 'Draw Friendly Command Card(s). Assign initiative numbers to squads/teams for the 4 impulses.',
    checklist: [
      'Draw 1 Friendly Command Card (or scenario limit) from the Command Deck.',
      'Check Command Radius (4 hexes from Sgt. Mayfield) for out-of-command penalties.',
      'Note impulse activation numbers for Able & Baker teams.'
    ]
  },
  {
    index: 1,
    code: 'PHASE 2',
    name: 'U.S. Orders Assignment',
    summary: 'Assign stance/orders (Fire, Move, Cautious, Overwatch, Rally) and refresh Action Points.',
    checklist: [
      'Click "Refresh AP" on Squad Roster if starting a fresh turn.',
      'Decide which soldiers will Move (1–2 AP/hex), Fire (2–3 AP), or Rally (2 AP).',
      'Keep BAR gunner (Pvt. Brubaker) positioned for Suppressive Fire (3 AP).'
    ]
  },
  {
    index: 2,
    code: 'PHASE 3',
    name: 'German AI Draw & Orders',
    summary: 'Draw German AI Card(s) for active enemy contacts and determine enemy stance/reactions.',
    checklist: [
      'Draw a German AI Card in the Command Decks panel.',
      'Apply order markers (Alert, Cautious, Aggressive, Duck Back) to spotted Germans.',
      'Check if unspotted contacts within 8 hexes are revealed by clear Line of Sight.'
    ]
  },
  {
    index: 3,
    code: 'PHASE 4',
    name: '4-Impulse Execution & End Turn',
    summary: 'Execute Impulses 1 through 4 in order: Spot, Move, Fire, Grenades, Morale/Rally, then advance Turn.',
    checklist: [
      'Impulse 1–4: Activate soldiers matching the current impulse number.',
      'Resolve D10 roll-under checks for Spotting, Ranged Fire, and Morale/Suppression.',
      'At end of Impulse 4, remove Fading Smoke and click Turn +1.'
    ]
  }
];

export const SOLDIER_COMBAT_STATS = {
  mayfield: { tq: 8, ws: 7, effectiveRange: 6, maxRange: 10 },
  taylor: { tq: 7, ws: 6, effectiveRange: 10, maxRange: 16 },
  brubaker: { tq: 7, ws: 7, effectiveRange: 10, maxRange: 14 },
  cragg: { tq: 6, ws: 6, effectiveRange: 10, maxRange: 16 },
  crowe: { tq: 6, ws: 6, effectiveRange: 10, maxRange: 16 },
  oconnell: { tq: 7, ws: 6, effectiveRange: 8, maxRange: 12 },
  miller: { tq: 6, ws: 5, effectiveRange: 10, maxRange: 16 },
  peters: { tq: 6, ws: 5, effectiveRange: 10, maxRange: 16 },
  donahue: { tq: 6, ws: 5, effectiveRange: 10, maxRange: 16 },
  johnson: { tq: 6, ws: 5, effectiveRange: 8, maxRange: 12 }
};

export function parseHexCoords(hexStr) {
  if (!hexStr || String(hexStr).length !== 4) return null;
  const col = parseInt(String(hexStr).slice(0, 2), 10);
  const row = parseInt(String(hexStr).slice(2, 4), 10);
  if (Number.isNaN(col) || Number.isNaN(row)) return null;
  return { col, row };
}

// Offset hex distance for odd-q / staggered vertical columns (even columns shifted up 0.5)
export function calculateHexDistance(hexA, hexB) {
  const a = parseHexCoords(hexA);
  const b = parseHexCoords(hexB);
  if (!a || !b) return null;

  // Convert staggered col/row (even cols shifted up) to cube coordinates
  const toCube = ({ col, row }) => {
    const x = col - 1;
    // Since even columns (col % 2 === 0) are shifted UP by half a hex:
    const z = (row - 1) - Math.ceil(x / 2);
    const y = -x - z;
    return { x, y, z };
  };

  const ca = toCube(a);
  const cb = toCube(b);
  return Math.max(Math.abs(ca.x - cb.x), Math.abs(ca.y - cb.y), Math.abs(ca.z - cb.z));
}
