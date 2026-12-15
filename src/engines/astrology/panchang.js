/**
 * AstroVedam - Panchang Engine (v2)
 *
 * - Sunrise/sunset/moonrise/moonset from astronomy-engine (refraction, upper limb),
 *   in the place's local civil time (numeric UTC offset or IANA zone with DST history).
 * - The 5 limbs are taken at local SUNRISE (udaya), Drik-style, with exact end
 *   times found by Newton iteration on the Sun/Moon longitudes, plus every
 *   following element that begins before the next sunrise (kshaya/vriddhi aware).
 * - Rahu Kaal, Yamaganda, Gulika, Choghadiya, Abhijit, Brahma Muhurta from the
 *   true sunrise/sunset; Hora = 1/12 of the day (sunrise→sunset) and of the
 *   night (sunset→next sunrise).
 */

import { dateToJD, getAyanamsa } from './ephemeris.js';
import { tropicalLongitude, searchRiseSet } from './precise.js';
import { TITHIS, NAKSHATRAS, YOGAS, KARANAS, VARAS, CHOGHADIYA, HORA_SEQUENCE, DAY_HORA_START, RAHU_KAAL_PERIOD } from './constants.js';
import { resolveUtcOffset } from '../../utils/timezone.js';

const NAK = 360 / 27;
const norm360 = (d) => ((d % 360) + 360) % 360;
const signed = (d) => { let x = norm360(d); if (x > 180) x -= 360; return x; };

// ---- angular quantities (degrees) as functions of JD (UT) ----
const sunTrop = (jd) => tropicalLongitude('Sun', jd);
const moonTrop = (jd) => tropicalLongitude('Moon', jd);
const elongation = (jd) => norm360(moonTrop(jd) - sunTrop(jd));
const moonSid = (jd) => norm360(moonTrop(jd) - getAyanamsa(jd));
const yogaSum = (jd) => norm360(sunTrop(jd) + moonTrop(jd) - 2 * getAyanamsa(jd));

/** Find JD after jd0 at which fn (monotonically increasing angle) reaches `target` degrees. */
function findCrossing(fn, jd0, target, approxSpeed) {
  let jd = jd0;
  let d = norm360(target - fn(jd));
  if (d === 0) return jd;
  jd += d / approxSpeed;
  for (let i = 0; i < 30; i++) {
    const v = fn(jd);
    d = signed(target - v);
    if (Math.abs(d) < 1e-6) break;
    const h = 0.005;
    const speed = signed(fn(jd + h) - v) / h || approxSpeed;
    jd += d / speed;
  }
  return jd;
}

// Karana from half-tithi index 0..59
function karanaFor(idx) {
  if (idx === 0) return KARANAS[10]; // Kimstughna
  if (idx === 57) return KARANAS[7]; // Shakuni
  if (idx === 58) return KARANAS[8]; // Chatushpada
  if (idx === 59) return KARANAS[9]; // Nagava
  return KARANAS[(idx - 1) % 7];
}

/**
 * Sequence of an element from jdStart until jdLimit.
 * @returns {Array<{index:number, startJD:number, endJD:number}>}
 */
function elementSequence(fn, span, count, speed, jdStart, jdLimit) {
  const out = [];
  let jd = jdStart;
  let idx = Math.floor(fn(jd) / span) % count;
  for (let guard = 0; guard < 6; guard++) {
    const end = findCrossing(fn, jd, ((idx + 1) % count) * span, speed);
    out.push({ index: idx, startJD: jd, endJD: end });
    if (end >= jdLimit) break;
    jd = end;
    idx = (idx + 1) % count;
  }
  return out;
}

function pad2(n) { return String(n).padStart(2, '0'); }

/** Format decimal hours from local midnight as "hh:mm AM" (wraps at 24h). */
export function formatClock(decHour) {
  let totalMin = Math.round(decHour * 60);
  totalMin = ((totalMin % 1440) + 1440) % 1440;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${pad2(h12)}:${pad2(m)} ${ampm}`;
}

/** Like formatClock but marks times on the following/previous civil day. */
function formatClockDay(decHour) {
  const s = formatClock(decHour);
  if (decHour >= 24) return `${s} (+1 day)`;
  if (decHour < 0) return `${s} (prev day)`;
  return s;
}

/**
 * Compute the daily Panchang.
 * @param {string} dateStr - 'YYYY-MM-DD' (local civil date at the place)
 * @param {number} [latitude=28.6139]
 * @param {number} [longitude=77.2090]
 * @param {number|string} [timezone=5.5] - UTC offset in hours, or an IANA zone ('Asia/Kolkata', 'America/New_York')
 * @param {{time?: string}} [options] - time 'HH:MM[:SS]' to also evaluate the limbs at that moment (e.g. birth time)
 */
export function calculateDailyPanchang(dateStr, latitude = 28.6139, longitude = 77.2090, timezone = 5.5, options = {}) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const tz = resolveUtcOffset(timezone, year, month, day, 12, 0);

  const jdMidnight = dateToJD(year, month, day, 0, 0, 0) - tz / 24; // local 00:00 as UT JD
  const toLocalHours = (jd) => (jd - jdMidnight) * 24;

  // --- Sun & Moon rise/set ---
  let sunriseJD = searchRiseSet('Sun', latitude, longitude, +1, jdMidnight, 1);
  let sunsetJD = sunriseJD ? searchRiseSet('Sun', latitude, longitude, -1, sunriseJD, 1) : null;
  let polar = false;
  if (!sunriseJD || !sunsetJD) { // polar day/night: fall back to 06:00/18:00 local
    polar = true;
    sunriseJD = jdMidnight + 0.25;
    sunsetJD = jdMidnight + 0.75;
  }
  let nextSunriseJD = polar ? sunriseJD + 1 : searchRiseSet('Sun', latitude, longitude, +1, sunsetJD, 1);
  if (!nextSunriseJD) nextSunriseJD = sunriseJD + 1;
  let prevSunsetJD = polar ? sunsetJD - 1 : searchRiseSet('Sun', latitude, longitude, -1, sunriseJD - 1, 1);
  if (!prevSunsetJD || prevSunsetJD > sunriseJD) prevSunsetJD = sunsetJD - 1;

  const moonriseJD = searchRiseSet('Moon', latitude, longitude, +1, jdMidnight, 1);
  const moonsetJD = searchRiseSet('Moon', latitude, longitude, -1, jdMidnight, 1);

  const sunriseHour = toLocalHours(sunriseJD);
  const sunsetHour = toLocalHours(sunsetJD);
  const nextSunriseHour = toLocalHours(nextSunriseJD);
  const dayDuration = sunsetHour - sunriseHour;
  const nightDuration = nextSunriseHour - sunsetHour;
  const prevNightDuration = (sunriseJD - prevSunsetJD) * 24;

  // --- 5 limbs at sunrise, with end times until next sunrise ---
  const tithiSeq = elementSequence(elongation, 12, 30, 12.19, sunriseJD, nextSunriseJD);
  const nakSeq = elementSequence(moonSid, NAK, 27, 13.18, sunriseJD, nextSunriseJD);
  const yogaSeq = elementSequence(yogaSum, NAK, 27, 14.17, sunriseJD, nextSunriseJD);
  const karanaSeq = elementSequence(elongation, 6, 60, 12.19, sunriseJD, nextSunriseJD);

  const endInfo = (seg) => ({ endTime: formatClockDay(toLocalHours(seg.endJD)), endHour: toLocalHours(seg.endJD), endJD: seg.endJD });

  const tithiSegs = tithiSeq.map(s => { const t = TITHIS[s.index]; return { number: t.id, name: t.en, nameHi: t.hi, paksha: t.paksha, ...endInfo(s) }; });
  const nakSegs = nakSeq.map(s => { const n = NAKSHATRAS[s.index]; return { number: n.id, name: n.en, nameHi: n.hi, lord: n.lord, ...endInfo(s) }; });
  const yogaSegs = yogaSeq.map(s => { const y = YOGAS[s.index]; return { name: y.en, nameHi: y.hi, nature: y.nature, ...endInfo(s) }; });
  const karanaSegs = karanaSeq.map(s => { const k = karanaFor(s.index); return { name: k.en, nameHi: k.hi, nature: k.nature, ...endInfo(s) }; });

  // Reference moment for the headline limbs: sunrise (default) or a given time (birth panchang)
  let refJD = sunriseJD;
  if (options && typeof options.time === 'string' && /^\d{1,2}:\d{2}(:\d{2})?$/.test(options.time)) {
    const [hh, mm, ss = 0] = options.time.split(':').map(Number);
    const off = resolveUtcOffset(timezone, year, month, day, hh, mm);
    refJD = dateToJD(year, month, day, hh, mm, ss) - off / 24;
  }
  const el = elongation(refJD);
  const mSid = moonSid(refJD);
  const ySum = yogaSum(refJD);
  const tithiIndex = Math.floor(el / 12) % 30;
  const nakIndex = Math.floor(mSid / NAK) % 27;
  const yogaIndex = Math.floor(ySum / NAK) % 27;
  const karanaIndex = Math.floor(el / 6) % 60;
  const tithiData = TITHIS[tithiIndex];
  const nakshatraData = NAKSHATRAS[nakIndex];
  const yogaData = YOGAS[yogaIndex];
  const karanaData = karanaFor(karanaIndex);
  const pada = Math.floor((mSid % NAK) / (NAK / 4)) + 1;

  const endAt = (fn, span, count, idx, speed) => {
    const end = findCrossing(fn, refJD, ((idx + 1) % count) * span, speed);
    return { endTime: formatClockDay(toLocalHours(end)), endHour: toLocalHours(end), endJD: end };
  };
  const tithiEnd = endAt(elongation, 12, 30, tithiIndex, 12.19);
  const nakEnd = endAt(moonSid, NAK, 27, nakIndex, 13.18);
  const yogaEnd = endAt(yogaSum, NAK, 27, yogaIndex, 14.17);
  const karanaEnd = endAt(elongation, 6, 60, karanaIndex, 12.19);

  // --- Vaara (sunrise-to-sunrise; the civil date's weekday applies from its sunrise) ---
  const weekday = new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getUTCDay();
  const varaData = VARAS[weekday];

  // --- Kaal periods (1/8th of daytime) ---
  const daySegment = dayDuration / 8;
  const rahuP = RAHU_KAAL_PERIOD[weekday];
  const rahuStart = sunriseHour + (rahuP - 1) * daySegment;
  const yamagandaPeriods = [5, 4, 3, 2, 1, 7, 6];
  const yamaStart = sunriseHour + (yamagandaPeriods[weekday] - 1) * daySegment;
  const gulikaPeriods = [7, 6, 5, 4, 3, 2, 1];
  const guliStart = sunriseHour + (gulikaPeriods[weekday] - 1) * daySegment;

  // Abhijit: 8th of 15 day-muhurtas. Brahma: 14th of 15 night-muhurtas (ends 1 muhurta before sunrise)
  const dayMuhurta = dayDuration / 15;
  const abhijitStart = sunriseHour + 7 * dayMuhurta;
  const abhijitEnd = sunriseHour + 8 * dayMuhurta;
  const isAbhijitAuspicious = weekday !== 3;
  const nightMuhurta = prevNightDuration / 15;
  const brahmaStart = sunriseHour - 2 * nightMuhurta;
  const brahmaEnd = sunriseHour - nightMuhurta;

  // --- Choghadiya ---
  const dayChoghadiyaCycle = ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'];
  const dayStartMap = { 0: 0, 1: 3, 2: 6, 3: 2, 4: 5, 5: 1, 6: 4 };
  const nightStartMap = { 0: 5, 1: 1, 2: 4, 3: 0, 4: 3, 5: 6, 6: 2 };
  const mkChog = (startIdx, from, seg) => {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      const chName = dayChoghadiyaCycle[(startIdx + i) % 7];
      const cStart = from + i * seg;
      const cEnd = cStart + seg;
      const info = CHOGHADIYA.nature[chName];
      arr.push({
        name: chName,
        nameHi: info.hi,
        quality: info.quality,
        startHour: cStart,
        endHour: cEnd,
        time: `${formatClock(cStart)} - ${formatClock(cEnd)}`,
        status: info.quality === 'Best' || info.quality === 'Good' ? 'Auspicious' : (info.quality === 'Neutral' ? 'Moderate' : 'Inauspicious')
      });
    }
    return arr;
  };
  const choghadiyaDay = mkChog(dayStartMap[weekday], sunriseHour, daySegment);
  const choghadiyaNight = mkChog(nightStartMap[weekday], sunsetHour, nightDuration / 8);

  // --- 24 proportional Horas (12 day + 12 night) ---
  const horas = [];
  const horaStartLordIdx = DAY_HORA_START[weekday];
  const dayHora = dayDuration / 12;
  const nightHora = nightDuration / 12;
  for (let i = 0; i < 24; i++) {
    const lord = HORA_SEQUENCE[(horaStartLordIdx + i) % 7];
    const hStart = i < 12 ? sunriseHour + i * dayHora : sunsetHour + (i - 12) * nightHora;
    const hEnd = hStart + (i < 12 ? dayHora : nightHora);
    horas.push({
      hour: i + 1,
      lord,
      isDay: i < 12,
      startHour: hStart,
      endHour: hEnd,
      time: `${formatClock(hStart)} - ${formatClock(hEnd)}`,
      nature: ['Jupiter', 'Venus', 'Mercury', 'Moon'].includes(lord) ? 'Benefic' : 'Malefic'
    });
  }

  const range = (a, b) => `${formatClock(a)} - ${formatClock(b)}`;

  return {
    date: dateStr,
    utcOffset: tz,
    weekday: varaData.en,
    weekdayHi: varaData.hi,
    sunrise: formatClock(sunriseHour),
    sunset: formatClock(sunsetHour),
    nextSunrise: formatClockDay(nextSunriseHour),
    moonrise: moonriseJD ? formatClockDay(toLocalHours(moonriseJD)) : 'No moonrise',
    moonset: moonsetJD ? formatClockDay(toLocalHours(moonsetJD)) : 'No moonset',
    polar,
    sunriseHour,
    sunsetHour,
    sunriseJD,
    sunsetJD,
    dayDuration,
    nightDuration,
    tithi: {
      number: tithiData.id,
      name: tithiData.en,
      nameHi: tithiData.hi,
      paksha: tithiData.paksha,
      deity: tithiData.deity,
      progress: Math.round(((el % 12) / 12) * 100),
      ...tithiEnd,
      sequence: tithiSegs
    },
    nakshatra: {
      number: nakshatraData.id,
      name: nakshatraData.en,
      nameHi: nakshatraData.hi,
      lord: nakshatraData.lord,
      deity: nakshatraData.deity,
      pada,
      progress: Math.round(((mSid % NAK) / NAK) * 100),
      ...nakEnd,
      sequence: nakSegs
    },
    yoga: {
      name: yogaData.en,
      nameHi: yogaData.hi,
      nature: yogaData.nature,
      ...yogaEnd,
      sequence: yogaSegs
    },
    karana: {
      name: karanaData.en,
      nameHi: karanaData.hi,
      nature: karanaData.nature,
      ...karanaEnd,
      sequence: karanaSegs
    },
    muhurtas: {
      brahma: range(brahmaStart, brahmaEnd),
      abhijit: isAbhijitAuspicious ? range(abhijitStart, abhijitEnd) : 'Not observed on Wednesday',
      rahuKaal: range(rahuStart, rahuStart + daySegment),
      yamaganda: range(yamaStart, yamaStart + daySegment),
      gulika: range(guliStart, guliStart + daySegment)
    },
    periods: {
      brahma: { start: brahmaStart, end: brahmaEnd },
      abhijit: isAbhijitAuspicious ? { start: abhijitStart, end: abhijitEnd } : null,
      rahuKaal: { start: rahuStart, end: rahuStart + daySegment },
      yamaganda: { start: yamaStart, end: yamaStart + daySegment },
      gulika: { start: guliStart, end: guliStart + daySegment }
    },
    choghadiya: {
      day: choghadiyaDay,
      night: choghadiyaNight
    },
    horas
  };
}
