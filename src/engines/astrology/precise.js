/**
 * AstroVedam - Precise astronomy core (astronomy-engine, MIT).
 *
 * Supplies arcsecond-class apparent geocentric longitudes, the osculating
 * (true) lunar node, nutation, apparent sidereal time / true obliquity, and
 * refraction-corrected rise/set times. Verified against Swiss Ephemeris 2.10
 * (see tests/regression/accuracy_v2.test.js): planets typically < 5″, Moon < 8″,
 * true node < 12″, sunrise < 1 min.
 *
 * All `jd` arguments are Julian Days in UT (the app's convention).
 */
import * as A from 'astronomy-engine';

const BODY = {
  Sun: A.Body.Sun,
  Moon: A.Body.Moon,
  Mercury: A.Body.Mercury,
  Venus: A.Body.Venus,
  Mars: A.Body.Mars,
  Jupiter: A.Body.Jupiter,
  Saturn: A.Body.Saturn
};

const norm360 = (d) => ((d % 360) + 360) % 360;

/** JD (UT) -> astronomy-engine AstroTime */
export function jdToTime(jd) {
  return A.MakeTime(jd - 2451545.0);
}

/** AstroTime / Date -> JD (UT) */
export function timeToJD(t) {
  if (t instanceof Date) return t.getTime() / 86400000 + 2440587.5;
  return t.ut + 2451545.0;
}

/** Apparent geocentric tropical longitude (true ecliptic & equinox of date), degrees. */
export function tropicalLongitude(name, jd) {
  const t = jdToTime(jd);
  if (name === 'Sun') return norm360(A.SunPosition(t).elon);
  if (name === 'Moon') return norm360(A.Ecliptic(A.GeoMoon(t)).elon);
  const body = BODY[name];
  if (!body) throw new Error('Unknown body ' + name);
  return norm360(A.Ecliptic(A.GeoVector(body, t, true)).elon);
}

/** Osculating (true) lunar ascending node, true ecliptic of date, degrees. */
export function trueNodeLongitude(jd) {
  const t = jdToTime(jd);
  const s = A.GeoMoonState(t);
  const rot = A.Rotation_EQJ_ECT(t);
  const r = A.RotateVector(rot, new A.Vector(s.x, s.y, s.z, t));
  const v = A.RotateVector(rot, new A.Vector(s.vx, s.vy, s.vz, t));
  const hx = r.y * v.z - r.z * v.y;
  const hy = r.z * v.x - r.x * v.z;
  return norm360(Math.atan2(hx, -hy) * 180 / Math.PI);
}

/** Nutation in longitude (degrees), true obliquity (deg), mean obliquity (deg), TT JD. */
export function earthTilt(jd) {
  const t = jdToTime(jd);
  const e = A.e_tilt(t);
  return { dpsi: e.dpsi / 3600, tobl: e.tobl, mobl: e.mobl, jdTT: t.tt + 2451545.0 };
}

/** Greenwich apparent sidereal time in degrees. */
export function gastDegrees(jd) {
  return norm360(A.SiderealTime(jdToTime(jd)) * 15);
}

/**
 * Next rise (direction=+1) or set (direction=-1) of Sun/Moon after jdStart,
 * within `limitDays`. Uses standard refraction & the body's upper limb
 * (the Drik/USNO convention). Returns JD (UT) or null (polar day/night).
 */
export function searchRiseSet(name, latitude, longitude, direction, jdStart, limitDays = 1, elevation = 0) {
  const obs = new A.Observer(latitude, longitude, elevation);
  const ev = A.SearchRiseSet(name === 'Moon' ? A.Body.Moon : A.Body.Sun, obs, direction, jdToTime(jdStart), limitDays);
  return ev ? timeToJD(ev) : null;
}
