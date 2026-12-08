export const DEFAULT_MAPS = [
  {
    id: 'map1',
    name: 'Map 1: The Farmhouse',
    code: 'MAP A',
    src: '/maps/map1-farmhouse.jpg',
    description: 'Normandy stone farmhouse complex (hex 2304/2708), walled orchard, bocage fields, and sunken country lane.'
  },
  {
    id: 'map2',
    name: 'Map 2: The Hill',
    code: 'MAP B',
    src: '/maps/map2-hill.jpg',
    description: 'Elevated terraced ridge with rocky outcrops, fortified trenches, and overlapping fields of fire.'
  },
  {
    id: 'map3',
    name: 'Map 3: The Village',
    code: 'MAP C',
    src: '/maps/map3-village.jpg',
    description: 'Stone cottages, walled courtyards, stream crossing, and narrow crossroads chokepoints.'
  },
  {
    id: 'map4',
    name: 'Map 4: The Hedgerows',
    code: 'MAP D',
    src: '/maps/map4-hedgerows.jpg',
    description: 'Dense Normandy bocage labyrinth with sunken lanes, orchard pockets, and close-range ambush angles.'
  }
];

export const SCENARIOS = [
  {
    id: 1,
    title: '1. First Blood',
    date: 'June 8, 1944 — 0630 Hours',
    location: 'Northeast of Sainte-Mère-Église, Normandy',
    turns: 10,
    defaultMapId: 'map1',
    mapLayout: 'Map 1 (The Farmhouse) — Full Board',
    squadLabel: '1st Squad, Able Platoon (10 Men)',
    germanContacts: 5,
    objectiveHex: '2304',
    objectiveLabel: 'Stone Farmhouse (2304)',
    briefing:
      'Elements of the 82nd Airborne pushing inland from Drop Zone O have encountered a fortified German outpost anchored around a Normandy stone farmhouse. Able Squad must advance across open pasture and orchard cover to clear the compound before enemy reinforcements arrive.',
    usOob: [
      'Sgt. Mayfield (Squad Leader — Thompson SMG)',
      'Sgt. Taylor (Asst. Squad Leader — M1 Garand)',
      'Pvt. Brubaker (BAR Gunner — M1918A2 BAR)',
      'Pvt. Cragg (Rifleman — M1 Garand + Frag Grenades)',
      'Pvt. Crowe (Rifleman — M1 Garand)',
      "Pvt. O'Connell (Scout — M1 Carbine)",
      '4× Able Replacements / Riflemen (M1 Garand)'
    ],
    germanOob: [
      '1× Feldwebel / Squad Leader (MP40)',
      '1× MG42 Machine Gun Team (2 Crew)',
      '4× Wehrmacht Grenadiers (Kar98k)',
      '3× Unspotted / Dummy Contact Markers'
    ],
    specialRules: [
      'Bocage & Stone Walls block Line of Sight except for adjacent units.',
      'Unspotted German contacts are revealed when a U.S. soldier enters LOS within 8 hexes.',
      'First Turn Surprise: U.S. units gain +1 Initiative during Turn 1 Impulse 1.'
    ],
    victoryConditions:
      'U.S. Immediate Victory if all German soldiers inside or adjacent to the Stone Farmhouse (hex 2304) are eliminated or routed and at least 2 U.S. soldiers occupy the building at the end of Turn 10.'
  },
  {
    id: 2,
    title: '2. Hedgerow Hell',
    date: 'June 10, 1944 — 1415 Hours',
    location: 'La Fière Causeway Approaches',
    turns: 12,
    defaultMapId: 'map4',
    mapLayout: 'Map 4 (The Hedgerows) — Full Board',
    squadLabel: '1st Squad, Able Platoon (10 Men)',
    germanContacts: 6,
    objectiveHex: '1709',
    objectiveLabel: 'Central Bocage Redoubt (1709)',
    briefing:
      'Every hedgerow hides an MG42 nest. Able Squad is tasked with breaching a double-banked bocage lane to flank a German defensive pocket blocking the battalion axis of advance.',
    usOob: [
      'Able Squad (10 Men) + 2× Satchel / Demo Charges',
      '60mm Mortar Off-Board Support (3 Fire Missions)'
    ],
    germanOob: [
      '1× Leutnant Brandt (MP40)',
      '2× MG42 Teams in Foxholes',
      '5× Wehrmacht Riflemen (Kar98k + Stielhandgranate)'
    ],
    specialRules: [
      'Demo charges may breach a bocage hexside on a 1D10 roll of 1–6.',
      'Sunken road hexes provide +2 cover against direct fire.'
    ],
    victoryConditions:
      'Exit at least 6 functional U.S. soldiers off the east board edge or clear all German units from the central hedgerow pocket by Turn 12.'
  },
  {
    id: 3,
    title: '3. Crossroads Ambush',
    date: 'June 11, 1944 — 0900 Hours',
    location: 'Les Forges Crossroads',
    turns: 10,
    defaultMapId: 'map3',
    mapLayout: 'Map 3 (The Village) — Full Board',
    squadLabel: '1st Squad, Able Platoon (10 Men)',
    germanContacts: 6,
    objectiveHex: '2509',
    objectiveLabel: 'Village Crossroads (2509)',
    briefing:
      'Moving into a quiet Normandy hamlet, Able Squad walks into a coordinated crossfire from stone cottages overlooking the main road intersection.',
    usOob: ['Able Squad (10 Men)', '2× Smoke Grenades per NCO'],
    germanOob: ['6× Veteran Grenadiers', '1× Sniper Team (Upper Story)'],
    specialRules: [
      'Upper-floor stone buildings grant +1 LOS range over single-story walls.',
      'Smoke counters block LOS for 2 full turns before becoming Fading Smoke.'
    ],
    victoryConditions:
      'Control the Village Crossroads (hex 2509) with no unpinned German units within 4 hexes at game end.'
  },
  {
    id: 4,
    title: '4. Hill 30 Stand',
    date: 'June 12, 1944 — 0545 Hours',
    location: 'Hill 30, West of Chef-du-Pont',
    turns: 12,
    defaultMapId: 'map2',
    mapLayout: 'Map 2 (The Hill) — Full Board',
    squadLabel: '1st Squad, Able Platoon (10 Men)',
    germanContacts: 7,
    objectiveHex: '2706',
    objectiveLabel: 'Crest Strongpoint (2706)',
    briefing:
      'Before dawn, Able Squad must assault the rocky crest of Hill 30 to knock out a German artillery observation post directing fire onto the Merderet bridgehead.',
    usOob: ['Able Squad (10 Men)', '1× Browning M1919A4 LMG Attachment'],
    germanOob: ['1× Artillery Observer + Radio', '6× Fallschirmjäger Defenders'],
    specialRules: [
      'Dawn Twilight: Maximum LOS is 10 hexes on Turns 1–3.',
      'Uphill movement costs +1 AP per elevation level.'
    ],
    victoryConditions:
      'Eliminate the German Artillery Observer and occupy Crest Strongpoint (2706) by Turn 12.'
  },
  {
    id: 5,
    title: '5. Night Patrol on the Douve',
    date: 'June 13, 1944 — 2330 Hours',
    location: 'Douve River Canal Bank',
    turns: 10,
    defaultMapId: 'map3',
    mapLayout: 'Map 3 (The Village) — West Sector',
    squadLabel: 'Able Recon Detachment (8 Men)',
    germanContacts: 5,
    objectiveHex: '1405',
    objectiveLabel: 'Stone Footbridge (1405)',
    briefing:
      'A nocturnal reconnaissance-in-force to locate enemy sentry posts along the canal and capture prisoners before the morning river crossing.',
    usOob: ['8× Able Squad Raiders (Extra Frag & Gammon Grenades)'],
    germanOob: ['5× Sentry Teams + Illumination Flares'],
    specialRules: [
      'Night Rules: Base LOS is 4 hexes unless illuminated by a Flare counter.',
      'Stealth movement prevents German Alert status until a shot is fired.'
    ],
    victoryConditions:
      'Identify all 5 sentry markers and return at least 5 U.S. soldiers to the west edge.'
  },
  {
    id: 6,
    title: '6. Counterattack at Dawn',
    date: 'June 14, 1944 — 0600 Hours',
    location: 'Farmhouse Perimeter',
    turns: 11,
    defaultMapId: 'map1',
    mapLayout: 'Map 1 (The Farmhouse) — Defensive Perimeter',
    squadLabel: 'Able Squad Dug-In (10 Men)',
    germanContacts: 8,
    objectiveHex: '2304',
    objectiveLabel: 'Farmhouse Command Post (2304)',
    briefing:
      'German panzergrenadiers launch a determined dawn counterattack to retake the stone farmhouse captured the previous afternoon.',
    usOob: ['Able Squad (10 Men)', '4× Pre-dug Foxholes', '1× Bazooka Team'],
    germanOob: ['8× Panzergrenadiers', '1× 81mm Mortar Support'],
    specialRules: [
      'U.S. soldiers begin in Foxholes or inside stone buildings.',
      'German AI cards prioritize Aggressive and Run & Gun impulses.'
    ],
    victoryConditions:
      'Prevent German forces from occupying hex 2304 at the end of Turn 11.'
  },
  {
    id: 7,
    title: '7. The Sunken Lane',
    date: 'June 15, 1944 — 1120 Hours',
    location: 'South of Baupte',
    turns: 10,
    defaultMapId: 'map4',
    mapLayout: 'Map 4 (The Hedgerows) — Full Board',
    squadLabel: 'Able Squad (10 Men)',
    germanContacts: 6,
    objectiveHex: '2609',
    objectiveLabel: 'Sunken Road Junction (2609)',
    briefing:
      'Advance along a deeply eroded Norman farm track where high earthen banks offer both shelter and deadly blind spots.',
    usOob: ['Able Squad (10 Men)'],
    germanOob: ['6× Wehrmacht Ambushers + 2× Panzerschreck'],
    specialRules: [
      'Units inside the sunken road cannot trace LOS out except at road bends or gaps.'
    ],
    victoryConditions:
      'Clear all German contacts within 3 hexes of the Sunken Road Junction (2609).'
  },
  {
    id: 8,
    title: '8. Sniper Alley',
    date: 'June 16, 1944 — 1500 Hours',
    location: 'Saint-Côme-du-Mont Outskirts',
    turns: 10,
    defaultMapId: 'map3',
    mapLayout: 'Map 3 (The Village) — Full Board',
    squadLabel: 'Able Squad (10 Men)',
    germanContacts: 5,
    objectiveHex: '2806',
    objectiveLabel: 'Church Bell Tower / Manor (2806)',
    briefing:
      'Two German sharpshooter teams have pinned down a supply column from the walled manor grounds.',
    usOob: ['Able Squad (10 Men)', '1× U.S. Counter-Sniper'],
    germanOob: ['2× Veteran Snipers', '3× Security Grenadiers'],
    specialRules: [
      'Snipers remain Hidden after firing unless spotted on a 1D10 roll <= 4.'
    ],
    victoryConditions:
      'Eliminate both German Sniper counters before Turn 10 expires.'
  },
  {
    id: 9,
    title: '9. Orchard Clearing',
    date: 'June 17, 1944 — 0815 Hours',
    location: 'Apple Orchards East of Carentan',
    turns: 11,
    defaultMapId: 'map1',
    mapLayout: 'Map 1 (The Farmhouse) — East Orchard',
    squadLabel: 'Able Squad (10 Men)',
    germanContacts: 6,
    objectiveHex: '2904',
    objectiveLabel: 'Walled Apple Orchard (2904)',
    briefing:
      'Low-hanging apple trees limit visibility while stone perimeter walls shield an entrenched German platoon rear guard.',
    usOob: ['Able Squad (10 Men)', '60mm Mortar Support'],
    germanOob: ['6× Wehrmacht Defenders'],
    specialRules: [
      'Orchard hexes degrade LOS by +1 per hex traversed.'
    ],
    victoryConditions:
      'Occupy the Walled Apple Orchard (2904) with zero active German units inside.'
  },
  {
    id: 10,
    title: '10. Breakout from the Bocage',
    date: 'June 18, 1944 — 1340 Hours',
    location: 'Sector Cobra Staging Line',
    turns: 12,
    defaultMapId: 'map4',
    mapLayout: 'Map 4 (The Hedgerows) — Full Board',
    squadLabel: 'Able Squad + Engineer Attachment (11 Men)',
    germanContacts: 7,
    objectiveHex: '3310',
    objectiveLabel: 'Eastern Exit Road (3310)',
    briefing:
      'Armed with improvised hedgerow cutters and satchel charges, Able Squad punches through three successive bocage belts.',
    usOob: ['Able Squad (10 Men)', '1× Combat Engineer'],
    germanOob: ['7× Mixed Osttruppen & Wehrmacht NCOs'],
    specialRules: [
      'Engineer breaches bocage automatically for 3 AP.'
    ],
    victoryConditions:
      'Exit at least 7 U.S. soldiers via hex 3310 by Turn 12.'
  },
  {
    id: 11,
    title: '11. Ridge Line Assault',
    date: 'June 19, 1944 — 1000 Hours',
    location: 'Height 42 Overlook',
    turns: 12,
    defaultMapId: 'map2',
    mapLayout: 'Map 2 (The Hill) — Full Board',
    squadLabel: 'Able Squad (10 Men)',
    germanContacts: 8,
    objectiveHex: '2607',
    objectiveLabel: 'Bunker & Trench Complex (2607)',
    briefing:
      'A frontal and flanking climb up Height 42 against interlocking MG42 bunkers and rocky sangars.',
    usOob: ['Able Squad (10 Men)', '105mm Howitzer Prelim Bombardment'],
    germanOob: ['8× Entrenched Defenders + 1× HMG'],
    specialRules: [
      'Place 3 Crater counters on the hill prior to Turn 1.'
    ],
    victoryConditions:
      'Clear the Bunker & Trench Complex (2607) by Turn 12.'
  },
  {
    id: 12,
    title: '12. Assault on Carentan',
    date: 'June 20, 1944 — 1630 Hours',
    location: 'Carentan Southern Approaches',
    turns: 14,
    defaultMapId: 'map3',
    mapLayout: 'Map 3 (The Village) — Full Board',
    squadLabel: 'Able Squad Reinforced (12 Men)',
    germanContacts: 9,
    objectiveHex: '2407',
    objectiveLabel: 'Town Hall / Manor Square (2407)',
    briefing:
      'The climactic house-to-house battle for Carentan against stubborn 6th Fallschirmjäger Regiment paratroopers.',
    usOob: ['Able Squad (10 Men)', '2× Baker Squad Reinforcements'],
    germanOob: ['9× Elite Fallschirmjäger + 2× MG42'],
    specialRules: [
      'All German units pass morale checks on +1.',
      'Close-combat melee grants +1 to SMG/BAR armed soldiers.'
    ],
    victoryConditions:
      'Control Town Hall Square (2407) and reduce German strength to 2 or fewer active soldiers by Turn 14.'
  }
];
