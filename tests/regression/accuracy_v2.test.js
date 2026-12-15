/**
 * AstroVedam - Accuracy v2 regression suite (Dec 2026)
 *
 * Reference values come from Swiss Ephemeris 2.10.03 (swisseph-wasm), stored in
 * tests/fixtures/swisseph_reference.json, so the suite runs offline with no
 * AGPL code in the app itself.
 */
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { getAyanamsa, getSiderealLongitudes, calculateAscendant, dateToJD } from '../../src/engines/astrology/ephemeris.js';
import { calculateDailyPanchang } from '../../src/engines/astrology/panchang.js';
import { findMuhurtas, MUHURTA_TYPES, isTithiProhibited, RIKTA_TITHI_NUMBERS } from '../../src/engines/astrology/muhurta.js';
import { generateKundali } from '../../src/engines/astrology/kundali.js';
import { tzOffsetForLocal, resolveUtcOffset } from '../../src/utils/timezone.js';
import { resolvePlace, searchWorldPlaces, placeOffset } from '../../src/utils/places.js';

const here = dirname(fileURLToPath(import.meta.url));
const REF = JSON.parse(readFileSync(join(here, '../fixtures/swisseph_reference.json'), 'utf8'));

const dArc = (a, b) => { let d = ((a - b) % 360 + 540) % 360 - 180; return Math.abs(d) * 3600; };

export async function runAccuracyV2Tests() {
  const suite = 'Accuracy v2: Sunrise, Panchang end times, Ayanamsa, Planets, Muhurta, Timezones';
  console.log('\n--- Running ' + suite + ' ---');
  let passed = 0, total = 0;
  const assert = (cond, msg) => { total++; if (cond) { passed++; console.log('  ✅ PASS: ' + msg); } else { console.error('  ❌ FAIL: ' + msg); } };

  // 1. Sunrise / sunset vs Swiss Ephemeris (6 cities x 4 dates), tolerance 60 s
  let maxRise = 0;
  for (const c of REF.sunrise) {
    const p = calculateDailyPanchang(c.date, c.lat, c.lon, c.zone);
    const eR = Math.abs(p.sunriseJD - c.sunriseJD) * 86400;
    const eS = Math.abs(p.sunsetJD - c.sunsetJD) * 86400;
    maxRise = Math.max(maxRise, eR, eS);
    assert(eR < 60 && eS < 60, `[SUN] ${c.city} ${c.date}: sunrise ${p.sunrise} (Δ${eR.toFixed(0)}s), sunset ${p.sunset} (Δ${eS.toFixed(0)}s) within 60 s of Swiss Ephemeris`);
  }
  console.log(`     max sunrise/sunset error: ${maxRise.toFixed(1)} s`);

  // Known civil values (timeanddate.com, rounded to the minute) for 15 Dec 2026
  const civil = [
    ['Mumbai', 19.076, 72.8777, 'Asia/Kolkata', '07:04 AM'],
    ['Delhi', 28.6139, 77.209, 'Asia/Kolkata', '07:06 AM'],
    ['Bengaluru', 12.9716, 77.5946, 'Asia/Kolkata', '06:34 AM'],
    ['Kolkata', 22.5726, 88.3639, 'Asia/Kolkata', '06:09 AM'],
    ['London', 51.5074, -0.1278, 'Europe/London', '08:00 AM'],
    ['New York', 40.7128, -74.006, 'America/New_York', '07:13 AM']
  ];
  for (const [n, la, lo, z, exp] of civil) {
    const p = calculateDailyPanchang('2026-12-15', la, lo, z);
    assert(p.sunrise === exp, `[SUN-CIVIL] ${n} 2026-12-15 sunrise ${p.sunrise} === ${exp}`);
  }
  // numeric offset gives identical result to the IANA zone for India
  assert(calculateDailyPanchang('2026-12-15', 19.076, 72.8777, 5.5).sunrise === '07:04 AM', '[SUN] numeric tz 5.5 == Asia/Kolkata for Mumbai');

  // 2. Panchang limbs at sunrise & end times vs Swiss Ephemeris, tolerance 60 s
  let maxEnd = 0;
  for (const e of REF.ends) {
    const p = calculateDailyPanchang(e.date, e.lat, e.lon, e.tz);
    assert(Math.abs(p.sunriseJD - e.sunriseJD) * 86400 < 60, `[PAN] ${e.date} sunrise matches reference`);
    for (const key of ['tithi', 'nakshatra', 'yoga', 'karana']) {
      const seg = p[key].sequence[0];
      const err = Math.abs(seg.endJD - e[key].endJD) * 86400;
      maxEnd = Math.max(maxEnd, err);
      assert(err < 60, `[PAN] ${e.date} ${key} "${seg.name}" ends ${seg.endTime} (Δ${err.toFixed(1)}s vs Swiss Ephemeris)`);
    }
    // the headline limb equals the one at sunrise
    assert(p.tithi.number === e.tithi.indexAtSunrise + 1, `[PAN] ${e.date} tithi at sunrise #${p.tithi.number}`);
    assert(p.nakshatra.number === e.nakshatra.indexAtSunrise + 1, `[PAN] ${e.date} nakshatra at sunrise #${p.nakshatra.number}`);
  }
  console.log(`     max limb end-time error: ${maxEnd.toFixed(1)} s`);

  // 3. Rahu Kaal octants, proportional Hora, Abhijit
  // 2026-12-17 is a Thursday: Rahu Kaal = 6th octant; 2026-12-19 Saturday = 3rd octant
  const thu = calculateDailyPanchang('2026-12-17', 28.6139, 77.209, 5.5);
  const seg = thu.dayDuration / 8;
  assert(thu.weekday === 'Thursday', '[KAAL] 2026-12-17 is Thursday');
  assert(Math.abs(thu.periods.rahuKaal.start - (thu.sunriseHour + 5 * seg)) < 1e-9, `[KAAL] Thursday Rahu Kaal is the 6th octant (${thu.muhurtas.rahuKaal})`);
  assert(Math.abs(thu.periods.gulika.start - (thu.sunriseHour + 2 * seg)) < 1e-9, '[KAAL] Thursday Gulika is the 3rd octant');
  assert(Math.abs(thu.periods.yamaganda.start - thu.sunriseHour) < 1e-9, '[KAAL] Thursday Yamaganda is the 1st octant');
  const sat = calculateDailyPanchang('2026-12-19', 28.6139, 77.209, 5.5);
  assert(Math.abs(sat.periods.rahuKaal.start - (sat.sunriseHour + 2 * sat.dayDuration / 8)) < 1e-9, `[KAAL] Saturday Rahu Kaal is the 3rd octant (${sat.muhurtas.rahuKaal})`);
  const dayH = thu.horas.filter(h => h.isDay);
  const nightH = thu.horas.filter(h => !h.isDay);
  assert(dayH.length === 12 && Math.abs(dayH[11].endHour - thu.sunsetHour) < 1e-9, '[HORA] 12 day horas end exactly at sunset');
  assert(Math.abs((dayH[0].endHour - dayH[0].startHour) - thu.dayDuration / 12) < 1e-9, '[HORA] day hora = day length / 12');
  assert(Math.abs((nightH[0].endHour - nightH[0].startHour) - thu.nightDuration / 12) < 1e-9, '[HORA] night hora = night length / 12');
  assert(thu.horas[0].lord === 'Jupiter', '[HORA] Thursday first hora lord is Jupiter');
  assert(Math.abs(thu.periods.abhijit.start - (thu.sunriseHour + 7 * thu.dayDuration / 15)) < 1e-9, '[ABHIJIT] 8th of 15 day muhurtas');
  assert(typeof thu.moonrise === 'string' && typeof thu.moonset === 'string', `[MOON] moonrise ${thu.moonrise}, moonset ${thu.moonset}`);
  const mb = calculateDailyPanchang('2026-12-15', 19.076, 72.8777, 5.5);
  assert(mb.moonrise === '11:28 AM' && mb.moonset === '11:21 PM', `[MOON] Mumbai 2026-12-15 moonrise ${mb.moonrise} / moonset ${mb.moonset}`);

  // 4. Ayanamsa vs Swiss Ephemeris (Lahiri, KP, Raman, Yukteshwar)
  let maxAy = 0;
  for (const a of REF.ayanamsa) {
    const t = dArc(getAyanamsa(a.jd, a.system), a.trueAyanamsa);
    const m = dArc(getAyanamsa(a.jd, a.system, { mean: true }), a.meanAyanamsa);
    maxAy = Math.max(maxAy, t);
    assert(t < 0.5 && m < 0.1, `[AYAN] ${a.system} JD ${a.jd}: true Δ${t.toFixed(3)}″, mean Δ${m.toFixed(3)}″`);
  }
  console.log(`     max ayanamsa error: ${maxAy.toFixed(3)}″`);
  assert(getAyanamsa(2451545, 'KP') < getAyanamsa(2451545, 'LAHIRI'), '[AYAN] KP (Krishnamurti) ayanamsa is ~5′49″ less than Lahiri');

  // 5. Sidereal planets, nodes and ascendant vs Swiss Ephemeris
  const tol = { Sun: 10, Moon: 10, Mercury: 20, Venus: 20, Mars: 20, Jupiter: 20, Saturn: 20, MeanRahu: 2, TrueRahu: 20, Ascendant: 5 };
  for (const r of REF.planets) {
    const mean = getSiderealLongitudes(r.jd, 'LAHIRI');
    const tru = getSiderealLongitudes(r.jd, 'LAHIRI', { nodeType: 'true' });
    const asc = ((calculateAscendant(r.jd, r.lat, r.lon) - getAyanamsa(r.jd)) % 360 + 360) % 360;
    const got = { ...mean, MeanRahu: mean.Rahu, TrueRahu: tru.Rahu, Ascendant: asc };
    for (const k of Object.keys(tol)) {
      const e = dArc(got[k], r.lahiri[k]);
      assert(e < tol[k], `[PLANET] JD ${r.jd} ${k}: Δ${e.toFixed(1)}″ (< ${tol[k]}″)`);
    }
    assert(dArc(tru.Ketu, (tru.Rahu + 180) % 360) < 1e-6, `[PLANET] JD ${r.jd} Ketu opposite true Rahu`);
  }

  // 6. Muhurta: Rikta tithi rule now matches real tithi names
  const business = MUHURTA_TYPES.find(a => a.id === 'business');
  const property = MUHURTA_TYPES.find(a => a.id === 'property');
  for (const act of [business, property]) {
    for (const n of ['Chaturthi', 'Navami', 'Chaturdashi', 'Amavasya']) {
      assert(isTithiProhibited(act, n), `[MUHURTA] ${act.id}: ${n} is prohibited`);
    }
    assert(!isTithiProhibited(act, 'Panchami'), `[MUHURTA] ${act.id}: Panchami is allowed`);
  }
  assert(RIKTA_TITHI_NUMBERS.join(',') === '4,9,14,19,24,29', '[MUHURTA] Rikta tithi numbers 4/9/14 of both pakshas');
  const scan = findMuhurtas('business', '2026-12-01', 31, 28.6139, 77.209, 5.5);
  const riktaDays = scan.results.filter(r => /Chaturthi|Navami|Chaturdashi/.test(r.tithi));
  assert(riktaDays.length >= 4, `[MUHURTA] December 2026 has ${riktaDays.length} Rikta sunrise-tithi days`);
  assert(riktaDays.every(r => r.tithiProhibited && r.score <= 75), '[MUHURTA] every Rikta day is flagged and penalised for business');
  assert(scan.results[0].date === '2026-12-01' && scan.results[30].date === '2026-12-31', '[MUHURTA] day iteration is timezone-safe');
  assert(scan.results.every(r => r.auspiciousSlots.every(s => !s.time.includes('NaN'))), '[MUHURTA] slot times well-formed');

  // 7. Timezones (IANA history via Intl)
  assert(tzOffsetForLocal('Asia/Kolkata', 1943, 5, 1, 10, 0) === 6.5, '[TZ] India war time 1943: UTC+6:30');
  assert(tzOffsetForLocal('Asia/Kolkata', 1950, 5, 1, 10, 0) === 5.5, '[TZ] India 1950: UTC+5:30');
  assert(tzOffsetForLocal('America/New_York', 1990, 7, 4, 10, 0) === -4, '[TZ] New York July 1990 EDT');
  assert(tzOffsetForLocal('America/New_York', 1990, 1, 4, 10, 0) === -5, '[TZ] New York January 1990 EST');
  assert(tzOffsetForLocal('Europe/London', 1970, 1, 15, 12, 0) === 1, '[TZ] London 1970 British Standard Time UTC+1');
  assert(tzOffsetForLocal('Europe/London', 2026, 12, 15, 12, 0) === 0, '[TZ] London December 2026 GMT');
  assert(tzOffsetForLocal('America/New_York', 2026, 11, 1, 1, 30) === -4, '[TZ] ambiguous fall-back time takes the earlier (DST) offset');
  assert(resolveUtcOffset(5.75, 2020, 1, 1) === 5.75 && resolveUtcOffset('Asia/Kathmandu', 2020, 1, 1) === 5.75, '[TZ] numeric & IANA resolution (Nepal +5:45)');

  // 8. Places
  const ny = await resolvePlace('New York');
  assert(ny && ny.tzName === 'America/New_York', `[PLACE] "New York" -> ${ny?.name}`);
  const kashi = await resolvePlace('Kashi');
  assert(kashi && /Varanasi/.test(kashi.name), `[PLACE] "Kashi" -> ${kashi?.name}`);
  const hyd = await resolvePlace('Hyderabad');
  assert(hyd && /Telangana/.test(hyd.name), `[PLACE] "Hyderabad" -> ${hyd?.name}`);
  const hydPk = await searchWorldPlaces('Hyderabad, Pakistan', 1);
  assert(hydPk[0]?.tzName === 'Asia/Karachi', '[PLACE] "Hyderabad, Pakistan" -> Asia/Karachi');
  const zur = await searchWorldPlaces('Zurich', 1);
  assert(zur[0]?.tzName === 'Europe/Zurich', `[PLACE] accent-insensitive "Zurich" -> ${zur[0]?.name}`);
  assert(placeOffset(ny, '1990-07-04', '10:00') === -4, '[PLACE] placeOffset honours DST at birth date');

  // 9. Kundali: seconds preserved, node option
  const k0 = generateKundali('1990-07-04', '10:00:00', 40.7128, -74.006, -4);
  const k30 = generateKundali('1990-07-04', '10:00:30', 40.7128, -74.006, -4);
  const m0 = k0.planets.find(p => p.name === 'Moon').longitude;
  const m30 = k30.planets.find(p => p.name === 'Moon').longitude;
  assert(m30 - m0 > 0.002 && m30 - m0 < 0.006, `[KUNDALI] birth-time seconds preserved (Moon moves ${((m30 - m0) * 3600).toFixed(1)}″ in 30 s)`);
  const kt = generateKundali('1990-07-04', '10:00', 40.7128, -74.006, -4, 'LAHIRI', { nodeType: 'true' });
  const rm = k0.planets.find(p => p.name === 'Rahu').longitude, rt = kt.planets.find(p => p.name === 'Rahu').longitude;
  assert(kt.birthDetails.nodeType === 'true' && dArc(rm, rt) > 60, `[KUNDALI] true node option differs from mean (${(dArc(rm, rt) / 60).toFixed(1)}′)`);
  const jdNY = dateToJD(1990, 7, 4, 14, 0, 0);
  assert(Math.abs(getSiderealLongitudes(jdNY).Moon - m0) < 1e-9, '[KUNDALI] kundali JD conversion matches UT');

  return { suite, passed, total };
}
