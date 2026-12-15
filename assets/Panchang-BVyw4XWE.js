import{c as d}from"./panchang-CT-Pp2FR.js";import{I as p,r as c,a as g}from"./places-B54QsgYS.js";import{f as v}from"./timezone-Cfmp7niT.js";import"./ephemeris-BqciDyko.js";import"./index-BtxnULE2.js";function h(o){const n=new Date;let i=new Date(n.getTime()-n.getTimezoneOffset()*6e4).toISOString().split("T")[0],e={...p[0],tzName:"Asia/Kolkata"};function s(){var r;const a=d(i,e.lat,e.lon,e.tzName||e.tz);o.innerHTML=`
      <div class="panchang-page">
        <!-- Header & Controls -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-6);">
          <div>
            <h2 style="font-size: var(--text-3xl); font-weight: 800; background: var(--gradient-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
              📅 Daily Vedic Panchang & Choghadiya
            </h2>
            <p style="color: var(--text-secondary); font-size: var(--text-sm);">
              5 limbs at sunrise with end times, auspicious Muhurtas, Rahu Kaal, Choghadiya and 24 planetary Horas for any city.
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-3); flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--gold-400);">City:</label>
              <input type="text" id="panchang-place-input" list="panchang-indian-places" class="form-input" 
                     value="${e.name.replace(/"/g,"&quot;")}" style="width: 220px; padding: 6px 12px; font-size: 12px;" autocomplete="off" />
              ${c("panchang-indian-places")}
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--gold-400);">Date:</label>
              <input type="date" id="panchang-date-input" class="form-input" value="${i}" style="width: auto; padding: 6px 12px; font-size: 12px;" />
            </div>
          </div>
        </div>

        <!-- City coordinates badge -->
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: var(--space-6); font-size: 11px; color: var(--text-tertiary);">
          <span>📍 <strong>${e.name}</strong></span>
          <span>&bull;</span>
          <span>Lat: ${Math.abs(e.lat).toFixed(2)}°${e.lat>=0?"N":"S"}, Lon: ${Math.abs(e.lon).toFixed(2)}°${e.lon>=0?"E":"W"}</span>
          <span>&bull;</span>
          <span>${e.tzName?e.tzName+" ":""}UTC${v(a.utcOffset)}</span>
          <span>&bull;</span>
          <span>Limbs at sunrise; times are local</span>
        </div>

        <!-- The 5 Limbs (Pancha-Anga) Cards -->
        <div class="grid-4" style="margin-bottom: var(--space-8);">
          <!-- Tithi -->
          <div class="glass-card" style="text-align: center;">
            <div style="font-size: var(--text-xs); color: var(--text-tertiary); text-transform: uppercase;">1. Tithi (तिथि)</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--gold-400); margin: 6px 0;">
              ${a.tithi.name}
            </div>
            <div style="font-family: 'Noto Sans Devanagari'; font-size: var(--text-base); color: var(--text-secondary);">
              ${a.tithi.nameHi}
            </div>
            <div style="font-size: 11px; color: var(--gold-300); margin-top: 6px;">
              ${a.tithi.paksha} Paksha &bull; till ${a.tithi.endTime}
            </div>
            ${a.tithi.sequence.length>1?`<div style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px;">then ${a.tithi.sequence.slice(1).map(t=>`${t.name}${t.endHour<24+a.sunriseHour?" till "+t.endTime:""}`).join(", then ")}</div>`:""}
          </div>

          <!-- Nakshatra -->
          <div class="glass-card" style="text-align: center;">
            <div style="font-size: var(--text-xs); color: var(--text-tertiary); text-transform: uppercase;">2. Nakshatra (नक्षत्र)</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--gold-400); margin: 6px 0;">
              ${a.nakshatra.name}
            </div>
            <div style="font-family: 'Noto Sans Devanagari'; font-size: var(--text-base); color: var(--text-secondary);">
              ${a.nakshatra.nameHi}
            </div>
            <div style="font-size: 11px; color: var(--gold-300); margin-top: 6px;">
              Lord: ${a.nakshatra.lord} &bull; till ${a.nakshatra.endTime}
            </div>
            ${a.nakshatra.sequence.length>1?`<div style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px;">then ${a.nakshatra.sequence.slice(1).map(t=>`${t.name}${t.endHour<24+a.sunriseHour?" till "+t.endTime:""}`).join(", then ")}</div>`:""}
          </div>

          <!-- Yoga -->
          <div class="glass-card" style="text-align: center;">
            <div style="font-size: var(--text-xs); color: var(--text-tertiary); text-transform: uppercase;">3. Yoga (योग)</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--gold-400); margin: 6px 0;">
              ${a.yoga.name}
            </div>
            <div style="font-family: 'Noto Sans Devanagari'; font-size: var(--text-base); color: var(--text-secondary);">
              ${a.yoga.nameHi}
            </div>
            <div style="font-size: 11px; color: ${a.yoga.nature==="Auspicious"?"#10B981":"#EF4444"}; margin-top: 6px; font-weight: 600;">
              ${a.yoga.nature} &bull; till ${a.yoga.endTime}
            </div>
            ${a.yoga.sequence.length>1?`<div style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px;">then ${a.yoga.sequence.slice(1).map(t=>`${t.name}${t.endHour<24+a.sunriseHour?" till "+t.endTime:""}`).join(", then ")}</div>`:""}
          </div>

          <!-- Karana & Vaara -->
          <div class="glass-card" style="text-align: center;">
            <div style="font-size: var(--text-xs); color: var(--text-tertiary); text-transform: uppercase;">4. Karana & 5. Vaara</div>
            <div style="font-size: var(--text-xl); font-weight: 800; color: var(--gold-400); margin: 6px 0;">
              ${a.karana.name}
            </div>
            <div style="font-size: 11px; color: var(--text-secondary);">
              ${a.karana.nameHi} (${a.karana.nature}) &bull; till ${a.karana.endTime}
            </div>
            ${a.karana.sequence.length>1?`<div style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px;">then ${a.karana.sequence.slice(1).map(t=>`${t.name}${t.endHour<24+a.sunriseHour?" till "+t.endTime:""}`).join(", then ")}</div>`:""}
            <div style="font-size: 11px; color: var(--gold-300); margin-top: 6px; font-weight: 600;">
              Vaara: ${a.weekday} (${a.weekdayHi})
            </div>
          </div>
        </div>

        <!-- Timings Section (Sun, Auspicious, Inauspicious) -->
        <div class="grid-3" style="margin-bottom: var(--space-8);">
          <!-- Solar Times -->
          <div class="glass-card">
            <h3 class="card-title"><span>☀️ Solar Cycles (${e.name.split(",")[0]})</span></h3>
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(255,255,255,0.02); border-radius: 6px;">
                <span style="color: var(--text-secondary);">Sunrise (सूर्योदय)</span>
                <strong style="color: #F59E0B;">${a.sunrise}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(255,255,255,0.02); border-radius: 6px;">
                <span style="color: var(--text-secondary);">Sunset (सूर्यास्त)</span>
                <strong style="color: #F59E0B;">${a.sunset}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(255,255,255,0.02); border-radius: 6px;">
                <span style="color: var(--text-secondary);">Moonrise (चंद्रोदय)</span>
                <strong style="color: #CBD5E1;">${a.moonrise}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(255,255,255,0.02); border-radius: 6px;">
                <span style="color: var(--text-secondary);">Moonset (चंद्रास्त)</span>
                <strong style="color: #CBD5E1;">${a.moonset}</strong>
              </div>
            </div>
          </div>

          <!-- Auspicious Muhurtas -->
          <div class="glass-card">
            <h3 class="card-title"><span style="color: #10B981;">✨ Auspicious Slots</span></h3>
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(16,185,129,0.05); border-radius: 6px;">
                <span style="color: #10B981;">Abhijit Muhurta</span>
                <strong>${a.muhurtas.abhijit}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(16,185,129,0.05); border-radius: 6px;">
                <span style="color: #10B981;">Brahma Muhurta</span>
                <strong>${a.muhurtas.brahma}</strong>
              </div>
            </div>
          </div>

          <!-- Inauspicious Periods -->
          <div class="glass-card">
            <h3 class="card-title"><span style="color: #EF4444;">⚠️ Inauspicious Kaal</span></h3>
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(239,68,68,0.05); border-radius: 6px;">
                <span style="color: #EF4444;">Rahu Kaal</span>
                <strong>${a.muhurtas.rahuKaal}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(239,68,68,0.05); border-radius: 6px;">
                <span style="color: #EF4444;">Yamaganda</span>
                <strong>${a.muhurtas.yamaganda}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 8px; background: rgba(239,68,68,0.05); border-radius: 6px;">
                <span style="color: #EF4444;">Gulika Kaal</span>
                <strong>${a.muhurtas.gulika}</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Choghadiya Section -->
        <div class="glass-card" style="margin-bottom: var(--space-8);">
          <h3 class="card-title"><span>⏳ Choghadiya Timings (Day & Night)</span></h3>
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-4);">
            Amrit, Shubh & Labh are best for auspicious beginnings. Char is suitable for travel. Rog, Kaal & Udveg are inauspicious.
          </p>

          <div class="grid-2">
            <!-- Day Choghadiya -->
            <div>
              <div style="font-weight: 700; color: var(--gold-400); margin-bottom: 8px; font-size: var(--text-sm);">
                ☀️ Day Choghadiya (दिन का चौघड़िया)
              </div>
              <div style="display: flex; flex-direction: column; gap: 6px;">
                ${a.choghadiya.day.map(t=>`
                  <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(255,255,255,0.02); border-radius: 6px; border-left: 3px solid ${t.status==="Auspicious"?"#10B981":t.status==="Moderate"?"#F59E0B":"#EF4444"};">
                    <div>
                      <strong>${t.name} (${t.nameHi})</strong>
                      <span style="font-size: 11px; margin-left: 6px; color: ${t.status==="Auspicious"?"#10B981":t.status==="Moderate"?"#F59E0B":"#EF4444"}; font-weight: 600;">
                        ${t.status}
                      </span>
                    </div>
                    <div style="font-family: monospace; font-size: 12px; color: var(--text-secondary);">${t.time}</div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- Night Choghadiya -->
            <div>
              <div style="font-weight: 700; color: var(--purple-300); margin-bottom: 8px; font-size: var(--text-sm);">
                🌙 Night Choghadiya (रात का चौघड़िया)
              </div>
              <div style="display: flex; flex-direction: column; gap: 6px;">
                ${a.choghadiya.night.map(t=>`
                  <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(255,255,255,0.02); border-radius: 6px; border-left: 3px solid ${t.status==="Auspicious"?"#10B981":t.status==="Moderate"?"#F59E0B":"#EF4444"};">
                    <div>
                      <strong>${t.name} (${t.nameHi})</strong>
                      <span style="font-size: 11px; margin-left: 6px; color: ${t.status==="Auspicious"?"#10B981":t.status==="Moderate"?"#F59E0B":"#EF4444"}; font-weight: 600;">
                        ${t.status}
                      </span>
                    </div>
                    <div style="font-family: monospace; font-size: 12px; color: var(--text-secondary);">${t.time}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <!-- 24 Planetary Horas -->
        <div class="glass-card">
          <h3 class="card-title"><span>🪐 24 Planetary Horas (होरा चक्र)</span></h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px;">
            ${a.horas.map(t=>`
              <div style="padding: 8px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-secondary); border-radius: 6px; text-align: center;">
                <div style="font-size: 10px; color: var(--text-tertiary);">Hora ${t.hour}</div>
                <div style="font-weight: 700; color: ${t.nature==="Benefic"?"#10B981":"var(--gold-400)"}; font-size: 12px;">
                  ${t.lord}
                </div>
                <div style="font-size: 10px; color: var(--text-secondary); margin-top: 2px;">${t.time}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `,(r=document.getElementById("panchang-date-input"))==null||r.addEventListener("change",t=>{i=t.target.value,s()});const l=document.getElementById("panchang-place-input");g(l,document.getElementById("panchang-indian-places"),t=>{t.name!==e.name&&(e=t,s())})}s()}export{h as renderPanchangPage};
