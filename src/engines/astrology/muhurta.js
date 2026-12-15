/**
 * AstroVeda - Auspicious Muhurta Engine
 * Calculates auspicious dates and time windows for major Sanatan life events:
 * Vivah, Griha Pravesh, Business Launch, Vehicle Purchase, Property, Namkaran.
 */

import { calculateDailyPanchang } from './panchang.js';

export const MUHURTA_TYPES = [
  {
    id: 'vivah',
    name: 'Vivah (Marriage)',
    nameHi: 'विवाह मुहूर्त',
    icon: '💍',
    favorableNakshatras: ['Rohini', 'Mrigashira', 'Magha', 'Uttara Phalguni', 'Hasta', 'Swati', 'Anuradha', 'Moola', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Revati'],
    prohibitedTithis: ['Chaturthi', 'Chaturdashi', 'Amavasya', 'Navami'],
    favorableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    advice: 'Ensure Jupiter and Venus are not combust (Tara Asta). Avoid Bhadra and Rahu Kaal.'
  },
  {
    id: 'griha_pravesh',
    name: 'Griha Pravesh (Housewarming)',
    nameHi: 'गृह प्रवेश मुहूर्त',
    icon: '🏡',
    favorableNakshatras: ['Rohini', 'Mrigashira', 'Uttara Phalguni', 'Chitra', 'Anuradha', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Revati'],
    prohibitedTithis: ['Amavasya', 'Purnima', 'Chaturthi', 'Navami', 'Chaturdashi'],
    favorableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    advice: 'Perform Vastu Shanti and Navagraha Homa prior to entering the new sanctum.'
  },
  {
    id: 'business',
    name: 'Business Launch (Vyapar Aarambh)',
    nameHi: 'व्यापार आरम्भ मुहूर्त',
    icon: '💼',
    favorableNakshatras: ['Ashwini', 'Pushya', 'Hasta', 'Chitra', 'Anuradha', 'Revati', 'Shravana'],
    prohibitedTithis: ['Chaturthi', 'Navami', 'Chaturdashi', 'Amavasya'], // Rikta tithis (4, 9, 14) + Amavasya
    favorableDays: ['Wednesday', 'Thursday', 'Friday'],
    advice: 'Initiate paperwork during Labh or Amrit Choghadiya. Keep Kuber or Sri Yantra in reception.'
  },
  {
    id: 'vehicle',
    name: 'Vehicle Purchase (Vahan Kharid)',
    nameHi: 'वाहन क्रय मुहूर्त',
    icon: '🚗',
    favorableNakshatras: ['Ashwini', 'Rohini', 'Punarvasu', 'Pushya', 'Hasta', 'Swati', 'Shravana'],
    prohibitedTithis: ['Amavasya', 'Chaturthi', 'Navami', 'Chaturdashi'],
    favorableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Sunday'],
    advice: 'Avoid Saturday for personal vehicles unless specifically advised. Draw Swastik with vermillion.'
  },
  {
    id: 'property',
    name: 'Property Purchase (Bhoomi / Makan)',
    nameHi: 'सम्पत्ति क्रय मुहूर्त',
    icon: '🏢',
    favorableNakshatras: ['Mrigashira', 'Punarvasu', 'Magha', 'Ashlesha', 'Visakha', 'Moola', 'Revati'],
    prohibitedTithis: ['Amavasya', 'Chaturthi', 'Navami', 'Chaturdashi'], // Amavasya + Rikta tithis (4, 9, 14)
    favorableDays: ['Thursday', 'Friday'],
    advice: 'Verify registry during Shubh or Char Choghadiya under strong Mars and Saturn support.'
  },
  {
    id: 'namkaran',
    name: 'Namkaran (Naming Ceremony)',
    nameHi: 'नामकरण संस्कार',
    icon: '👶',
    favorableNakshatras: ['Ashwini', 'Rohini', 'Mrigashira', 'Punarvasu', 'Pushya', 'Hasta', 'Chitra', 'Anuradha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Uttara Bhadrapada', 'Revati'],
    prohibitedTithis: ['Chaturthi', 'Navami', 'Chaturdashi', 'Amavasya'],
    favorableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    advice: 'Usually solemnized on 11th, 12th, or 101st day after infant birth.'
  }
];

/** Rikta (empty) tithis: Chaturthi, Navami, Chaturdashi of both pakshas (tithi numbers 1-30). */
export const RIKTA_TITHI_NUMBERS = [4, 9, 14, 19, 24, 29];

/** True if the tithi (name or {name}) is prohibited for the activity. */
export function isTithiProhibited(activity, tithi) {
  const name = typeof tithi === 'string' ? tithi : tithi?.name;
  return activity.prohibitedTithis.includes(name);
}

function addDaysISO(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n, 12));
  return dt.toISOString().slice(0, 10);
}

const overlaps = (a, b) => a && b && a.startHour < b.end && b.start < a.endHour;

export function findMuhurtas(activityId, startDateStr, daysToCheck = 7, lat = 28.6139, lon = 77.2090, tz = 5.5) {
  const activity = MUHURTA_TYPES.find(a => a.id === activityId) || MUHURTA_TYPES[0];
  const results = [];
  const startISO = /^\d{4}-\d{2}-\d{2}$/.test(String(startDateStr)) ? startDateStr : new Date(startDateStr).toISOString().slice(0, 10);

  for (let i = 0; i < daysToCheck; i++) {
    const dateStr = addDaysISO(startISO, i);

    // Udaya (sunrise) tithi/nakshatra, timings from the true local sunrise/sunset
    const panchang = calculateDailyPanchang(dateStr, lat, lon, tz);

    const nakName = panchang.nakshatra.name;
    const weekday = panchang.weekday;

    const isNakFav = activity.favorableNakshatras.includes(nakName);
    const isTithiBad = isTithiProhibited(activity, panchang.tithi);
    const isDayFav = activity.favorableDays.includes(weekday);

    let score = 50;
    if (isNakFav) score += 30;
    if (isDayFav) score += 15;
    if (isTithiBad) score -= 40;
    if (panchang.yoga.nature === 'Auspicious') score += 10;
    if (panchang.karana.nature === 'Movable') score += 5;

    score = Math.max(10, Math.min(100, score));

    // Auspicious windows of the day, skipping any part that falls in Rahu Kaal / Yamaganda
    const P = panchang.periods;
    const auspiciousSlots = [];
    if (P.abhijit && !overlaps({ startHour: P.abhijit.start, endHour: P.abhijit.end }, P.rahuKaal)) {
      auspiciousSlots.push({ name: 'Abhijit Muhurta (Vijay)', time: panchang.muhurtas.abhijit, type: 'Best' });
    }
    panchang.choghadiya.day.forEach(ch => {
      if (ch.quality === 'Best' || ch.quality === 'Good') {
        if (overlaps(ch, P.rahuKaal) || overlaps(ch, P.yamaganda)) return;
        auspiciousSlots.push({
          name: `${ch.name} Choghadiya (${ch.nameHi})`,
          time: ch.time,
          type: ch.quality
        });
      }
    });

    results.push({
      date: dateStr,
      weekday: panchang.weekday,
      weekdayHi: panchang.weekdayHi,
      tithi: `${panchang.tithi.paksha} ${panchang.tithi.name} (${panchang.tithi.nameHi}), till ${panchang.tithi.endTime}`,
      nakshatra: `${panchang.nakshatra.name} (${panchang.nakshatra.nameHi}), till ${panchang.nakshatra.endTime}`,
      tithiProhibited: isTithiBad,
      score,
      status: score >= 75 ? 'Highly Auspicious (अत्यंत शुभ)' : (score >= 50 ? 'Moderate (मध्यम)' : 'Inauspicious (वर्ज्य)'),
      color: score >= 75 ? '#10B981' : (score >= 50 ? '#F59E0B' : '#EF4444'),
      sunrise: panchang.sunrise,
      sunset: panchang.sunset,
      rahuKaal: panchang.muhurtas.rahuKaal,
      auspiciousSlots,
      advice: activity.advice
    });
  }

  return {
    activity,
    results
  };
}
