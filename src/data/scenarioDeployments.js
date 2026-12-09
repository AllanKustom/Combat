import { INITIAL_US_SQUAD } from './squads';

const cloneSquadAtHexes = (hexMap, extraSoldiers = []) => {
  const base = INITIAL_US_SQUAD.map((soldier) => {
    const nextHex = Object.prototype.hasOwnProperty.call(hexMap, soldier.id)
      ? hexMap[soldier.id]
      : soldier.hex;
    return {
      ...soldier,
      hex: nextHex,
      ap: soldier.maxAp,
      status: nextHex ? 'Ready' : 'Reserve',
      ammo: 'FULL'
    };
  });

  const reinforcements = extraSoldiers.map((ext) => ({
    ap: 4,
    maxAp: 4,
    status: 'Ready',
    ammo: 'FULL',
    ...ext
  }));

  return [...base, ...reinforcements];
};

const makeContacts = (prefix, specs) =>
  specs.map(([hex, label, imageKey, detail], idx) => ({
    instanceId: `${prefix}-${idx + 1}`,
    templateId: imageKey.toLowerCase().includes('dummy')
      ? 'dummy'
      : imageKey.toLowerCase().includes('unspotted')
      ? 'unspotted'
      : 'german_soldat',
    label,
    faction: 'german',
    hex,
    imageKeys: [imageKey],
    detail
  }));

export const SCENARIO_DEPLOYMENTS = {
  1: {
    mapId: 'map1',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0608',
      taylor: '0610',
      brubaker: '0709',
      cragg: '0711',
      crowe: '0507',
      oconnell: '0809',
      miller: '0509',
      peters: '0611',
      donahue: '0511',
      johnson: '0607'
    }),
    enemyContacts: makeContacts('s1', [
      ['2105', '? UNSPOTTED', 'Blue - Unspotted.png', 'Unidentified contact near orchard edge.'],
      ['2304', '? UNSPOTTED', 'Blue - Unspotted.png', 'Stone Farmhouse garrison contact.'],
      ['2505', '? UNSPOTTED', 'Blue - Unspotted.png', 'East courtyard sentry contact.'],
      ['2608', '? UNSPOTTED', 'Blue - Unspotted.png', 'Sunken lane contact overlooking approach.'],
      ['2806', 'DUMMY', 'Blue - Dummy.png', 'Decoy / false contact marker.']
    ])
  },
  2: {
    mapId: 'map4',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0508',
      taylor: '0510',
      brubaker: '0609',
      cragg: '0611',
      crowe: '0408',
      oconnell: '0709',
      miller: '0410',
      peters: '0610',
      donahue: '0412',
      johnson: '0507'
    }),
    enemyContacts: makeContacts('s2', [
      ['1608', '? UNSPOTTED', 'Blue - Unspotted.png', 'Western bocage bank contact.'],
      ['1709', '? UNSPOTTED', 'Blue - Unspotted.png', 'Central Bocage Redoubt contact.'],
      ['1907', '? UNSPOTTED', 'Blue - Unspotted.png', 'Hedgerow machine-gun nest contact.'],
      ['2110', '? UNSPOTTED', 'Blue - Unspotted.png', 'Southern lane overwatch contact.'],
      ['2206', 'DUMMY', 'Blue - Dummy.png', 'Decoy contact along bocage bend.'],
      ['2409', '? UNSPOTTED', 'Blue - Unspotted.png', 'Eastern flank defender contact.']
    ])
  },
  3: {
    mapId: 'map3',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0709',
      taylor: '0711',
      brubaker: '0810',
      cragg: '0812',
      crowe: '0608',
      oconnell: '0909',
      miller: '0610',
      peters: '0811',
      donahue: '0612',
      johnson: '0708'
    }),
    enemyContacts: makeContacts('s3', [
      ['2208', '? UNSPOTTED', 'Blue - Unspotted.png', 'West cottage window contact.'],
      ['2509', '? UNSPOTTED', 'Blue - Unspotted.png', 'Village Crossroads overwatch contact.'],
      ['2707', '? UNSPOTTED', 'Blue - Unspotted.png', 'Upper-story sniper/spotter contact.'],
      ['2810', '? UNSPOTTED', 'Blue - Unspotted.png', 'East courtyard defender contact.'],
      ['2412', 'DUMMY', 'Blue - Dummy.png', 'Decoy contact along southern wall.'],
      ['2908', '? UNSPOTTED', 'Blue - Unspotted.png', 'Far edge sentry contact.']
    ])
  },
  4: {
    mapId: 'map2',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0611',
      taylor: '0613',
      brubaker: '0712',
      cragg: '0714',
      crowe: '0510',
      oconnell: '0812',
      miller: '0512',
      peters: '0713',
      donahue: '0514',
      johnson: '0610'
    }),
    enemyContacts: makeContacts('s4', [
      ['2207', '? UNSPOTTED', 'Blue - Unspotted.png', 'Lower ridge trench contact.'],
      ['2506', '? UNSPOTTED', 'Blue - Unspotted.png', 'Rocky outcrop sentry contact.'],
      ['2706', '? UNSPOTTED', 'Blue - Unspotted.png', 'Crest Strongpoint observer contact.'],
      ['2808', '? UNSPOTTED', 'Blue - Unspotted.png', 'East slope Fallschirmjäger contact.'],
      ['2409', 'DUMMY', 'Blue - Dummy.png', 'False contact on lower terrace.'],
      ['2905', '? UNSPOTTED', 'Blue - Unspotted.png', 'Northern crest flank contact.'],
      ['3007', '? UNSPOTTED', 'Blue - Unspotted.png', 'Rear ridge security contact.']
    ])
  },
  5: {
    mapId: 'map3',
    playableCols: [1, 22],
    squad: cloneSquadAtHexes({
      mayfield: '0406',
      taylor: '0408',
      brubaker: '0507',
      cragg: '0509',
      crowe: '0305',
      oconnell: '0607',
      miller: '0307',
      peters: '0508',
      donahue: null,
      johnson: null
    }),
    enemyContacts: makeContacts('s5', [
      ['1104', '? UNSPOTTED', 'Red - Unspotted.png', 'Night sentry near canal bank.'],
      ['1405', '? UNSPOTTED', 'Red - Unspotted.png', 'Stone Footbridge guard contact.'],
      ['1607', '? UNSPOTTED', 'Red - Unspotted.png', 'Courtyard patrol contact.'],
      ['1805', 'DUMMY', 'Red - Unspotted.png', 'Unconfirmed night shadow.'],
      ['1908', '? UNSPOTTED', 'Red - Unspotted.png', 'Eastern perimeter listening post.']
    ])
  },
  6: {
    mapId: 'map1',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '2304',
      taylor: '2305',
      brubaker: '2204',
      cragg: '2404',
      crowe: '2105',
      oconnell: '2505',
      miller: '2206',
      peters: '2406',
      donahue: '2107',
      johnson: '2306'
    }),
    enemyContacts: makeContacts('s6', [
      ['1204', '? UNSPOTTED', 'Red - Unspotted.png', 'Dawn assault lead element.'],
      ['1306', '? UNSPOTTED', 'Red - Unspotted.png', 'Panzergrenadier advance team.'],
      ['1503', '? UNSPOTTED', 'Red - Unspotted.png', 'North pasture assault contact.'],
      ['1508', '? UNSPOTTED', 'Red - Unspotted.png', 'South field assault contact.'],
      ['1705', '? UNSPOTTED', 'Red - Unspotted.png', 'Midfield support squad.'],
      ['1707', '? UNSPOTTED', 'Red - Unspotted.png', 'Heavy weapons / mortar spotter.'],
      ['1804', 'DUMMY', 'Red - Unspotted.png', 'Dawn assault feint marker.'],
      ['1906', '? UNSPOTTED', 'Red - Unspotted.png', 'Second-wave assault contact.']
    ])
  },
  7: {
    mapId: 'map4',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0810',
      taylor: '0812',
      brubaker: '0911',
      cragg: '0913',
      crowe: '0709',
      oconnell: '1011',
      miller: '0711',
      peters: '0912',
      donahue: '0713',
      johnson: '0809'
    }),
    enemyContacts: makeContacts('s7', [
      ['1810', '? UNSPOTTED', 'Blue - Unspotted.png', 'Sunken lane west ambush contact.'],
      ['2209', '? UNSPOTTED', 'Blue - Unspotted.png', 'Hedgerow bend defender.'],
      ['2609', '? UNSPOTTED', 'Blue - Unspotted.png', 'Sunken Road Junction garrison.'],
      ['2711', '? UNSPOTTED', 'Blue - Unspotted.png', 'Anti-tank / Panzerschreck team.'],
      ['2908', 'DUMMY', 'Blue - Dummy.png', 'Decoy marker near orchard.'],
      ['3010', '? UNSPOTTED', 'Blue - Unspotted.png', 'Eastern lane guard contact.']
    ])
  },
  8: {
    mapId: 'map3',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0607',
      taylor: '0609',
      brubaker: '0708',
      cragg: '0710',
      crowe: '0506',
      oconnell: '0808',
      miller: '0508',
      peters: '0709',
      donahue: '0510',
      johnson: '0606'
    }),
    enemyContacts: makeContacts('s8', [
      ['2106', '? UNSPOTTED', 'White - Unspotted.png', 'Walled garden security contact.'],
      ['2405', '? UNSPOTTED', 'White - Unspotted.png', 'Sniper nest #1 overwatch.'],
      ['2608', '? UNSPOTTED', 'White - Unspotted.png', 'Manor courtyard guard.'],
      ['2806', '? UNSPOTTED', 'White - Unspotted.png', 'Sniper nest #2 / Bell Tower contact.'],
      ['2509', 'DUMMY', 'White - Unspotted.png', 'False sniper glint / decoy.']
    ])
  },
  9: {
    mapId: 'map1',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '1405',
      taylor: '1407',
      brubaker: '1506',
      cragg: '1508',
      crowe: '1304',
      oconnell: '1606',
      miller: '1306',
      peters: '1507',
      donahue: '1308',
      johnson: '1404'
    }),
    enemyContacts: makeContacts('s9', [
      ['2503', '? UNSPOTTED', 'yellow_Unspotted.png', 'Orchard western treeline contact.'],
      ['2704', '? UNSPOTTED', 'yellow_Unspotted.png', 'Central apple orchard defender.'],
      ['2904', '? UNSPOTTED', 'yellow_Unspotted.png', 'Walled Apple Orchard strongpoint.'],
      ['3006', '? UNSPOTTED', 'yellow_Unspotted.png', 'Southern orchard wall sentry.'],
      ['2606', 'DUMMY', 'yellow_Unspotted.png', 'Orchard decoy contact.'],
      ['3105', '? UNSPOTTED', 'yellow_Unspotted.png', 'Eastern rear-guard contact.']
    ])
  },
  10: {
    mapId: 'map4',
    playableCols: null,
    squad: cloneSquadAtHexes(
      {
        mayfield: '0509',
        taylor: '0511',
        brubaker: '0610',
        cragg: '0612',
        crowe: '0408',
        oconnell: '0710',
        miller: '0410',
        peters: '0611',
        donahue: '0412',
        johnson: '0508'
      },
      [
        {
          id: 'eng_brennan',
          shortName: 'CPL BRENNAN',
          fullName: 'Cpl. Thomas Brennan',
          rank: 'CPL',
          role: 'Combat Engineer',
          weapon: 'M1 Carbine + Demo Charges',
          range: '1–8 Hexes',
          ap: 5,
          maxAp: 5,
          hex: '0609',
          counterKeys: ['charlie_cpl_stinson_h.png', 'charlie_cpl_stinson_s.png'],
          cardFrontKey: 'Charlie - Stinson F.png',
          cardBackKey: 'Charlie - Stinson B.png',
          notes: 'Bocage breach specialist'
        }
      ]
    ),
    enemyContacts: makeContacts('s10', [
      ['1509', '? UNSPOTTED', 'Blue - Unspotted.png', 'First bocage line sentry.'],
      ['1910', '? UNSPOTTED', 'Blue - Unspotted.png', 'Second bocage line MG/rifle team.'],
      ['2309', '? UNSPOTTED', 'Blue - Unspotted.png', 'Mid-sector defense contact.'],
      ['2710', '? UNSPOTTED', 'Blue - Unspotted.png', 'Third bocage belt strongpoint.'],
      ['2508', 'DUMMY', 'Blue - Dummy.png', 'False bocage contact.'],
      ['3110', '? UNSPOTTED', 'Blue - Unspotted.png', 'Exit road approach guard.'],
      ['3310', '? UNSPOTTED', 'Blue - Unspotted.png', 'Eastern Exit Road garrison.']
    ])
  },
  11: {
    mapId: 'map2',
    playableCols: null,
    squad: cloneSquadAtHexes({
      mayfield: '0510',
      taylor: '0512',
      brubaker: '0611',
      cragg: '0613',
      crowe: '0409',
      oconnell: '0711',
      miller: '0411',
      peters: '0612',
      donahue: '0413',
      johnson: '0509'
    }),
    enemyContacts: makeContacts('s11', [
      ['1808', '? UNSPOTTED', 'Red - Unspotted.png', 'Lower ridge outpost contact.'],
      ['2107', '? UNSPOTTED', 'Red - Unspotted.png', 'Trench line left flank.'],
      ['2309', '? UNSPOTTED', 'Red - Unspotted.png', 'Trench line right flank.'],
      ['2607', '? UNSPOTTED', 'Red - Unspotted.png', 'Bunker & Trench Complex garrison.'],
      ['2705', '? UNSPOTTED', 'Red - Unspotted.png', 'HMG / rock sangar position.'],
      ['2406', 'DUMMY', 'Red - Unspotted.png', 'Ridge decoy marker.'],
      ['2907', '? UNSPOTTED', 'Red - Unspotted.png', 'Upper crest reserve contact.'],
      ['3009', '? UNSPOTTED', 'Red - Unspotted.png', 'Eastern ridge flank guard.']
    ])
  },
  12: {
    mapId: 'map3',
    playableCols: null,
    squad: cloneSquadAtHexes(
      {
        mayfield: '0608',
        taylor: '0610',
        brubaker: '0709',
        cragg: '0711',
        crowe: '0507',
        oconnell: '0809',
        miller: '0509',
        peters: '0710',
        donahue: '0511',
        johnson: '0607'
      },
      [
        {
          id: 'baker_woodruff',
          shortName: 'PVT WOODRUFF',
          fullName: 'Pvt. Charles Woodruff',
          rank: 'PVT',
          role: 'Baker Team Rifleman',
          weapon: 'M1 Garand Rifle',
          range: '1–12 Hexes',
          ap: 4,
          maxAp: 4,
          hex: '0708',
          counterKeys: ['baker_pvt_woodruff_h.png', 'baker_pvt_woodruff_s.png'],
          cardFrontKey: 'Baker - Woodruff F.png',
          cardBackKey: 'Baker - Woodruff B.png',
          notes: 'Baker Squad reinforcement'
        },
        {
          id: 'baker_goldstein',
          shortName: 'PVT GOLDSTEIN',
          fullName: 'Pvt. Irving Goldstein',
          rank: 'PVT',
          role: 'Baker Team Rifleman',
          weapon: 'M1 Garand Rifle',
          range: '1–12 Hexes',
          ap: 4,
          maxAp: 4,
          hex: '0808',
          counterKeys: ['baker_pvt_goldstein_h.png', 'baker_pvt_goldstien_s.png'],
          cardFrontKey: 'Baker - Goldstien F.png',
          cardBackKey: 'Baker - Goldstien B.png',
          notes: 'Baker Squad reinforcement'
        }
      ]
    ),
    enemyContacts: makeContacts('s12', [
      ['1707', '? UNSPOTTED', 'White - Unspotted.png', 'Outer street barricade contact.'],
      ['1909', '? UNSPOTTED', 'White - Unspotted.png', 'Southern cottage defender.'],
      ['2106', '? UNSPOTTED', 'White - Unspotted.png', 'North alley Fallschirmjäger team.'],
      ['2208', '? UNSPOTTED', 'White - Unspotted.png', 'MG42 street-sweeper position.'],
      ['2407', '? UNSPOTTED', 'White - Unspotted.png', 'Town Hall / Manor Square garrison.'],
      ['2505', '? UNSPOTTED', 'White - Unspotted.png', 'Upper square overwatch.'],
      ['2608', 'DUMMY', 'White - Unspotted.png', 'Decoy marker near courtyard.'],
      ['2707', '? UNSPOTTED', 'White - Unspotted.png', 'East square MG42 team.'],
      ['2906', '? UNSPOTTED', 'White - Unspotted.png', 'Rear courtyard reserve.']
    ])
  }
};

export function getDeploymentForScenario(scenarioId, fallbackSquad = INITIAL_US_SQUAD) {
  const entry = SCENARIO_DEPLOYMENTS[scenarioId];
  if (!entry) {
    return {
      mapId: 'map1',
      playableCols: null,
      squad: fallbackSquad.map((s) => ({ ...s, ap: s.maxAp, status: 'Ready' })),
      enemyContacts: []
    };
  }
  return {
    mapId: entry.mapId,
    playableCols: entry.playableCols,
    squad: JSON.parse(JSON.stringify(entry.squad)),
    enemyContacts: JSON.parse(JSON.stringify(entry.enemyContacts))
  };
}
