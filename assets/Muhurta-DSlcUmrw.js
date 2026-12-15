import{c as $}from"./panchang-CT-Pp2FR.js";import{I as A,r as S,a as T}from"./places-B54QsgYS.js";import"./ephemeris-BqciDyko.js";import"./timezone-Cfmp7niT.js";import"./index-BtxnULE2.js";const m=[{id:"vivah",name:"Vivah (Marriage)",nameHi:"विवाह मुहूर्त",icon:"💍",favorableNakshatras:["Rohini","Mrigashira","Magha","Uttara Phalguni","Hasta","Swati","Anuradha","Moola","Uttara Ashadha","Uttara Bhadrapada","Revati"],prohibitedTithis:["Chaturthi","Chaturdashi","Amavasya","Navami"],favorableDays:["Monday","Wednesday","Thursday","Friday"],advice:"Ensure Jupiter and Venus are not combust (Tara Asta). Avoid Bhadra and Rahu Kaal."},{id:"griha_pravesh",name:"Griha Pravesh (Housewarming)",nameHi:"गृह प्रवेश मुहूर्त",icon:"🏡",favorableNakshatras:["Rohini","Mrigashira","Uttara Phalguni","Chitra","Anuradha","Uttara Ashadha","Uttara Bhadrapada","Revati"],prohibitedTithis:["Amavasya","Purnima","Chaturthi","Navami","Chaturdashi"],favorableDays:["Monday","Wednesday","Thursday","Friday"],advice:"Perform Vastu Shanti and Navagraha Homa prior to entering the new sanctum."},{id:"business",name:"Business Launch (Vyapar Aarambh)",nameHi:"व्यापार आरम्भ मुहूर्त",icon:"💼",favorableNakshatras:["Ashwini","Pushya","Hasta","Chitra","Anuradha","Revati","Shravana"],prohibitedTithis:["Chaturthi","Navami","Chaturdashi","Amavasya"],favorableDays:["Wednesday","Thursday","Friday"],advice:"Initiate paperwork during Labh or Amrit Choghadiya. Keep Kuber or Sri Yantra in reception."},{id:"vehicle",name:"Vehicle Purchase (Vahan Kharid)",nameHi:"वाहन क्रय मुहूर्त",icon:"🚗",favorableNakshatras:["Ashwini","Rohini","Punarvasu","Pushya","Hasta","Swati","Shravana"],prohibitedTithis:["Amavasya","Chaturthi","Navami","Chaturdashi"],favorableDays:["Monday","Wednesday","Thursday","Friday","Sunday"],advice:"Avoid Saturday for personal vehicles unless specifically advised. Draw Swastik with vermillion."},{id:"property",name:"Property Purchase (Bhoomi / Makan)",nameHi:"सम्पत्ति क्रय मुहूर्त",icon:"🏢",favorableNakshatras:["Mrigashira","Punarvasu","Magha","Ashlesha","Visakha","Moola","Revati"],prohibitedTithis:["Amavasya","Chaturthi","Navami","Chaturdashi"],favorableDays:["Thursday","Friday"],advice:"Verify registry during Shubh or Char Choghadiya under strong Mars and Saturn support."},{id:"namkaran",name:"Namkaran (Naming Ceremony)",nameHi:"नामकरण संस्कार",icon:"👶",favorableNakshatras:["Ashwini","Rohini","Mrigashira","Punarvasu","Pushya","Hasta","Chitra","Anuradha","Shravana","Dhanishta","Shatabhisha","Uttara Bhadrapada","Revati"],prohibitedTithis:["Chaturthi","Navami","Chaturdashi","Amavasya"],favorableDays:["Monday","Wednesday","Thursday","Friday"],advice:"Usually solemnized on 11th, 12th, or 101st day after infant birth."}];function H(e,i){const o=typeof i=="string"?i:i==null?void 0:i.name;return e.prohibitedTithis.includes(o)}function M(e,i){const[o,h,r]=e.split("-").map(Number);return new Date(Date.UTC(o,h-1,r+i,12)).toISOString().slice(0,10)}const y=(e,i)=>e&&i&&e.startHour<i.end&&i.start<e.endHour;function C(e,i,o=7,h=28.6139,r=77.209,p=5.5){const n=m.find(d=>d.id===e)||m[0],u=[],a=/^\d{4}-\d{2}-\d{2}$/.test(String(i))?i:new Date(i).toISOString().slice(0,10);for(let d=0;d<o;d++){const g=M(a,d),t=$(g,h,r,p),x=t.nakshatra.name,b=t.weekday,w=n.favorableNakshatras.includes(x),f=H(n,t.tithi),k=n.favorableDays.includes(b);let s=50;w&&(s+=30),k&&(s+=15),f&&(s-=40),t.yoga.nature==="Auspicious"&&(s+=10),t.karana.nature==="Movable"&&(s+=5),s=Math.max(10,Math.min(100,s));const c=t.periods,v=[];c.abhijit&&!y({startHour:c.abhijit.start,endHour:c.abhijit.end},c.rahuKaal)&&v.push({name:"Abhijit Muhurta (Vijay)",time:t.muhurtas.abhijit,type:"Best"}),t.choghadiya.day.forEach(l=>{if(l.quality==="Best"||l.quality==="Good"){if(y(l,c.rahuKaal)||y(l,c.yamaganda))return;v.push({name:`${l.name} Choghadiya (${l.nameHi})`,time:l.time,type:l.quality})}}),u.push({date:g,weekday:t.weekday,weekdayHi:t.weekdayHi,tithi:`${t.tithi.paksha} ${t.tithi.name} (${t.tithi.nameHi}), till ${t.tithi.endTime}`,nakshatra:`${t.nakshatra.name} (${t.nakshatra.nameHi}), till ${t.nakshatra.endTime}`,tithiProhibited:f,score:s,status:s>=75?"Highly Auspicious (अत्यंत शुभ)":s>=50?"Moderate (मध्यम)":"Inauspicious (वर्ज्य)",color:s>=75?"#10B981":s>=50?"#F59E0B":"#EF4444",sunrise:t.sunrise,sunset:t.sunset,rahuKaal:t.muhurtas.rahuKaal,auspiciousSlots:v,advice:n.advice})}return{activity:n,results:u}}function B(e){let i="vivah";const o=new Date;let h=new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().split("T")[0],r={...A[0],tzName:"Asia/Kolkata"};function p(){var u;const n=C(i,h,7,r.lat,r.lon,r.tzName||r.tz);e.innerHTML=`
      <div class="muhurta-page">
        <!-- Page Header -->
        <div style="margin-bottom: var(--space-6);">
          <h2 style="font-size: var(--text-3xl); font-weight: 800; background: var(--gradient-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            ✨ Auspicious Muhurta Finder (शुभ मुहूर्त)
          </h2>
          <p style="color: var(--text-secondary); font-size: var(--text-sm);">
            Identify divine cosmic windows for life milestones with Tithi, Nakshatra, and Choghadiya alignment.
          </p>
        </div>

        <!-- Activity Selection Tabs -->
        <div style="display: flex; gap: var(--space-2); flex-wrap: wrap; margin-bottom: var(--space-6);">
          ${m.map(a=>`
            <button class="btn ${a.id===i?"btn-primary":"btn-secondary"} muhurta-act-btn" data-act="${a.id}" style="font-size: var(--text-xs);">
              ${a.icon} ${a.name}
            </button>
          `).join("")}
        </div>

        <!-- Settings Bar -->
        <div class="glass-card" style="margin-bottom: var(--space-8); padding: var(--space-4);">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);">
            <div>
              <strong style="color: var(--gold-400);">${n.activity.name} (${n.activity.nameHi})</strong>
              <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">${n.activity.advice}</div>
            </div>
            <div style="display: flex; align-items: center; gap: var(--space-2); flex-wrap: wrap;">
              <label style="font-size: var(--text-xs); color: var(--text-secondary);">City:</label>
              <input type="text" id="m-place-input" list="m-places-list" class="form-input" value="${r.name.replace(/"/g,"&quot;")}" style="width: 200px; padding: 4px 10px; font-size: 12px;" autocomplete="off" />
              ${S("m-places-list")}
              <label style="font-size: var(--text-xs); color: var(--text-secondary);">Start From:</label>
              <input type="date" id="m-start-date" class="form-input" value="${h}" style="width: auto; padding: 4px 10px; font-size: 12px;" />
            </div>
          </div>
        </div>

        <!-- 7-Day Muhurta Cards -->
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          ${n.results.map(a=>`
            <div class="glass-card" style="border-left: 4px solid ${a.color};">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-3); margin-bottom: var(--space-3);">
                <div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: var(--text-lg); font-weight: 800; color: #FFF;">${a.date}</span>
                    <span style="font-size: var(--text-sm); color: var(--gold-400); font-weight: 600;">(${a.weekday} - ${a.weekdayHi})</span>
                    <span style="font-size: 11px; padding: 2px 8px; border-radius: 9999px; background: ${a.color}22; color: ${a.color}; font-weight: 700; border: 1px solid ${a.color};">
                      ${a.status}
                    </span>
                  </div>
                  <div style="font-size: 11px; color: var(--text-tertiary); margin-top: 2px;">Sunrise ${a.sunrise} &bull; Sunset ${a.sunset}${a.tithiProhibited?' &bull; <span style="color:#EF4444;">Tithi not recommended for this activity</span>':""}</div>
                  <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-top: 4px;">
                    Tithi: <strong style="color: var(--text-primary);">${a.tithi}</strong> &bull; Nakshatra: <strong style="color: var(--text-primary);">${a.nakshatra}</strong>
                  </div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: var(--text-xl); font-weight: 900; color: ${a.color};">${a.score}%</div>
                  <div style="font-size: 10px; color: var(--text-tertiary);">Auspicious Score</div>
                </div>
              </div>

              <!-- Recommended Time Slots -->
              <div style="border-top: 1px solid var(--border-secondary); padding-top: var(--space-3); margin-top: var(--space-2);">
                <div style="font-size: 11px; font-weight: 700; color: var(--gold-400); margin-bottom: 6px;">
                  Recommended Auspicious Windows for this date:
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                  ${a.auspiciousSlots.map(d=>`
                    <div style="padding: 4px 10px; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: 6px; font-size: 11px;">
                      <span style="color: #10B981; font-weight: 600;">${d.name}:</span>
                      <span style="font-family: monospace; color: #E2E8F0; margin-left: 4px;">${d.time}</span>
                    </div>
                  `).join("")}
                </div>
                <div style="margin-top: 6px; font-size: 10px; color: #EF4444;">
                  Avoid Rahu Kaal: <strong>${a.rahuKaal}</strong>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `,e.querySelectorAll(".muhurta-act-btn").forEach(a=>{a.addEventListener("click",()=>{i=a.getAttribute("data-act"),p()})}),T(document.getElementById("m-place-input"),document.getElementById("m-places-list"),a=>{a.name!==r.name&&(r=a,p())}),(u=document.getElementById("m-start-date"))==null||u.addEventListener("change",a=>{h=a.target.value,p()})}p()}export{B as renderMuhurtaPage};
