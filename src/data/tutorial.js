export const TUTORIAL_SETUP = {
  mapId: 'map4',
  playableCols: [18, 35],
  squad: [
    {
      id: 'taylor',
      shortName: 'SGT TAYLOR',
      fullName: 'Sgt. Frank Taylor',
      rank: 'SGT',
      role: 'Patrol Leader (Able)',
      weapon: 'M1 Garand Rifle',
      range: '1–12 Hexes',
      ap: 5,
      maxAp: 5,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2516',
      counterKeys: ['able_sgt_taylor_h.png', 'able_sgt_taylor_s.png'],
      cardFrontKey: 'Able-Taylor F.png',
      cardBackKey: 'Able-Taylor B.png',
      notes: 'TQ 7 | WS 6 | Leadership +1'
    },
    {
      id: 'brubaker',
      shortName: 'PVT BRUBAKER',
      fullName: 'Pvt. Roy Brubaker',
      rank: 'PVT',
      role: 'BAR Gunner (Able)',
      weapon: 'M1918A2 BAR',
      range: '1–10 Hexes',
      ap: 4,
      maxAp: 4,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2616',
      counterKeys: ['able_pvt_brubaker_h.png', 'able_pvt_brubaker_s.png'],
      cardFrontKey: 'Able- Brubaker F.png',
      cardBackKey: 'Able- Brubaker B.png',
      notes: 'TQ 6 | WS 6 | Full-Auto Suppression'
    },
    {
      id: 'cragg',
      shortName: 'PVT CRAGG',
      fullName: 'Pvt. Walter Cragg',
      rank: 'PVT',
      role: 'Rifleman (Able)',
      weapon: 'M1 Garand Rifle',
      range: '1–12 Hexes',
      ap: 4,
      maxAp: 4,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2416',
      counterKeys: ['able_pvt_cragg_h.png', 'able_pvt_cragg_s.png'],
      cardFrontKey: 'Able-Cragg F.png',
      cardBackKey: 'Able-Cragg B.png',
      notes: 'TQ 6 | WS 5 | 2× Frag Grenades'
    },
    {
      id: 'crowe',
      shortName: 'PVT CROWE',
      fullName: 'Pvt. Samuel Crowe',
      rank: 'PVT',
      role: 'Rifleman (Able)',
      weapon: 'M1 Garand Rifle',
      range: '1–12 Hexes',
      ap: 4,
      maxAp: 4,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2716',
      counterKeys: ['able_pvt_crowe_h.png', 'able_pvt_crowe_s.png'],
      cardFrontKey: 'Able- Crowe F.png',
      cardBackKey: 'Able- Crowe B.png',
      notes: 'TQ 5 | WS 5 | Right flank scout'
    },
    {
      id: 'miller',
      shortName: 'PVT MILLER',
      fullName: 'Pvt. Arthur Miller',
      rank: 'PVT',
      role: 'Rifleman (Baker)',
      weapon: 'M1 Garand Rifle',
      range: '1–12 Hexes',
      ap: 4,
      maxAp: 4,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2517',
      counterKeys: ['baker_pvt_miller_h.png', 'baker_pvt_miller_s.png'],
      cardFrontKey: 'Baker - Miller F.png',
      cardBackKey: 'Baker - Miller B.png',
      notes: 'TQ 6 | WS 5 | Baker Team'
    },
    {
      id: 'johnson',
      shortName: 'PVT JOHNSON',
      fullName: 'Pvt. Harold Johnson',
      rank: 'PVT',
      role: 'Rifleman (Baker)',
      weapon: 'M1 Carbine',
      range: '1–8 Hexes',
      ap: 4,
      maxAp: 4,
      status: 'Ready',
      ammo: 'FULL',
      hex: '2617',
      counterKeys: ['baker_pvt_johnson_h.png', 'baker_pvt_johnson_s.png'],
      cardFrontKey: 'Baker - Johnson F.png',
      cardBackKey: 'Baker - Johnson B.png',
      notes: 'TQ 6 | WS 5 | Medic Aid'
    }
  ],
  enemyContacts: [
    '2205', '2305', '2405', '2406',
    '2704', '2803', '2904', '3004',
    '2908', '3008', '3009', '3108'
  ].map((hex, i) => ({
    instanceId: `tut-enemy-${i + 1}`,
    templateId: 'unspotted',
    label: '? UNSPOTTED',
    faction: 'german',
    hex,
    detail: 'Face-down Enemy Character / Dummy from cup (Introductory Scenario 1).'
  }))
};

export const TUTORIAL_STEPS = [
  {
    id: 1,
    badge: 'STEP 1 OF 8 // SECTOR ORIENTATION',
    title: 'Introductory Scenario 1: A Meeting of Patrols',
    ruleRef: 'Scenario Book v1.36 — Page 9',
    bullets: [
      'Your 6-man U.S. patrol enters Map 4 (The Hedgerows) along the southern friendly edge (Cols 18–35).',
      'The darkened left half (Cols 01–17) is out of play for this introductory mission.',
      'Twelve face-down German contact markers sit across the northern hedgerows—some are real Wehrmacht soldiers, and others are Dummy decoys.'
    ],
    actionPrompt: 'Inspect the highlighted U.S. patrol hexes (2416–2717) and northern enemy contacts, then click Next Step.',
    highlightHexes: ['2416', '2516', '2616', '2716', '2406', '2908'],
    demoLabel: 'Confirm Sector Setup'
  },
  {
    id: 2,
    badge: 'STEP 2 OF 8 // SOLDIER COUNTERS & CARDS',
    title: 'Inspecting Your Soldiers (Tactical Loupe)',
    ruleRef: 'Rule 2.0 — Characters & Teams',
    bullets: [
      'Every soldier has two core ratings: Troop Quality (TQ) for morale/tasks, and Weapon Skill (WS) for shooting.',
      'Hovering over any counter opens the 2.5× Tactical Loupe in the bottom-left corner.',
      'Press [F] while hovering over a U.S. soldier to flip their Character Card between Front and Back.'
    ],
    actionPrompt: 'Hover your cursor over SGT TAYLOR (hex 2516) or PVT BRUBAKER (hex 2616) to inspect their stats.',
    highlightHexes: ['2516', '2616'],
    demoLabel: 'Focus Sgt. Taylor'
  },
  {
    id: 3,
    badge: 'STEP 3 OF 8 // TURN PHASE 1',
    title: 'Friendly Card Phase & Team Initiative',
    ruleRef: 'Rule 5.0 — Friendly Card Phase',
    bullets: [
      'Combat! is NOT "I-go-you-go." Every turn starts by playing 1 Friendly Card to the Initiative Track.',
      'The card assigns an Initiative number to Able, Baker, and Charlie Teams.',
      'Lowest Initiative acts FIRST during each impulse (e.g., Initiative 1 acts before Initiative 3).'
    ],
    actionPrompt: 'Click "Simulate Card Play" to set Turn 1 Initiative (Able = 2, Baker = 4) and advance to Orders.',
    highlightHexes: ['2516', '2517'],
    demoLabel: 'Simulate Card Play'
  },
  {
    id: 4,
    badge: 'STEP 4 OF 8 // TURN PHASE 2',
    title: 'Assigning Orders & Moving Through Hedgerows',
    ruleRef: 'Rule 7.0 — Friendly Order Phase',
    bullets: [
      'Next, assign an Order counter (Move, Advance, Fire, Observe, or Hide) to each Friendly soldier.',
      'Moving across open ground costs 1 AP per hex, while crossing thick bocage hedgerows costs extra AP and blocks Line of Sight.',
      'Let’s advance Sgt. Taylor forward into the hedgerow corner at hex 2513.'
    ],
    actionPrompt: 'Click SGT TAYLOR (2516) and click highlighted hex 2513 (or drag him there) to advance.',
    highlightHexes: ['2516', '2513'],
    demoLabel: 'Move Taylor to 2513'
  },
  {
    id: 5,
    badge: 'STEP 5 OF 8 // TURN PHASE 3',
    title: 'Enemy AI Cards & Unspotted Contacts',
    ruleRef: 'Rule 9.0 — Enemy Card & Order Phase',
    bullets: [
      'Face-down Enemy Contacts do NOT draw AI cards until a U.S. soldier spots them or moves close.',
      'Once Alerted, you draw 1 Enemy AI Card per Alerted German character to set their Team Initiative and Order (Alert, Cautious, Aggressive, or Duck Back).',
      'Dummy markers are removed immediately when spotted!'
    ],
    actionPrompt: 'Move PVT BRUBAKER (2616) up to hex 2613 to support Sgt. Taylor’s flank.',
    highlightHexes: ['2616', '2613'],
    demoLabel: 'Move Brubaker to 2613'
  },
  {
    id: 6,
    badge: 'STEP 6 OF 8 // TURN PHASE 4',
    title: 'The 4-Impulse Action Loop',
    ruleRef: 'Rule 4.0 — Sequence of Play',
    bullets: [
      'Every turn resolves across 4 Impulses (Impulse 1 → 2 → 3 → 4).',
      'In Impulse 1, Teams activate in Initiative order (lowest number first) to execute 1 step of their Order.',
      'Then everyone repeats for Impulse 2, 3, and 4—so suppression and cover happen dynamically mid-turn!'
    ],
    actionPrompt: 'Advance PVT CRAGG (2416) to hex 2413 to form a 3-man firing line along Row 13.',
    highlightHexes: ['2416', '2413'],
    demoLabel: 'Move Cragg to 2413'
  },
  {
    id: 7,
    badge: 'STEP 7 OF 8 // SPOTTING & D10 FIRE COMBAT',
    title: 'D10 Roll-Under Checks & The Rule of 0',
    ruleRef: 'Rule 3.0 & Rule 14.0 — Fire Combat',
    bullets: [
      'Combat! uses a 1D10 roll-under engine (0 counts as 0, NOT 10!).',
      'To hit with Fire: roll 1D10 equal to or LESS than the soldier’s modified Weapon Skill (WS).',
      'Rule of 0: Even if heavy cover drops your target number below 0, rolling a natural 0 still hits if confirmed by a Troop Quality Check!'
    ],
    actionPrompt: 'Click "Test 1D10 Fire Roll" (or roll 1D10 in the Dice Chronicle) against the contact at hex 2406.',
    highlightHexes: ['2513', '2406'],
    demoLabel: 'Test 1D10 Fire Roll'
  },
  {
    id: 8,
    badge: 'STEP 8 OF 8 // READY FOR COMMAND',
    title: 'Bootcamp Complete — You Are Ready!',
    ruleRef: 'End of Turn Cleanup',
    bullets: [
      'At the end of Impulse 4, remove all Order counters, return played cards, and start the next Turn.',
      'You can now keep playing this patrol scenario freely, or open the Front Page Dossier to launch any of the 12 scenarios.',
      'Tip: Load your Combat Vol. 1 Counters.zip via the top 📦 Counters button for full artwork.'
    ],
    actionPrompt: 'Choose "Continue Playing Patrol" to keep this board active, or "Open Scenario Dossier" to pick a mission.',
    highlightHexes: [],
    demoLabel: 'Finish Tutorial'
  }
];
