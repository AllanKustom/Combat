import { COUNTER_ASSET_FILES } from './counterManifest';

const PUBLIC_COUNTER_MAP = {};
COUNTER_ASSET_FILES.forEach((filename) => {
  const lower = filename.toLowerCase();
  const encoded = filename
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
  PUBLIC_COUNTER_MAP[lower] = `/counters/${encoded}`;
});

function lookupUrl(key, customMap = {}) {
  if (!key) return null;
  const clean = String(key).split('/').pop().trim().toLowerCase();
  if (customMap[clean]) return customMap[clean];
  if (PUBLIC_COUNTER_MAP[clean]) return PUBLIC_COUNTER_MAP[clean];
  return null;
}

export function resolveAssetByFilename(filename, customMap = {}) {
  return lookupUrl(filename, customMap);
}

export function resolveCounterImageUrl(tok, customMap = {}) {
  if (!tok) return null;

  if (tok.kind === 'us' && tok.raw) {
    const isSuppressed = tok.raw.status === 'Suppressed' || tok.raw.status === 'Pinned';
    const keys = Array.isArray(tok.raw.counterKeys) ? tok.raw.counterKeys : [];
    const ordered = isSuppressed ? [keys[1], keys[0]] : [keys[0], keys[1]];
    for (const k of ordered) {
      const hit = lookupUrl(k, customMap);
      if (hit) return hit;
    }
    return null;
  }

  const imageKeys = Array.isArray(tok.raw?.imageKeys) ? tok.raw.imageKeys : [];
  for (const k of imageKeys) {
    const hit = lookupUrl(k, customMap);
    if (hit) return hit;
  }

  return null;
}

export function resolveCharacterCardUrl(soldier, flipped = false, customMap = {}) {
  if (!soldier) return null;
  const primary = flipped ? soldier.cardBackKey : soldier.cardFrontKey;
  const fallback = flipped ? soldier.cardFrontKey : soldier.cardBackKey;
  return lookupUrl(primary, customMap) || lookupUrl(fallback, customMap) || null;
}

export function resolveDiceImageUrl(sides, value, customMap = {}) {
  if (sides === 6) {
    return lookupUrl(`d6 - ${value}.png`, customMap);
  }
  if (sides === 10) {
    const idx = String(value % 10).padStart(2, '0');
    return (
      lookupUrl(`d10-w${idx}.gif`, customMap) ||
      lookupUrl(`d10-b${idx}a.gif`, customMap) ||
      null
    );
  }
  return null;
}

export const AUTOLOADED_COUNTER_COUNT = COUNTER_ASSET_FILES.length;
