/**
 * AstroVedam - Worldwide place search with IANA timezones.
 *
 * Indian places (curated list, instant) are searched first; the world list
 * (GeoNames cities with population >= 15,000, ~34k entries, ~500 KB gzipped)
 * is lazy-loaded the first time it is needed, as a separate chunk.
 * Each place carries `tzName` (IANA), so the UTC offset is resolved for the
 * actual birth date and time, with historical DST/war-time rules (via Intl).
 */
import { INDIAN_PLACES, findIndianPlace } from './indianPlaces.js';
import { tzOffsetForLocal, formatOffset, historicalIndiaNote } from './timezone.js';

let worldPromise = null;
let worldPlaces = null;

let regionNames = null;
function countryName(cc) {
  try {
    if (!regionNames) regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(cc) || cc;
  } catch {
    return cc;
  }
}

export function normalizeText(s) {
  return String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9, ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Lazy-load and parse the world cities list. */
export function loadWorldPlaces() {
  if (worldPlaces) return Promise.resolve(worldPlaces);
  if (!worldPromise) {
    worldPromise = import('../data/worldCities.js').then(({ TZ, ADMIN, DATA }) => {
      const out = [];
      for (const line of DATA.split('\n')) {
        const [name, alt, ai, lat, lon, ti] = line.split('|');
        const [cc, admin] = ADMIN[Number(ai)].split(/:(.*)/s);
        const country = countryName(cc);
        const label = [name, admin, country].filter(Boolean).join(', ');
        out.push({
          name: label,
          city: name,
          admin,
          cc,
          country,
          lat: Number(lat),
          lon: Number(lon),
          tzName: TZ[Number(ti)],
          key: normalizeText(name),
          alt: alt ? normalizeText(alt) : '',
          qual: normalizeText(`${admin} ${country} ${cc}`)
        });
      }
      worldPlaces = out;
      return out;
    });
  }
  return worldPromise;
}

/**
 * Search the world list. "city" or "city, region/country" queries.
 * Results ranked: exact name, then prefix, then substring; larger cities first.
 */
export async function searchWorldPlaces(query, limit = 12) {
  const q = normalizeText(query);
  if (q.length < 2) return [];
  const places = await loadWorldPlaces();
  const [cityQ, ...rest] = q.split(',').map(s => s.trim());
  const qual = rest.join(' ').trim();
  const qualTokens = qual ? qual.split(' ').filter(Boolean) : [];
  const buckets = [[], [], []];
  for (const p of places) {
    let rank = -1;
    if (p.key === cityQ || p.alt === cityQ) rank = 0;
    else if (p.key.startsWith(cityQ) || (p.alt && p.alt.startsWith(cityQ))) rank = 1;
    else if (cityQ.length >= 3 && p.key.includes(cityQ)) rank = 2;
    if (rank < 0) continue;
    if (qualTokens.length && !qualTokens.every(t => p.qual.includes(t))) continue;
    if (buckets[rank].length < limit) buckets[rank].push(p);
  }
  return buckets.flat().slice(0, limit);
}

/** Find a world place by its exact label (as shown in the suggestion list). */
export async function findWorldPlaceByLabel(label) {
  const places = await loadWorldPlaces();
  const l = String(label || '').trim().toLowerCase();
  return places.find(p => p.name.toLowerCase() === l) || null;
}

/** Synchronous: Indian curated list (tzName Asia/Kolkata). */
export function findIndianPlaceWithZone(value) {
  const m = findIndianPlace(value);
  return m ? { ...m, tzName: 'Asia/Kolkata' } : null;
}

/** Curated Indian place whose primary city name equals the query (no fuzzy matching). */
function indianPrimaryExact(value) {
  const v = normalizeText(value);
  if (!v) return null;
  return INDIAN_PLACES.find(p => p.name.toLowerCase() === String(value).trim().toLowerCase())
    || INDIAN_PLACES.find(p => normalizeText(p.name.split(/[,(]/)[0]) === v)
    || INDIAN_PLACES.find(p => p.name.split(/[,()/]/).some(seg => normalizeText(seg) === v))
    || null;
}

/**
 * Resolve a place string: curated Indian list first, then the world list (async).
 * @returns {Promise<object|null>}
 */
export async function resolvePlace(value) {
  // exact Indian (full or primary city name) → exact world label → best world name match → fuzzy Indian
  const exactIndian = indianPrimaryExact(value);
  if (exactIndian) return { ...exactIndian, tzName: 'Asia/Kolkata' };
  const exact = await findWorldPlaceByLabel(value);
  if (exact) return exact;
  const hits = await searchWorldPlaces(value, 1);
  if (hits[0] && hits[0].key.startsWith(normalizeText(String(value).split(',')[0]))) return hits[0];
  return findIndianPlaceWithZone(value) || hits[0] || null;
}

/**
 * UTC offset (hours) for a place at a local date/time, honouring DST history.
 * Falls back to place.tz (numeric) when no IANA zone is known.
 */
export function placeOffset(place, dateStr, timeStr = '12:00') {
  if (!place) return 5.5;
  if (place.tzName && /^\d{4}-\d{2}-\d{2}$/.test(dateStr || '')) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const [hh, mm] = String(timeStr || '12:00').split(':').map(Number);
    try { return tzOffsetForLocal(place.tzName, y, m, d, hh || 0, mm || 0); } catch { /* fall through */ }
  }
  return typeof place.tz === 'number' ? place.tz : 5.5;
}

/** Human-readable timezone hint: "Asia/Kolkata, UTC+05:30" plus any historical caveat. */
export function timezoneHint(place, dateStr, offsetHours) {
  const parts = [];
  if (place?.tzName) parts.push(place.tzName);
  if (Number.isFinite(offsetHours)) parts.push('UTC' + formatOffset(offsetHours));
  const year = Number(String(dateStr || '').slice(0, 4));
  const note = historicalIndiaNote(place?.lat, place?.lon, year);
  return parts.join(', ') + (note ? ` — ${note}` : '');
}

/**
 * Attach worldwide suggestions to an <input list=...> + <datalist>.
 * Indian options already in the datalist stay; world matches are appended
 * (marked with data-world) as the user types 3+ characters.
 * @param {HTMLInputElement} input
 * @param {HTMLDataListElement} datalist
 * @param {(place: object) => void} onPick - called with the resolved place
 */
export function attachWorldPlaceSearch(input, datalist, onPick) {
  if (!input || !datalist) return;
  let timer = null;
  let lastQuery = '';
  const pickIfExact = async () => {
    const val = input.value.trim();
    if (!val) return;
    // exact Indian name → exact world label (suggestion picked) → fuzzy Indian only if no world city starts with the text
    const exactIndian = indianPrimaryExact(val);
    if (exactIndian) { onPick({ ...exactIndian, tzName: 'Asia/Kolkata' }); return; }
    const world = await findWorldPlaceByLabel(val);
    if (world) { onPick(world); return; }
    const hits = val.length >= 3 ? await searchWorldPlaces(val, 1) : [];
    if (hits.length && hits[0].key.startsWith(normalizeText(val.split(',')[0]))) return; // wait for the user to pick a suggestion
    const indian = findIndianPlaceWithZone(val);
    if (indian) onPick(indian);
  };
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const val = input.value.trim();
      if (val.length < 3 || val === lastQuery) { pickIfExact(); return; }
      lastQuery = val;
      if (indianPrimaryExact(val)) { pickIfExact(); return; }
      const hits = await searchWorldPlaces(val, 15);
      datalist.querySelectorAll('option[data-world]').forEach(o => o.remove());
      for (const p of hits) {
        const opt = document.createElement('option');
        opt.value = p.name;
        opt.dataset.world = '1';
        opt.textContent = `${p.name} [${p.lat.toFixed(2)}, ${p.lon.toFixed(2)}] ${p.tzName}`;
        datalist.appendChild(opt);
      }
      pickIfExact();
    }, 180);
  });
  input.addEventListener('change', pickIfExact);
}
