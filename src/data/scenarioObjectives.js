export const GERMAN_AI_POSTURES = [
  {
    id: 'alert',
    label: 'ALERT',
    markerTemplateId: 'alert',
    summary: 'Holds position and watches lanes; reacts with opportunity fire when U.S. soldiers move in LOS.'
  },
  {
    id: 'aggressive',
    label: 'AGGRESSIVE',
    markerTemplateId: 'aggressive',
    summary: 'Advances toward nearest spotted U.S. unit using cover and fires when within effective range.'
  },
  {
    id: 'cautious',
    label: 'CAUTIOUS',
    markerTemplateId: 'cautious',
    summary: 'Prioritizes hard/solid cover and avoids exposed hexes unless ordered forward.'
  },
  {
    id: 'duck_back',
    label: 'DUCK BACK',
    markerTemplateId: 'duck_back',
    summary: 'Drops low behind cover after taking fire; reduces hit odds while pinning down.'
  }
];

export const SCENARIO_OBJECTIVES = {
  1: {
    code: 'MISSION 1',
    title: 'First Blood — The Farmhouse',
    turnLimit: 8,
    checklist: [
      { id: 'm1-scout', label: 'Scout & reveal unspotted contacts around Stone Farmhouse (2304) and orchard' },
      { id: 'm1-clear', label: 'Eliminate or suppress German defenders holding the farmhouse compound' },
      { id: 'm1-obj', label: 'Secure and hold the Stone Farmhouse objective at turn end' }
    ],
    aiNotes: 'German garrison defends farmhouse and orchard lane; reveal ? Unspotted markers within clear LOS and watch for Dummy decoys.'
  },
  2: {
    code: 'MISSION 2',
    title: 'Bocage Ambush — The Hedgerows',
    turnLimit: 9,
    checklist: [
      { id: 'm2-flank', label: 'Advance through hedgerow gaps without getting caught in crossfire' },
      { id: 'm2-sup', label: 'Use BAR / aimed fire to suppress bocage machine-gun & rifle teams' },
      { id: 'm2-obj', label: 'Seize the Central Bocage Redoubt and clear adjacent hedgerows' }
    ],
    aiNotes: 'Germans leverage solid hedgerow cover (-2) and lane overwatch; use smoke or flanking cover before assaulting.'
  },
  3: {
    code: 'MISSION 3',
    title: 'Crossroads Clash — The Village',
    turnLimit: 9,
    checklist: [
      { id: 'm3-street', label: 'Cross open street lanes under cover and clear cottage windows' },
      { id: 'm3-sniper', label: 'Locate and neutralize upper-story / courtyard defenders' },
      { id: 'm3-obj', label: 'Control the Village Crossroads and prevent German counter-reoccupation' }
    ],
    aiNotes: 'Buildings grant hard cover (-3); move between stone walls/cottages and keep squad cohesion tight.'
  },
  4: {
    code: 'MISSION 4',
    title: 'King of the Hill — The Hill',
    turnLimit: 10,
    checklist: [
      { id: 'm4-climb', label: 'Push uphill through trenches and rocky outcrops while managing AP' },
      { id: 'm4-crest', label: 'Suppress crest strongpoint & flank sentries before final assault' },
      { id: 'm4-obj', label: 'Capture and hold the Crest Strongpoint on the hill' }
    ],
    aiNotes: 'Defenders occupy elevated trenches and rocky cover; use rally checks when pinned on slopes.'
  },
  5: {
    code: 'MISSION 5',
    title: 'Midnight Raid — Canal Crossing',
    turnLimit: 8,
    checklist: [
      { id: 'm5-stealth', label: 'Operate with the 8-man raid element across restricted columns (1–22)' },
      { id: 'm5-bridge', label: 'Neutralize night sentries guarding the Stone Footbridge' },
      { id: 'm5-obj', label: 'Secure the Stone Footbridge / Eastern Perimeter objective' }
    ],
    aiNotes: 'Night visibility penalties apply at longer ranges; close distance quietly before opening fire.'
  },
  6: {
    code: 'MISSION 6',
    title: 'Dawn Counterattack — Farmhouse',
    turnLimit: 9,
    checklist: [
      { id: 'm6-line', label: 'Hold defensive positions against multi-axis German dawn assault' },
      { id: 'm6-feint', label: 'Identify false/feint contacts without overcommitting flanks' },
      { id: 'm6-obj', label: 'Repel the assault and retain Farmhouse control' }
    ],
    aiNotes: 'German elements press forward in waves; prioritize suppressing lead assault teams first.'
  },
  7: {
    code: 'MISSION 7',
    title: 'Sunken Lane Gauntlet — Hedgerows',
    turnLimit: 9,
    checklist: [
      { id: 'm7-lane', label: 'Clear sunken lane bends and watch for anti-tank / close-ambush teams' },
      { id: 'm7-junc', label: 'Break through defenders holding the Sunken Road Junction' },
      { id: 'm7-obj', label: 'Secure the Sunken Road Junction objective' }
    ],
    aiNotes: 'Sunken lanes channel movement; scout bends carefully before committing lead soldiers.'
  },
  8: {
    code: 'MISSION 8',
    title: 'Sniper Alley — The Village',
    turnLimit: 9,
    checklist: [
      { id: 'm8-cover', label: 'Use smoke, walls, and cottages to break sniper sightlines' },
      { id: 'm8-nests', label: 'Pin and eliminate sniper nests & manor courtyard guards' },
      { id: 'm8-obj', label: 'Secure the Manor Courtyard / Bell Tower sector' }
    ],
    aiNotes: 'Exposed movement across open village squares invites sniper fire; use cover and smoke markers.'
  },
  9: {
    code: 'MISSION 9',
    title: 'Orchard Breach — The Farmhouse',
    turnLimit: 8,
    checklist: [
      { id: 'm9-orchard', label: 'Advance through orchard rows and clear outer treeline sentries' },
      { id: 'm9-wall', label: 'Breach/overcome the Walled Apple Orchard strongpoint' },
      { id: 'm9-obj', label: 'Capture and hold the Walled Apple Orchard' }
    ],
    aiNotes: 'Orchard trees provide light cover (-1) while walled strongpoints anchor defenders.'
  },
  10: {
    code: 'MISSION 10',
    title: 'Breakout to Exit Road — Hedgerows',
    turnLimit: 10,
    checklist: [
      { id: 'm10-eng', label: 'Utilize Combat Engineer Cpl. Brennan & demo charges on bocage obstacles' },
      { id: 'm10-belts', label: 'Fight through successive bocage defense belts toward the east edge' },
      { id: 'm10-obj', label: 'Secure the Eastern Exit Road objective' }
    ],
    aiNotes: 'Multiple bocage lines slow advance; coordinate engineer breaches with suppressing fire.'
  },
  11: {
    code: 'MISSION 11',
    title: 'Bunker Assault — The Hill',
    turnLimit: 10,
    checklist: [
      { id: 'm11-trench', label: 'Suppress lower ridge and trench flank defenders' },
      { id: 'm11-bunker', label: 'Neutralize the Bunker & Trench Complex garrison' },
      { id: 'm11-obj', label: 'Capture and hold the Bunker & Trench Complex' }
    ],
    aiNotes: 'Bunkers and trenches offer heavy protection; use concentrated fire and grenades/demolitions.'
  },
  12: {
    code: 'MISSION 12',
    title: 'Liberation of Town Square — Village',
    turnLimit: 11,
    checklist: [
      { id: 'm12-rein', label: 'Deploy attached Baker reinforcements (Woodruff & Goldstein) effectively' },
      { id: 'm12-mg', label: 'Clear street barricades and suppress MG42 overwatch lanes' },
      { id: 'm12-obj', label: 'Capture and hold Town Hall / Manor Square' }
    ],
    aiNotes: 'Largest village defense with MG42 lanes and square garrison; combine suppression with flank movement.'
  }
};
