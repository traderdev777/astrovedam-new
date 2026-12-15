/**
 * AstroVedam - Timezone helpers (IANA zones with full historical DST via Intl).
 *
 * The browser's/Node's ICU tz database carries historical offsets, e.g.
 * Asia/Kolkata: +5:53:28 (pre-1870), +5:21:10 Madras time (1870-1905),
 * IST +5:30 from 1906, war time +6:30 (1 Oct 1941 - 14 May 1942 and
 * 1 Sep 1942 - 14 Oct 1945); US/UK DST rules by year, etc.
 */

const fmtCache = new Map();
function getFormatter(zone) {
  let f = fmtCache.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric', era: 'short'
    });
    fmtCache.set(zone, f);
  }
  return f;
}

/** True if `zone` is a valid IANA timezone name in this runtime. */
export function isValidTimeZone(zone) {
  if (typeof zone !== 'string' || !zone) return false;
  try { getFormatter(zone); return true; } catch { return false; }
}

/** UTC offset (hours, may be fractional incl. seconds) of `zone` at UTC instant `utcMs`. */
export function offsetAtInstant(zone, utcMs) {
  const parts = {};
  for (const p of getFormatter(zone).formatToParts(new Date(utcMs))) parts[p.type] = p.value;
  let year = Number(parts.year);
  if (parts.era && /^B/i.test(parts.era)) year = 1 - year;
  const asUTC = Date.UTC(year, Number(parts.month) - 1, Number(parts.day), Number(parts.hour) % 24, Number(parts.minute), Number(parts.second));
  // Intl drops the sub-second part; round to whole seconds
  const flooredMs = Math.floor(utcMs / 1000) * 1000;
  return (asUTC - flooredMs) / 3600000;
}

/**
 * UTC offset in hours for a LOCAL wall-clock time in `zone`.
 * For ambiguous (DST fall-back) times the earlier (DST) offset is used;
 * for non-existent (spring-forward gap) times the pre-transition offset is used.
 */
export function tzOffsetForLocal(zone, year, month, day, hour = 12, minute = 0, second = 0) {
  const localAsUTC = Date.UTC(year, month - 1, day, hour, minute, second);
  // Date.UTC treats years 0-99 as 1900+; fix up
  const d = new Date(localAsUTC);
  if (year >= 0 && year < 100) d.setUTCFullYear(year);
  const L = d.getTime();
  let off = offsetAtInstant(zone, L);
  for (let i = 0; i < 3; i++) {
    const o2 = offsetAtInstant(zone, L - off * 3600000);
    if (o2 === off) break;
    off = o2;
  }
  // Prefer the larger offset (earlier instant) when the wall time is ambiguous
  const before = offsetAtInstant(zone, L - off * 3600000 - 3600000);
  if (before > off) {
    const alt = offsetAtInstant(zone, L - before * 3600000);
    if (alt === before) off = before;
  }
  return off;
}

/**
 * Resolve a timezone spec to a numeric UTC offset (hours) for a local time.
 * Accepts a number (returned unchanged), a numeric string, or an IANA zone name.
 */
export function resolveUtcOffset(tz, year, month, day, hour = 12, minute = 0) {
  if (typeof tz === 'number' && Number.isFinite(tz)) return tz;
  if (typeof tz === 'string') {
    const n = Number(tz);
    if (tz.trim() !== '' && Number.isFinite(n)) return n;
    if (isValidTimeZone(tz)) return tzOffsetForLocal(tz, year, month, day, hour, minute);
  }
  return 5.5;
}

/** "+05:30" style label for an offset in hours. */
export function formatOffset(hours) {
  const sign = hours < 0 ? '-' : '+';
  const totalSec = Math.round(Math.abs(hours) * 3600);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}${s ? ':' + String(s).padStart(2, '0') : ''}`;
}

/**
 * Historical local-time caveats that the tz database does not model separately
 * (it treats all of India as Asia/Kolkata). Returns a short note or ''.
 * Bombay kept "Bombay Time" (UTC+4:51) until 1955; Calcutta kept "Calcutta Time"
 * (UTC+5:53:20) until 1948 (it also used +6:30 in the 1941-45 war period).
 */
export function historicalIndiaNote(lat, lon, year) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || !Number.isFinite(year)) return '';
  const near = (la, lo) => Math.abs(lat - la) < 0.6 && Math.abs(lon - lo) < 0.6;
  if (year < 1955 && near(19.07, 72.88)) {
    return 'Births in Bombay (Mumbai) before 1955 may be recorded in Bombay Time (UTC+04:51). If so, enter 4.85 as the timezone.';
  }
  if (year < 1948 && near(22.57, 88.36)) {
    return 'Births in Calcutta (Kolkata) before 1948 may be recorded in Calcutta Time (UTC+05:53:20). If so, enter 5.8889 as the timezone.';
  }
  if (year < 1906) {
    return 'Before 1906 India used local or Madras time, not IST. Check which time the birth record uses.';
  }
  return '';
}
