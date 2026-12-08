export const TACTICAL_MARKERS = [
  {
    id: 'unspotted',
    label: '? UNSPOTTED',
    category: 'Enemy',
    faction: 'german',
    imageKeys: ['Blue - Unspotted.png'],
    detail: 'Unidentified German contact. Reveal when a U.S. soldier traces clear LOS within 8 hexes.'
  },
  {
    id: 'dummy',
    label: 'DUMMY',
    category: 'Enemy',
    faction: 'german',
    imageKeys: ['Blue - Dummy.png'],
    detail: 'False contact / decoys. Remove from play immediately upon spotting.'
  },
  {
    id: 'german_brandt',
    label: 'LT BRANDT',
    category: 'Enemy',
    faction: 'german',
    imageKeys: ['blue_lt_brandt.png', 'Blue -Brandt.png'],
    detail: 'German Platoon Commander (MP40). Provides morale & order bonuses to nearby squads.'
  },
  {
    id: 'german_soldat',
    label: 'GRENADIER',
    category: 'Enemy',
    faction: 'german',
    imageKeys: ['blue_soldat_scholz.png', 'blue_soldat_horn.png', 'blue_soldat_hahn.png'],
    detail: 'Wehrmacht Rifleman armed with Kar98k bolt-action rifle.'
  },
  {
    id: 'alert',
    label: 'ALERT',
    category: 'Orders',
    faction: 'marker',
    imageKeys: ['Alert.png', 'german_alert.png'],
    detail: 'Unit is actively scanning for targets and reacts on enemy movement.'
  },
  {
    id: 'cautious',
    label: 'CAUTIOUS',
    category: 'Orders',
    faction: 'marker',
    imageKeys: ['cautious.png'],
    detail: 'Unit prioritizes cover and defensive posture.'
  },
  {
    id: 'aggressive',
    label: 'AGGRESSIVE',
    category: 'Orders',
    faction: 'marker',
    imageKeys: ['aggressive.png', 'Agress.png'],
    detail: 'Unit advances toward nearest U.S. position and engages.'
  },
  {
    id: 'duck_back',
    label: 'DUCK BACK',
    category: 'Orders',
    faction: 'marker',
    imageKeys: ['G Order- Duck Back.png', 'german_duck_back.png'],
    detail: 'Unit drops prone behind cover to avoid incoming fire.'
  },
  {
    id: 'smoke',
    label: 'SMOKE',
    category: 'Terrain',
    faction: 'marker',
    imageKeys: ['Fading Smoke.png', 'fading_smoke.png'],
    detail: 'Dense smoke screen blocking Line of Sight through the hex.'
  },
  {
    id: 'foxhole',
    label: 'FOXHOLE',
    category: 'Terrain',
    faction: 'marker',
    imageKeys: ['foxhole.png'],
    detail: 'Prepared defensive entrenchment granting +2 cover modifier.'
  },
  {
    id: 'crater',
    label: 'CRATER',
    category: 'Terrain',
    faction: 'marker',
    imageKeys: ['crater.png'],
    detail: 'Artillery/mortar shell crater providing +1 hasty cover.'
  },
  {
    id: 'charge_placed',
    label: 'DEMO CHARGE',
    category: 'Terrain',
    faction: 'marker',
    imageKeys: ['Charge Placed.png', 'charge_placed.png'],
    detail: 'Explosive satchel charge armed and ready to detonate.'
  },
  {
    id: 'bad_wound',
    label: 'BAD WOUND',
    category: 'Casualties',
    faction: 'marker',
    imageKeys: ['Bad Wound.png', 'bad_wound.png'],
    detail: 'Severe injury requiring immediate medic attention to prevent KIA.'
  },
  {
    id: 'friendly_kia',
    label: 'U.S. KIA',
    category: 'Casualties',
    faction: 'marker',
    imageKeys: ['Friendly KIA.png', 'friendly_kia.png'],
    detail: 'U.S. soldier killed in action.'
  },
  {
    id: 'enemy_kia',
    label: 'GERMAN KIA',
    category: 'Casualties',
    faction: 'marker',
    imageKeys: ['Enemy KIA.png', 'enemy_kia.png'],
    detail: 'German soldier eliminated.'
  }
];
