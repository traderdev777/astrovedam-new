const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./jspdf.es.min-B5SnA9-0.js","./index-BtxnULE2.js","./index-CFPN4POS.css"])))=>i.map(i=>d[i]);
import{g as Be,a as Ce,b as me}from"./kundali-CLRLL2jc.js";import{g as ze,a as Ne,b as Le,c as Pe,d as Ie,e as Re,f as Te,G as ue,R as ve,Y as he,L as Gt,h as $t,i as Ht,j as L,P as ct,D as be,k as ye,C as xe,l as fe,M as $e,m as Me,n as ke,o as Oe,p as je,q as Ve,r as Ge,s as He}from"./predictionTranslations-CG2qEZue.js";import{a as Ke}from"./dosha-DUZcbvg0.js";import{_ as De,s as ot}from"./index-BtxnULE2.js";import{r as _e,a as Ue,p as qe,t as Ye}from"./places-B54QsgYS.js";import{c as Je}from"./panchang-CT-Pp2FR.js";import{c as Ze,g as Qe}from"./dasha-BMkl5xc_.js";import{g as We,a as Xe}from"./calculator-LsduIAIA.js";import{R as Ae}from"./ephemeris-BqciDyko.js";import{e as B}from"./escapeHtml-6fqo2KgN.js";import"./timezone-Cfmp7niT.js";function ta(o,l,g={}){const d=typeof l=="string"?document.getElementById(l):l;if(!d)return;const n=g.theme==="print"||g.theme==="light"||g.isPrint,K=o.houses||{},t={1:{rashi:[240,52],planets:[240,136],anchor:"middle"},2:{rashi:[125,34],planets:[125,75],anchor:"middle"},3:{rashi:[34,125],planets:[75,125],anchor:"middle"},4:{rashi:[52,240],planets:[136,240],anchor:"middle"},5:{rashi:[34,355],planets:[75,355],anchor:"middle"},6:{rashi:[125,446],planets:[125,405],anchor:"middle"},7:{rashi:[240,428],planets:[240,344],anchor:"middle"},8:{rashi:[355,446],planets:[355,405],anchor:"middle"},9:{rashi:[446,355],planets:[405,355],anchor:"middle"},10:{rashi:[428,240],planets:[344,240],anchor:"middle"},11:{rashi:[446,125],planets:[405,125],anchor:"middle"},12:{rashi:[355,34],planets:[355,75],anchor:"middle"}},p=n?{Su:"#C2410C",Mo:"#1E3A8A",Ma:"#B91C1C",Me:"#047857",Ju:"#92400E",Ve:"#BE185D",Sa:"#0F172A",Ra:"#4338CA",Ke:"#6D28D9",As:"#B45309",default:"#0F172A"}:{Su:"#F59E0B",Mo:"#93C5FD",Ma:"#EF4444",Me:"#10B981",Ju:"#FBBF24",Ve:"#F472B6",Sa:"#CBD5E1",Ra:"#C084FC",Ke:"#A78BFA",As:"#DAA520",default:"#F5C842"},j=i=>{if(!i)return"";const f=String(i).match(/^(\d+)°/);return f?`${f[1]}°`:""};let F="";for(let i=1;i<=12;i++){const f=K[i]||{rashi:i,planets:[]},m=t[i],T=f.rashi;let M=[...f.planets||[]];i===1&&!M.some(_=>_.abbr==="As")&&M.unshift({abbr:"As",degree:"",isRetrograde:!1});let P="";const V=M.length;if(V>0){const _=V===1?0:V===2?20:V===3?18:15,q=V>3?"13":V>2?"15":"17",E=V>2?"10":"11.5";M.forEach((h,$)=>{const gt=m.planets[1]+($-(V-1)/2)*_,rt=p[h.abbr]||p.default,z=h.isRetrograde?'<tspan fill="#DC2626" font-weight="900">®</tspan>':"",c=j(h.degree);P+=`
          <text x="${m.planets[0]}" y="${gt+5}" 
                font-family="'Inter', -apple-system, sans-serif" 
                font-size="${q}" 
                font-weight="800" 
                fill="${rt}" 
                text-anchor="${m.anchor}"
                style="paint-order: stroke fill; stroke: ${n?"#FFFFFF":"#0B0B1E"}; stroke-width: 3.5px; stroke-linejoin: round;">
            ${h.abbr}${z}${c?` <tspan font-size="${E}" font-weight="700" fill="${n?"#334155":"#CBD5E1"}">${c}</tspan>`:""}
          </text>
        `})}const et=n?"#9A3412":"#FBBF24";F+=`
      <!-- House ${i} -->
      <g class="chart-house" data-house="${i}">
        <!-- Large High-Contrast Rashi Number -->
        <text x="${m.rashi[0]}" y="${m.rashi[1]+6}" 
              font-family="'Outfit', 'Inter', sans-serif" 
              font-size="19" 
              font-weight="900" 
              fill="${et}" 
              text-anchor="middle"
              style="paint-order: stroke fill; stroke: ${n?"#FFFFFF":"#0B0B1E"}; stroke-width: 4px; stroke-linejoin: round;">
          ${T}
        </text>
        ${P}
      </g>
    `}const A=n?"#FFFDF8":"url(#chartBgGrad)",u=n?"#9A3412":"url(#goldBorderGrad)",v=n?"#B45309":"url(#goldBorderGrad)",R=`
    <svg viewBox="0 0 480 480" width="100%" height="100%" class="vedic-chart-svg" style="display: block; margin: 0 auto; max-width: 440px; ${n?"box-shadow: 0 4px 15px rgba(180,83,9,0.12); border-radius: 6px;":"filter: drop-shadow(0 4px 20px rgba(0,0,0,0.5));"}">
      <defs>
        ${n?"":`
        <linearGradient id="chartBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0E0E2A" />
          <stop offset="50%" stop-color="#141438" />
          <stop offset="100%" stop-color="#0A0A1F" />
        </linearGradient>
        <linearGradient id="goldBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5C842" />
          <stop offset="50%" stop-color="#DAA520" />
          <stop offset="100%" stop-color="#B8860B" />
        </linearGradient>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#DAA520" stop-opacity="0.12" />
          <stop offset="100%" stop-color="#DAA520" stop-opacity="0" />
        </radialGradient>
        `}
      </defs>

      <!-- Background -->
      <rect width="480" height="480" fill="${A}" rx="6" />

      <!-- Outer Frame -->
      <rect x="6" y="6" width="468" height="468" fill="none" stroke="${u}" stroke-width="3" rx="4" />
      <rect x="12" y="12" width="456" height="456" fill="none" stroke="${v}" stroke-width="1.2" stroke-opacity="0.5" />

      <!-- Classical North Indian Diamond Dividing Lines -->
      <!-- Diagonals -->
      <line x1="12" y1="12" x2="468" y2="468" stroke="${v}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="468" y1="12" x2="12" y2="468" stroke="${v}" stroke-width="2.5" stroke-linecap="round" />

      <!-- Central Diamond -->
      <polygon points="240,12 468,240 240,468 12,240" fill="none" stroke="${v}" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Center Glow / Subtle Om -->
      <text x="240" y="258" font-family="'Noto Sans Devanagari', 'Outfit', sans-serif" font-size="56" fill="${n?"#9A3412":"#DAA520"}" fill-opacity="${n?"0.08":"0.12"}" text-anchor="middle" font-weight="900">
        ॐ
      </text>

      <!-- Houses, Planets & Rashi Numbers -->
      ${F}
    </svg>
  `;d.innerHTML=R}function ea(o,l,g={}){const d=typeof l=="string"?document.getElementById(l):l;if(!d)return;const n=g.theme==="print"||g.theme==="light"||g.isPrint,K=o.houses||{},t=o.lagnaRashi,e={12:{x:10,y:10},1:{x:125,y:10},2:{x:240,y:10},3:{x:355,y:10},4:{x:355,y:125},5:{x:355,y:240},6:{x:355,y:355},7:{x:240,y:355},8:{x:125,y:355},9:{x:10,y:355},10:{x:10,y:240},11:{x:10,y:125}},r={1:"Aries (1)",2:"Taurus (2)",3:"Gemini (3)",4:"Cancer (4)",5:"Leo (5)",6:"Virgo (6)",7:"Libra (7)",8:"Scorpio (8)",9:"Sagit (9)",10:"Capri (10)",11:"Aquar (11)",12:"Pisces (12)"},F=n?{Su:"#C2410C",Mo:"#1E3A8A",Ma:"#B91C1C",Me:"#047857",Ju:"#92400E",Ve:"#BE185D",Sa:"#0F172A",Ra:"#4338CA",Ke:"#6D28D9",As:"#B45309",default:"#0F172A"}:{Su:"#F59E0B",Mo:"#93C5FD",Ma:"#EF4444",Me:"#10B981",Ju:"#FBBF24",Ve:"#F472B6",Sa:"#CBD5E1",Ra:"#C084FC",Ke:"#A78BFA",As:"#DAA520",default:"#F5C842"},A=i=>{if(!i)return"";const f=String(i).match(/^(\d+)°/);return f?`${f[1]}°`:""},u={};for(let i=1;i<=12;i++)u[i]=[];for(let i=1;i<=12;i++){const f=K[i];if(f&&f.rashi){const m=f.rashi;(f.planets||[]).forEach(T=>u[m].push(T))}}let v="";for(let i=1;i<=12;i++){const f=e[i],m=i===t,T=u[i]||[];let M="";const P=T.length,V=P>3?15:18,et=P>3?"13":"15";T.forEach((E,h)=>{const $=f.y+38+h*V,gt=F[E.abbr]||F.default,rt=E.isRetrograde?'<tspan fill="#DC2626" font-weight="900">®</tspan>':"",z=A(E.degree);M+=`
        <text x="${f.x+12}" y="${$}" 
              font-family="'Inter', sans-serif" 
              font-size="${et}" 
              font-weight="800" 
              fill="${gt}"
              style="paint-order: stroke fill; stroke: ${n?"#FFFFFF":"#0B0B1E"}; stroke-width: 3px;">
          ${E.abbr}${rt}${z?` <tspan font-size="11" font-weight="700" fill="${n?"#334155":"#CBD5E1"}">${z}</tspan>`:""}
        </text>
      `});const _=n?m?"#FEF3C7":"#FFFFFF":m?"rgba(218, 165, 32, 0.15)":"rgba(255, 255, 255, 0.02)",q=n?"#B45309":m?"#DAA520":"rgba(218, 165, 32, 0.3)";v+=`
      <!-- Box for Sign ${i} -->
      <g class="south-chart-box" data-rashi="${i}">
        <rect x="${f.x}" y="${f.y}" width="115" height="115" 
              fill="${_}" stroke="${q}" stroke-width="${m?"2.5":"1.5"}" rx="3" />
        <text x="${f.x+8}" y="${f.y+16}" 
              font-family="'Outfit', sans-serif" font-size="12" font-weight="800" 
              fill="${n?"#78350F":"#DAA520"}">
          ${r[i]}
        </text>
        ${m?`
          <text x="${f.x+105}" y="${f.y+16}" 
                font-family="'Inter', sans-serif" font-size="12" font-weight="900" 
                fill="#B45309" text-anchor="end"
                style="paint-order: stroke fill; stroke: #FFFFFF; stroke-width: 2px;">
            LAGNA
          </text>
        `:""}
        ${M}
      </g>
    `}const tt=n?"#FFFDF8":"#0A0A1F",x=n?"#9A3412":"#DAA520",R=`
    <svg viewBox="0 0 480 480" width="100%" height="100%" class="vedic-chart-svg" style="display: block; margin: 0 auto; max-width: 440px; ${n?"box-shadow: 0 4px 15px rgba(180,83,9,0.12);":"filter: drop-shadow(0 4px 20px rgba(0,0,0,0.5));"}">
      <rect width="480" height="480" fill="${tt}" rx="6" />
      <rect x="6" y="6" width="468" height="468" fill="none" stroke="${x}" stroke-width="2.5" rx="4" />

      <!-- Center Box -->
      <rect x="125" y="125" width="230" height="230" 
            fill="${n?"#FFFBEB":"rgba(218,165,32,0.05)"}" 
            stroke="${x}" stroke-width="2" />
      <text x="240" y="235" font-family="'Outfit', sans-serif" font-size="20" font-weight="900" fill="${n?"#9A3412":"#DAA520"}" text-anchor="middle">
        SOUTH INDIAN
      </text>
      <text x="240" y="260" font-family="'Inter', sans-serif" font-size="13" font-weight="700" fill="${n?"#78350F":"#94A3B8"}" text-anchor="middle">
        Fixed Zodiac Kundali
      </text>

      ${v}
    </svg>
  `;d.innerHTML=R}function Kt(o,l,g="north",d={}){g==="south"?ea(o,l,d):ta(o,l,d)}function aa(o,l,g,d,n={},K="hi"){var kt,ft,Dt,At,wt,Ft,Et,St,Bt,Ct,zt,Nt,Lt,Pt,It,Rt,Tt,Mt,Vt,Ot,jt,D,nt,ht,xt,qt,Yt,Jt,Zt,Qt,Wt,Xt,te,ee,ae,se,ie,ne,oe,re,le,de,pe;const t=["en","hi","kn","mr","te"].includes(K)?K:"hi",e=Ge(t),r=fe[t]||fe.en,p=ze(o,t),j=$e[t]||$e.hi,F=xe[t]||xe.hi,A=be[t]||be.en,u=ye[t]||ye.en,v=o.planets.find(s=>s.name==="Moon"),tt=Ne(v.nakshatra,v.pada,t),x=Je(n.date||"1995-10-24",((kt=o.birthDetails)==null?void 0:kt.latitude)??25.3176,((ft=o.birthDetails)==null?void 0:ft.longitude)??82.9739,((Dt=o.birthDetails)==null?void 0:Dt.timezone)??5.5,{time:n.time||((At=o.birthDetails)==null?void 0:At.time)}),R=Le(o,n),i={...R,attributes:Pe(R.attributes,t,o.lagna.rashiName)},f=Ie(o,n);Re(o,n);const m=Te(o,n),T=(n.name||"Seeker").trim()||"Seeker",M=n.date||"1995-10-24",P=n.time||"10:30",V=n.city||"New Delhi, Delhi",et=(n.phone||"").trim(),_=!!et,q=Ze(v.longitude,M),E=Qe(q),h=We(T,M,n.phone||""),$=_?Xe(et,h.mulank.number,h.bhagyank.number):null,gt={en:"Not Provided (Optional)",hi:"उपलब्ध नहीं (ऐच्छिक)",kn:"ತಿಳಿಸಿಲ್ಲ (ಐಚ್ಛಿಕ)",mr:"दिलेले नाही (ऐच्छಿಕ)",te:"తెలిಯజేయలేదు (ఐచ్ఛికం)"},rt={en:"Not Specified",hi:"निर्दिष्ट नहीं",kn:"ತಿಳಿಸಿಲ್ಲ",mr:"नमूद नाही",te:"తెలిಯజేಯలేదు"},z=B(T),c=n.fatherName?n.fatherName.trim():rt[t]||"Not Specified",y=B(c),G=n.motherName?n.motherName.trim():rt[t]||"Not Specified",at=B(G),Q=B(V),lt=B(M),mt=B(P),dt=B(et),st=_?dt:B(gt[t]),N=((wt=ue[o.lagna.rashiName])==null?void 0:wt[t])||ue.Sagittarius[t],ut=((Ft=ve[o.lagna.lord])==null?void 0:Ft[t])||ve.Jupiter[t],pt=((Et=he[o.lagna.lord])==null?void 0:Et[t])||he.Jupiter[t],it=m.mantras.lagna.beejMantra||m.mantras.lagna.mantra,bt=m.mantras.bhagya.beejMantra||m.mantras.bhagya.mantra,vt=((St=Gt[v.rashi])==null?void 0:St[t])||v.rashiName,H=((Bt=Gt[o.lagna.rashi])==null?void 0:Bt[t])||o.lagna.rashiName,Y={en:{tithi:"Tithi:",yoga:"Yoga:",karana:"Karana:",vara:"Vara (Day):",sunrise:"Sunrise:",ritu:"Ritu (Season):"},hi:{tithi:"तिथि:",yoga:"योग:",karana:"करण:",vara:"वार (दिन):",sunrise:"सूर्योदय:",ritu:"ऋतु:"},kn:{tithi:"ತಿಥಿ:",yoga:"ಯೋಗ:",karana:"ಕರಣ:",vara:"ವಾರ (ದಿನ):",sunrise:"ಸೂರ್ಯೋದಯ:",ritu:"ಋತು:"},mr:{tithi:"तिथी:",yoga:"योग:",karana:"करण:",vara:"वार (दिवस):",sunrise:"सूर्योदय:",ritu:"ऋतू:"},te:{tithi:"తిథి:",yoga:"యోగం:",karana:"కరణం:",vara:"వారం (రోజు):",sunrise:"సూర్యోదయం:",ritu:"ఋతువు:"}}[t]||{tithi:"Tithi:",yoga:"Yoga:",karana:"Karana:",vara:"Vara (Day):",sunrise:"Sunrise:",ritu:"Ritu (Season):"},a={en:"Sharad (Autumn)",hi:"शरद ऋतु",kn:"ಶರದ್ ಋತು",mr:"शरद ऋतू",te:"శరద్ ఋతువు"}[t]||"Sharad",k={en:{d1:`D-1 Lagna Chart (Ascendant - ${H})`,d9:"D-9 Navamsha Chart (Subtle Destiny)"},hi:{d1:`डी-१ लग्न कुण्डली (${H})`,d9:"डी-९ नवांश कुण्डली (सूक्ष्म भाग्य)"},kn:{d1:`ಡಿ-೧ ಲಗ್ನ ಕುಂಡಲಿ (${H})`,d9:"ಡಿ-೯ ನವಾಂಶ ಕುಂಡಲಿ (ಸೂಕ್ಷ್ಮ ಭಾಗ್ಯ)"},mr:{d1:`डी-१ लग्न कुंडली (${H})`,d9:"डी-९ नवांश कुंडली (सूक्ष्म भाग्य)"},te:{d1:`డి-1 లగ్న కుండలి (${H})`,d9:"డి-9 నవాంశ కుండలి (సూక్ష్మ భాగ్యం)"}}[t]||{d1:`D-1 Lagna Chart (Ascendant - ${H})`,d9:"D-9 Navamsha Chart (Subtle Destiny)"},O={en:{mulank:"Mulank (Birth / Driver Number):",bhagyank:"Bhagyank (Destiny / Conductor):",chaldean:"Chaldean Namank (Name Vibration):",compound:"Compound:",pythagorean:"Pythagorean Expression:",soulUrge:"Soul Urge:",loShuTitle:"3x3 Sacred Lo Shu Magic Square",newSimTitle:"Golden Recommendation for New SIM / Mobile Connection:"},hi:{mulank:"मूलांक (जन्म अंक):",bhagyank:"भाग्यांक (जीवन अंक):",chaldean:"खाल्डियन नामांक (नाम शक्ति):",compound:"संयुक्तांक:",pythagorean:"पाइथागोरियन अभिव्यक्ति अंक:",soulUrge:"आत्म प्रेरणा अंक:",loShuTitle:"३x३ पवित्र लो-शू महायंत्र चक्र",newSimTitle:"नवीन सिम / मोबाइल कनेक्शन हेतु स्वर्ण अनुशंसा:"},kn:{mulank:"ಮೂಲ್ಯಾಂಕ (ಜನ್ಮ ಸಂಖ್ಯೆ):",bhagyank:"ಭಾಗ್ಯಾಂಕ (ಜೀವನ ಸಂಖ್ಯೆ):",chaldean:"ಚಾಲ್ಡಿಯನ್ ನಾಮಾಂಕ (ನಾಮ ಶಕ್ತಿ):",compound:"ಸಂಯುಕ್ತ ಮೊತ್ತ:",pythagorean:"ಪೈಥಾಗೋರಿಯನ್ ಅಭಿವ್ಯಕ್ತಿ ಸಂಖ್ಯೆ:",soulUrge:"ಆತ್ಮ ಪ್ರೇರಣೆ ಸಂಖ್ಯೆ:",loShuTitle:"೩x೩ ಪವಿತ್ರ ಲೋ-ಶೂ ಚಕ್ರ",newSimTitle:"ನೂತನ ಸಿಮ್ / ಮೊಬೈಲ್ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಸುವರ್ಣ ಶಿಫಾರಸು:"},mr:{mulank:"मूलांक (जन्म अंक):",bhagyank:"भाग्यांक (जीवन अंक):",chaldean:"चाल्डियन नामांक (नाव शक्ती):",compound:"संयुक्त बेरीज:",pythagorean:"पायथागोरियन अभिव्यक्ती अंक:",soulUrge:"आत्म प्रेरणा अंक:",loShuTitle:"३x३ पवित्र लो-शू महायंत्र चक्र",newSimTitle:"नवीन सिम / मोबाइल कनेक्शनसाठी सुवर्ण शिफारस:"},te:{mulank:"మూలాంకం (జన్మ సంఖ్య):",bhagyank:"భాగ్యాంకం (జీవన సంఖ్య):",chaldean:"చాల్డియన్ నామాంకం (పేరు శక్తి):",compound:"సంయుక్త మొత్తం:",pythagorean:"పైథాగోరియన్ వ్యక్తీకరణ సంఖ్య:",soulUrge:"ఆత్మ ప్రేరణ సంఖ్య:",loShuTitle:"3x3 పవిత్ర లో-షూ చక్రం",newSimTitle:"కొత్త సిమ్ / మొబైల్ కనెక్షన్ కోసం సువర్ణ సిఫార్సు:"}}[t]||{mulank:"Mulank (Birth / Driver Number):",bhagyank:"Bhagyank (Destiny / Conductor):",chaldean:"Chaldean Namank (Name Vibration):",compound:"Compound:",pythagorean:"Pythagorean Expression:",soulUrge:"Soul Urge:",loShuTitle:"3x3 Sacred Lo Shu Magic Square",newSimTitle:"Golden Recommendation for New SIM / Mobile Connection:"},yt={en:["Q1 (Jan–Mar)","Q2 (Apr–Jun)","Q3 (Jul–Sep)","Q4 (Oct–Dec)"],hi:["प्रथम त्रैमास (जनवरी-मार्च)","द्वितीय त्रैमास (अप्रैल-जून)","तृतीय त्रैमास (जुलाई-सितंबर)","चतुर्थ त्रैमास (अक्टूबर-दिसंबर)"],kn:["ಮೊದಲ ತ್ರೈಮಾಸಿಕ (ಜನವರಿ-ಮಾರ್ಚ್)","ಎರಡನೇ ತ್ರೈಮಾಸಿಕ (ಏಪ್ರಿಲ್-ಜೂನ್)","ಮೂರನೇ ತ್ರೈಮಾಸಿಕ (ಜುಲೈ-ಸೆಪ್ಟೆಂಬರ್)","ನಾಲ್ಕನೇ ತ್ರೈಮಾಸಿಕ (ಅಕ್ಟೋಬರ್-ಡಿಸೆಂಬರ್)"],mr:["पहिली तिमाही (जानेवारी-मार्च)","दुसरी तिमाही (एप्रिल-जून)","तिसरी तिमाही (जुलै-सप्टेंबर)","चौथी तिमाही (ऑक्टोबर-डिसेंबर)"],te:["మొదటి త్రైమాసికం (జనవరి-మార్చి)","రెండవ త్రైమాసికం (ఏప్రిల్-జూన్)","మూడవ త్రైమాసికం (జూలై-సెప్టెంబర్)","నాల్గవ త్రైమాసికం (అక్టోబర్-డిసెంబర్)"]}[t]||["Q1 (Jan–Mar)","Q2 (Apr–Jun)","Q3 (Jul–Sep)","Q4 (Oct–Dec)"],J=(s,S)=>{let b='<span style="color: #94A3B8; font-size: 13px;">—</span>';return S>0&&(b=`<span style="color: #9A3412; font-weight: 900; font-size: 18px;">${String(s).repeat(Math.min(S,4))}</span>`),`
      <div style="border: 1.5px solid #D97706; padding: 8px; text-align: center; background: ${S>0?"#FEF3C7":"#FFFFFF"}; border-radius: 6px; min-height: 52px; display: flex; flex-direction: column; justify-content: center; position: relative;">
        <span style="position: absolute; top: 3px; left: 5px; font-size: 10.5px; color: #92400E; font-weight: 800;">${s}</span>
        ${b}
      </div>
    `};return`
    <div class="patrika-report-wrapper" id="printable-patrika">
      <!-- Print & Share Actions Bar (hidden when printing) -->
      <div class="no-print" style="background: rgba(218,165,32,0.12); border: 2px solid var(--gold-500); padding: 16px 22px; border-radius: var(--radius-lg); margin-bottom: var(--space-6); display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <strong style="color: var(--gold-400); font-size: 16px;">${e.meta.title}</strong>
            <div style="font-size: 12.5px; color: #CBD5E1; margin-top: 2px;">
              ${{kn:"ಮುದ್ರಿಸಬಹುದಾದ ಉನ್ನತ-ರೆಸಲ್ಯೂಶನ್ ಸ್ವರೂಪ • ಸ್ಪಷ್ಟ ಕುಂಡಲಿ ಚಕ್ರಗಳು ಮತ್ತು ಶುದ್ಧ ಕನ್ನಡ ಪಠ್ಯ",hi:"उच्च-रेजोल्यूशन मुद्रण योग्य प्रारूप • स्पष्ट कुंडली चक्र एवं प्रामाणिक हिंदी पाठ",mr:"उच्च दर्जाचे मुद्रण योग्य स्वरूप • स्पष्ट कुंडली चक्रे व अस्खलित मराठी मजकूर",te:"హై-డెఫినిషన్ ప్రింటబుల్ ఫార్మాట్ • స్పష్టమైన జాతక చక్రాలు & స్వచ్ఛమైన తెలుగు",en:"High-Definition 300DPI Printable & Sharable Format • Crystal-Clear Charts & Enhanced Typography"}[t]}
            </div>
          </div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button id="trigger-pdf-download-btn" class="btn btn-primary" style="padding: 9px 22px; font-weight: 800; font-size: 13.5px; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 15px rgba(218,165,32,0.4);">
              <span>📥</span> ${{kn:"ಪಿಡಿಎಫ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (ಕನ್ನಡ)",hi:"पीडीएफ डाउनलोड करें (हिंदी)",mr:"पीडीएफ डाउनलोड करा (मराठी)",te:"పిడిఎఫ్ డౌన్‌లోడ్ చేయండి (తెలుగు)",en:"Download PDF File (English)"}[t]}
            </button>
            <button id="trigger-pdf-print-btn" class="btn btn-secondary" style="padding: 9px 18px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;">
              <span>🖨️</span> ${{kn:"ಪ್ರಿಂಟ್ / ಪಿಡಿಎಫ್ ಉಳಿಸಿ",hi:"प्रिंट / सेव पीडीएफ",mr:"प्रिंट / सेव्ह पीडीएफ",te:"ప్రింట్ / సేవ్ పిడిఎఫ్",en:"Print / Save as PDF"}[t]}
            </button>
            <button id="trigger-whatsapp-share-btn" class="btn btn-secondary" style="padding: 9px 18px; font-weight: 700; border-color: #25D366; color: #25D366; display: inline-flex; align-items: center; gap: 6px;">
              <span>💬</span> ${{kn:"ವಾಟ್ಸಾಪ್",hi:"व्हाट्सएप",mr:"व्हॉट्सॲप",te:"వాట్సాప్",en:"WhatsApp"}[t]}
            </button>
            <button id="trigger-copy-link-btn" class="btn btn-secondary" style="padding: 9px 18px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;">
              <span>🔗</span> ${{kn:"ಲಿಂಕ್ ನಕಲಿಸಿ",hi:"लिंक कॉपी करें",mr:"लिंक कॉपी करा",te:"లింక్ కాపీ చేయండి",en:"Copy Link"}[t]}
            </button>
          </div>
        </div>

        <!-- Language Switcher Strip -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding-top: 8px; border-top: 1px dashed rgba(218,165,32,0.3); font-size: 13px;">
          <div style="color: var(--gold-400); font-weight: 700; display: flex; align-items: center; gap: 6px;">
            <span>🌐</span> <strong>${{kn:"ವರದಿ ಮತ್ತು ಪಿಡಿಎಫ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",hi:"रिपोर्ट एवं पीडीएफ भाषा चुनें:",mr:"अहवाल व पीडीएफ भाषा निवडा:",te:"రిపోర్ట్ & పిడిఎఫ్ భాషను ఎంచుకోండి:",en:"Choose Report & PDF Language:"}[t]}</strong>
          </div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button type="button" class="btn btn-xs patrika-lang-choice-btn ${t==="en"?"btn-primary":"btn-secondary"}" data-lang="en" style="padding: 4px 12px; font-weight: 800;">
              English
            </button>
            <button type="button" class="btn btn-xs patrika-lang-choice-btn ${t==="hi"?"btn-primary":"btn-secondary"}" data-lang="hi" style="padding: 4px 12px; font-weight: 800;">
              हिंदी (Hindi)
            </button>
            <button type="button" class="btn btn-xs patrika-lang-choice-btn ${t==="kn"?"btn-primary":"btn-secondary"}" data-lang="kn" style="padding: 4px 12px; font-weight: 800;">
              ಕನ್ನಡ (Kannada)
            </button>
            <button type="button" class="btn btn-xs patrika-lang-choice-btn ${t==="mr"?"btn-primary":"btn-secondary"}" data-lang="mr" style="padding: 4px 12px; font-weight: 800;">
              मराठी (Marathi)
            </button>
            <button type="button" class="btn btn-xs patrika-lang-choice-btn ${t==="te"?"btn-primary":"btn-secondary"}" data-lang="te" style="padding: 4px 12px; font-weight: 800;">
              తెలుగు (Telugu)
            </button>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 1: COVER & SACRED BIRTH PARTICULARS                -->
      <!-- ======================================================== -->
      <div class="patrika-page page-1">
        <div class="patrika-border">
          <div class="patrika-header">
            <div class="patrika-om">${e.meta.om}</div>
            <h1 class="patrika-title">${e.meta.title}</h1>
            <p class="patrika-subtitle">${e.meta.subtitle}</p>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s1}</span>
          </div>

          <table class="patrika-print-table" style="margin-bottom: 14px;">
            <tbody>
              <tr>
                <td style="width: 25%;"><strong>${e.fields.name}:</strong></td>
                <td style="width: 25%;"><strong style="color: #9A3412; font-size: 13.5px;">${z}</strong></td>
                <td style="width: 25%;"><strong>${e.fields.dob}:</strong></td>
                <td style="width: 25%;">${lt}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.tob}:</strong></td>
                <td>${mt} (24 Hr)</td>
                <td><strong>${e.fields.pob}:</strong></td>
                <td>${Q}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.father}:</strong></td>
                <td>${y}</td>
                <td><strong>${e.fields.mother}:</strong></td>
                <td>${at}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.phone}:</strong></td>
                <td>${_?`<strong style="color: #9A3412;">${st}</strong>`:`<span style="color: #64748B;">${st}</span>`}</td>
                <td><strong>${e.fields.coords}:</strong></td>
                <td>${o.birthDetails.latitude}°N, ${o.birthDetails.longitude}°E</td>
              </tr>
              <tr>
                <td><strong>${e.fields.ayanamsa}:</strong></td>
                <td>${o.birthDetails.ayanamsaValue}° (${((Ct=$t.ayanamsa[o.birthDetails.ayanamsaSystem])==null?void 0:Ct[t])||B(o.birthDetails.ayanamsaSystem)})</td>
                <td><strong>${e.fields.tz}:</strong></td>
                <td>UTC +${o.birthDetails.timezone}</td>
              </tr>
            </tbody>
          </table>

          <div style="padding: 12px 16px; background: rgba(218,165,32,0.08); border-left: 4px solid #DAA520; border-radius: 4px; margin-bottom: 14px; font-size: 12.5px; line-height: 1.6;">
            <div style="font-weight: 800; font-size: 13px; color: #9A3412; margin-bottom: 4px;">${e.sections.janamNaamTitle}</div>
            <div>
              <strong>${e.fields.nakshatra}:</strong> ${((zt=Ht[v.nakshatraName])==null?void 0:zt[t])||v.nakshatraName} &bull; 
              <strong>${e.fields.pada}:</strong> ${v.pada} &bull; 
              <strong>${e.fields.prescribedSyllable}:</strong> <strong style="color: #B45309; font-size: 15px;">${tt.syllable}</strong>
            </div>
            <div style="font-size: 11.5px; color: #475569; margin-top: 2px;">
              ${tt.explanation}
            </div>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s2}</span>
          </div>

          <div class="patrika-table-grid" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 14px;">
            <div class="p-cell"><span class="p-lbl">${e.fields.lagna}:</span><strong class="p-val">${H} (${o.lagna.degreeFormatted})</strong></div>
            <div class="p-cell"><span class="p-lbl">${e.fields.lagnaLord}:</span><strong class="p-val">${((Nt=L[o.lagna.lord])==null?void 0:Nt[t])||o.lagna.lord}</strong></div>
            <div class="p-cell"><span class="p-lbl">${e.fields.moonSign}:</span><strong class="p-val">${vt} (${v.degreeFormatted})</strong></div>
            <div class="p-cell"><span class="p-lbl">${e.fields.moonLord}:</span><strong class="p-val">${((Lt=L[Ae[v.rashi-1].lord])==null?void 0:Lt[t])||Ae[v.rashi-1].lord}</strong></div>
            <div class="p-cell"><span class="p-lbl">${e.fields.nakshatra}:</span><strong class="p-val">${((Pt=Ht[v.nakshatraName])==null?void 0:Pt[t])||v.nakshatraName} (${e.fields.pada} ${v.pada})</strong></div>
            <div class="p-cell"><span class="p-lbl">${e.fields.sunSign}:</span><strong class="p-val">${((It=Gt[o.planets.find(s=>s.name==="Sun").rashi])==null?void 0:It[t])||o.planets.find(s=>s.name==="Sun").rashiName}</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.tithi}</span><strong class="p-val">${((Rt=$t.tithis[x.tithi.name])==null?void 0:Rt[t])||x.tithi.name} (${((Tt=$t.pakshas[x.tithi.paksha])==null?void 0:Tt[t])||x.tithi.paksha})</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.yoga}</span><strong class="p-val">${((Mt=$t.yogas[x.yoga.name])==null?void 0:Mt[t])||x.yoga.name}</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.karana}</span><strong class="p-val">${((Vt=$t.karanas[x.karana.name])==null?void 0:Vt[t])||x.karana.name}</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.vara}</span><strong class="p-val">${((Ot=$t.weekdays[x.weekday])==null?void 0:Ot[t])||x.weekday}</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.sunrise}</span><strong class="p-val">${x.sunrise}</strong></div>
            <div class="p-cell"><span class="p-lbl">${Y.ritu}</span><strong class="p-val">${a}</strong></div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","1")} &bull; ${((jt=ct[t])==null?void 0:jt.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 2: CHARTS & PLANETARY LONGITUDES                    -->
      <!-- ======================================================== -->
      <div class="patrika-page page-2">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s3}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s3}</span>
          </div>

          <!-- Dual High-Resolution Kundali SVG Charts (Enlarged to 350px for Crisp Readability) -->
          <div style="display: flex; gap: 16px; justify-content: center; margin-bottom: 12px; flex-wrap: wrap;">
            <div style="flex: 1 1 350px; max-width: 350px; text-align: center;">
              <div style="font-weight: 800; font-size: 13.5px; color: #9A3412; margin-bottom: 6px;">
                ${k.d1}
              </div>
              <div id="print-lagna-chart" style="width: 350px; height: 350px; margin: 0 auto; background: #FFFDF8; border: 1.5px solid #D97706; border-radius: 8px; box-shadow: 0 4px 15px rgba(217,119,6,0.12);"></div>
            </div>

            <div style="flex: 1 1 350px; max-width: 350px; text-align: center;">
              <div style="font-weight: 800; font-size: 13.5px; color: #9A3412; margin-bottom: 6px;">
                ${k.d9}
              </div>
              <div id="print-navamsa-chart" style="width: 350px; height: 350px; margin: 0 auto; background: #FFFDF8; border: 1.5px solid #D97706; border-radius: 8px; box-shadow: 0 4px 15px rgba(217,119,6,0.12);"></div>
            </div>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s4}</span>
          </div>

          <table class="patrika-print-table" style="font-size: 12px;">
            <thead>
              <tr>
                <th>${e.fields.planet||"Planet"}</th>
                <th>${e.fields.sign||"Sign"}</th>
                <th>${e.fields.degree||"Degree"}</th>
                <th>${e.fields.nakshatra||"Nakshatra"}</th>
                <th>${e.fields.pada||"Pada"}</th>
                <th>${e.fields.house||"House"}</th>
                <th>${e.fields.status||"Dignity"}</th>
                <th>${e.fields.speed||"Speed"}</th>
              </tr>
            </thead>
            <tbody>
              ${o.planets.map(s=>{var I,W,X;const S=((I=L[s.name])==null?void 0:I[t])||s.name,b=((W=Gt[s.rashi])==null?void 0:W[t])||s.rashiName,w=((X=Ht[s.nakshatraName])==null?void 0:X[t])||s.nakshatraName,C=Me(s.name,s.rashi),U=e.dignities[C]||C,Z=s.isRetrograde?r.motionRetro||"ವಕ್ರ":r.motionDirect||"ಮಾರ್ಗಿ";return`
                  <tr>
                    <td><strong>${s.symbol} ${S}</strong> ${s.isRetrograde?'<span style="color: #DC2626; font-weight: 800;">(R)</span>':""}</td>
                    <td>${b}</td>
                    <td>${s.degreeFormatted}</td>
                    <td>${w}</td>
                    <td>${s.pada}</td>
                    <td><strong>${s.house}</strong></td>
                    <td><span style="color: ${C==="Exalted"||C==="Own"||C==="Moolatrikona"?"#16A34A":C==="Debilitated"||C==="Enemy"?"#DC2626":"#9A3412"}; font-weight: 700;">${U}</span></td>
                    <td>${Z}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","2")} &bull; ${((D=ct[t])==null?void 0:D.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 3: DASHA SYSTEM, YOGAS & DOSHAS                     -->
      <!-- ======================================================== -->
      <div class="patrika-page page-3">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s5}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s5}</span>
          </div>

          <div style="margin: 8px 0; padding: 12px; background: rgba(218,165,32,0.08); border-left: 4px solid #DAA520; font-size: 13px; line-height: 1.6;">
            <strong>${e.fields.activeDasha}:</strong> 
            ${E?`${((nt=L[E.mahaDasha])==null?void 0:nt[t])||E.mahaDasha} ${A.mahaDasha} - ${((ht=L[E.antarDasha])==null?void 0:ht[t])||E.antarDasha} ${A.antarDasha} (${A.until} ${E.antarEnd})`:A.activeCycle}
            &bull; <strong>${A.startingBalance}</strong> ${((xt=L[q.startingDashaLord])==null?void 0:xt[t])||q.startingDashaLord} (${q.balanceOfDasha} ${A.yrs})
          </div>

          <table class="patrika-print-table" style="margin-bottom: 12px; font-size: 12.5px;">
            <thead>
              <tr>
                <th>${A.dashaLord}</th>
                <th>${A.duration}</th>
                <th>${A.startDate}</th>
                <th>${A.endDate}</th>
                <th>${A.status}</th>
              </tr>
            </thead>
            <tbody>
              ${q.periods.slice(0,9).map(s=>{var b;const S=((b=L[s.lord])==null?void 0:b[t])||s.lord;return`
                  <tr style="${s.isActive?"background: #FEF3C7; font-weight: 800;":""}">
                    <td><strong>${S}</strong></td>
                    <td>${s.balanceYears} ${A.yrs}</td>
                    <td>${s.startDate}</td>
                    <td>${s.endDate}</td>
                    <td>${s.isActive?A.active:new Date(s.endDate)<new Date?A.elapsed:A.upcoming}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>

          <div class="patrika-section-title">
            <span>${e.sections.s6}</span>
          </div>
          <div style="margin-bottom: 10px;">
            ${g.slice(0,4).map(s=>{var U;const S=s.name.toLowerCase().replace(/[^a-z]/g,""),b=Object.keys(ke).find(Z=>{const I=Z.toLowerCase().replace(/[^a-z]/g,"");return I===S||I.includes(S)||S.includes(I)}),w=b&&((U=ke[b])==null?void 0:U[t])||{name:s.name,strength:s.strength,desc:s.description,remedy:s.remedy},C=r.enhancementLabel||"ಪರಿಹಾರ / ಶುಭ ಫಲ ವೃದ್ಧಿ:";return`
                <div style="margin-bottom: 8px; font-size: 12.5px; padding: 8px 12px; background: #F0FDF4; border-left: 4px solid #16A34A; border-radius: 4px; line-height: 1.5;">
                  <strong style="color: #15803D; font-size: 13px;">${w.name} &bull; ${w.strength}:</strong> 
                  <div style="color: #1E293B; margin-top: 2px;">${w.desc}</div>
                  <div style="font-size: 11.5px; color: #B45309; margin-top: 4px;"><strong>${C}</strong> ${w.remedy}</div>
                </div>
              `}).join("")}
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s7}</span>
          </div>
          <div>
            ${d.map(s=>{var ge;let S=null;const b=s.name.toLowerCase();b.includes("kaal sarp")||b.includes("कालसर्प")||b.includes("ಕಾಳಸರ್ಪ")||b.includes("కాలసర్ప")?S="Kaal Sarp Dosha":b.includes("manglik")||b.includes("kuja")||b.includes("मांगलिक")||b.includes("ಮಂಗಳ")||b.includes("కుజ")?S="Manglik Dosha (Kuja Dosha)":b.includes("shani")||b.includes("sade sati")||b.includes("शनि")||b.includes("ಶನಿ")||b.includes("శని")?S="Shani Influence (Sade Sati / Dhaiya)":b.includes("pitra")||b.includes("पितृ")||b.includes("ಪಿತೃ")||b.includes("పితృ")?S="Pitra Dosha":(b.includes("guru chandal")||b.includes("गुरु चांडाल")||b.includes("ಗುರು ಚಾಂಡಾಲ"))&&(S="Guru Chandal Dosha");let w=S?(ge=Oe[S])==null?void 0:ge[t]:null;w||(w={name:s.name,clearStatus:t==="kn"?"ದೋಷ ಮುಕ್ತ (ಇಲ್ಲ)":t==="hi"?"दोष मुक्त (अनुपस्थित)":"Clear / Not Present",clearImpact:s.impact,activeStatus:t==="kn"?"ಸಕ್ರಿಯ ಪ್ರಭಾವ":t==="hi"?"सक्रिय प्रभाव":"Active Intensity",activeImpact:s.impact,neutralizedStatus:t==="kn"?"ದೋಷ ಪರಿಹಾರಗೊಂಡಿದೆ":t==="hi"?"दोष शमित":"Neutralized",neutralizedImpact:s.impact});let C=w.name;s.name.includes("Anshik")&&t==="kn"?C=`ಆಂಶಿಕ ${C}`:s.name.includes("Poorna")&&t==="kn"?C=`ಪೂರ್ಣ ${C}`:s.name.includes("Anshik")&&t==="hi"?C=`आंशिक ${C}`:s.name.includes("Poorna")&&t==="hi"&&(C=`पूर्ण ${C}`);let U=w.clearStatus,Z=w.clearImpact,I="#15803D",W="#F8FAFC",X="#16A34A";s.id==="shani_influence"?s.valid===!1?(U=w.unavailableStatus||"Assessment Unavailable",Z=s.details||w.unavailableImpact,I="#64748B",W="#F8FAFC",X="#94A3B8"):s.present?s.cancelled?(U=w.neutralizedStatus,Z=w.neutralizedImpact,I="#B45309",W="#F8FAFC",X="#F59E0B"):s.isDhaiya?(U=w.activeDhaiyaStatus||"Active Dhaiya (Kantaka / Ashtama Shani)",Z=s.details||w.activeDhaiyaImpact,I="#B91C1C",W="#FEF2F2",X="#DC2626"):(U=w.activeStatus,Z=s.details||w.activeImpact,I="#B91C1C",W="#FEF2F2",X="#DC2626"):(U=w.clearStatus,Z=s.details||w.clearImpact,I="#15803D",W="#F8FAFC",X="#16A34A"):s.present&&(s.cancelled?(U=w.neutralizedStatus,Z=w.neutralizedImpact,I="#B45309",W="#F8FAFC",X="#F59E0B"):(U=w.activeStatus,Z=w.activeImpact,I="#B91C1C",W="#FEF2F2",X="#DC2626"));const Fe={en:"Transit assessment date",hi:"गोचर आकलन तिथि",kn:"ಗೋಚಾರ ಪರಿಶೀಲನಾ ದಿನಾಂಕ",mr:"गोचर मूल्यांकन तारीख",te:"గోచార పరిశీలన తేదీ"}[t]||"Transit assessment date",ce=s.assessmentDate||n.transitDate||n.assessmentDate||null,Ee=s.id==="shani_influence"&&s.valid!==!1&&ce?`<div style="font-size: 11px; color: #64748B; margin-top: 4px;"><strong>${Fe}:</strong> ${B(ce)}</div>`:"",Se=s.endingTimeline&&s.present?`<div style="font-size: 11px; color: #9A3412; margin-top: 3px; font-weight: 600;"><strong>⏳ ${t==="hi"?"समाप्ति / शमन अवधि":t==="kn"?"ಮುಕ್ತಾಯ / ಶಮನ ಅವಧಿ":"Ending / Relief Milestone"}:</strong> ${B(s.endingTimeline)}</div>`:"";return`
                <div style="margin-bottom: 8px; font-size: 12.5px; padding: 8px 12px; background: ${W}; border-left: 4px solid ${X}; border-radius: 4px; line-height: 1.5;">
                  <strong style="color: ${I}; font-size: 13px;">${C}:</strong> 
                  <span style="font-weight: 700; color: ${I};">${U}</span>
                  <div style="font-size: 12px; color: #334155; margin-top: 2px;">${Z}</div>
                  ${Se}
                  ${Ee}
                </div>
              `}).join("")}
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","3")} &bull; ${((qt=ct[t])==null?void 0:qt.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 4: GOOD/BAD ATTRIBUTES, CAREER & MARRIAGE TIMING    -->
      <!-- ======================================================== -->
      <div class="patrika-page page-4">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s8}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s8}</span>
          </div>

          <table class="patrika-print-table" style="margin-bottom: 12px; font-size: 12.5px;">
            <thead>
              <tr>
                <th style="width: 25%;">${u.category}</th>
                <th style="width: 40%; color: #16A34A;">${u.favorable}</th>
                <th style="width: 35%; color: #DC2626;">${u.inauspicious}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${e.fields.luckyNum}</strong></td>
                <td><strong style="color: #15803D;">${i.attributes.luckyNumbers.join(", ")}</strong></td>
                <td><span style="color: #DC2626;">${i.attributes.unluckyNumbers.join(", ")}</span> ${u.caution}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.luckyColor}</strong></td>
                <td><strong style="color: #15803D;">${i.attributes.luckyColors.join(", ")}</strong></td>
                <td><span style="color: #DC2626;">${i.attributes.unluckyColors.join(", ")}</span></td>
              </tr>
              <tr>
                <td><strong>${u.directions}</strong></td>
                <td>${i.attributes.favorableDirections.join(", ")}</td>
                <td>${i.attributes.unfavorableDirections.join(", ")}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.luckyDay}</strong></td>
                <td>${i.attributes.favorableDays.join(", ")}</td>
                <td>${i.attributes.unfavorableDays.join(", ")}</td>
              </tr>
              <tr>
                <td><strong>${u.lifeGem}</strong></td>
                <td><strong>${i.attributes.lifeGem}</strong></td>
                <td><span style="color: #DC2626; font-weight: 700;">${i.attributes.avoidGem}</span></td>
              </tr>
              <tr>
                <td><strong>${u.rudraksha}</strong></td>
                <td colspan="2"><strong>${i.attributes.rudraksha}</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="patrika-section-title">
            <span>${e.sections.s9}</span>
          </div>
          <div style="padding: 12px 16px; background: rgba(0,0,0,0.02); border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; margin-bottom: 12px; line-height: 1.6;">
            <div style="margin-bottom: 5px;"><strong>${u.orientation}</strong> ${F.orientationBusiness}</div>
            <div style="margin-bottom: 5px;"><strong>${u.primeFields}</strong> <strong style="color: #9A3412;">${F.primeFields}</strong></div>
            <div style="margin-bottom: 5px;"><strong>${u.secondaryDomains}</strong> ${F.secondaryDomains}</div>
            <div><strong>${u.professionalStyle}</strong> ${F.workStyle}</div>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s10}</span>
          </div>
          <div style="padding: 12px 16px; background: rgba(218,165,32,0.06); border: 1.5px solid #DAA520; border-radius: 6px; font-size: 12.5px; line-height: 1.6;">
            <div style="margin-bottom: 5px;"><strong>${u.nuptialAge}</strong> <strong style="color: #B45309; font-size: 13.5px;">${F.nuptialAge}</strong></div>
            <div style="margin-bottom: 5px;"><strong>${u.allianceDirections}</strong> ${F.directions}</div>
            <div style="margin-bottom: 5px;"><strong>${u.spouseProfile}</strong> ${F.spouseProfile}</div>
            <div style="margin-bottom: 5px;"><strong>${u.harmonyGuidance}</strong> ${F.matrimonialAdvice}</div>
            <div><strong>${u.rulingLordSign}</strong> ${((Yt=L[i.marriage.rulingLord])==null?void 0:Yt[t])||i.marriage.rulingLord} (${je(i.marriage.houseSign,t)})</div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","4")} &bull; ${((Jt=ct[t])==null?void 0:Jt.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 5: ADVANCED ASTRO SOLUTIONS & LIFE PREDICTIONS       -->
      <!-- ======================================================== -->
      <div class="patrika-page page-5">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s11}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s11}</span>
          </div>

          <div style="display: grid; grid-template-columns: 1fr; gap: 10px; margin-bottom: 12px;">
            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.healthVitality}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.health.constitution} &bull; <strong>${r.vulnerableLabel||"ಸೂಕ್ಷ್ಮ ಅಂಗಗಳು:"}</strong> ${p.health.vulnerableOrgans}</div>
              <div style="font-size: 12px; color: #15803D; margin-top: 3px;"><strong>${r.healthRemedy}</strong> ${p.health.ayurvedicAdvice}</div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.financialProsperity}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.wealth.dhanaYogas.join(" • ")}</div>
              <div style="font-size: 12px; color: #15803D; margin-top: 3px;"><strong>${r.assetClassesTiming}</strong> ${p.wealth.primeAssetClasses} (${p.wealth.financialTiming})</div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.karmicDebts}</strong>
              <div style="margin-top: 3px; color: #1E293B;">
                ${r.activeDebts} <strong>${f.activeDebtsCount}</strong> &bull; 
                ${f.activeDebtsCount>0?f.karmicDebts.filter(s=>s.detected).map(s=>Ve(s.title,t)).join(", "):r.noMajorDebts}
              </div>
              <div style="font-size: 12px; color: #B45309; margin-top: 3px;">
                ${r.defaultPitruRemedy}
              </div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.spiritualAlignment}</strong>
              <div style="font-size: 12px; color: #B45309; margin-top: 3px;"><strong>${r.sacredSadhana}</strong> ${p.spirituality.sadhana}</div>
            </div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","5")} &bull; ${((Zt=ct[t])==null?void 0:Zt.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 6: NUMEROLOGY & ADVANCED MOBILE BLUEPRINTS          -->
      <!-- ======================================================== -->
      <div class="patrika-page page-6">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s13}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s13}</span>
          </div>

          <div style="display: flex; gap: 16px; margin-bottom: 12px; flex-wrap: wrap;">
            <div style="flex: 1 1 280px;">
              <div class="patrika-table-grid" style="grid-template-columns: 1fr; gap: 6px; font-size: 12.5px;">
                <div class="p-cell"><span class="p-lbl">${O.mulank}</span><strong class="p-val" style="color: #9A3412; font-size: 14px;">${h.mulank.number} (${((Qt=L[h.mulank.planet])==null?void 0:Qt[t])||h.mulank.planet})</strong></div>
                <div class="p-cell"><span class="p-lbl">${O.bhagyank}</span><strong class="p-val" style="color: #9A3412; font-size: 14px;">${h.bhagyank.number} (${((Wt=L[h.bhagyank.planet])==null?void 0:Wt[t])||h.bhagyank.planet})</strong></div>
                <div class="p-cell"><span class="p-lbl">${O.chaldean}</span><strong class="p-val">${h.nameNumber.chaldeanSingle} (${O.compound} ${h.nameNumber.chaldeanCompound} - ${((Xt=L[h.nameNumber.chaldeanPlanet])==null?void 0:Xt[t])||h.nameNumber.chaldeanPlanet})</strong></div>
                <div class="p-cell"><span class="p-lbl">${O.pythagorean}</span><strong class="p-val">${h.nameNumber.pythagoreanExpression} (${O.soulUrge} ${h.nameNumber.soulUrge})</strong></div>
              </div>
            </div>
            <div style="flex: 1 1 280px; max-width: 320px; margin: 0 auto;">
              <div style="font-weight: 800; font-size: 13px; color: #9A3412; text-align: center; margin-bottom: 6px;">${O.loShuTitle}</div>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: #FEF3C7; padding: 10px; border-radius: 8px; border: 1.5px solid #D97706;">
                ${J(4,h.loShu.counts[4]||0)}
                ${J(9,h.loShu.counts[9]||0)}
                ${J(2,h.loShu.counts[2]||0)}
                ${J(3,h.loShu.counts[3]||0)}
                ${J(5,h.loShu.counts[5]||0)}
                ${J(7,h.loShu.counts[7]||0)}
                ${J(8,h.loShu.counts[8]||0)}
                ${J(1,h.loShu.counts[1]||0)}
                ${J(6,h.loShu.counts[6]||0)}
              </div>
            </div>
          </div>

          ${_&&$?`
          <div class="patrika-section-title">
            <span>${e.sections.s14}</span>
          </div>

          <div style="padding: 12px 16px; background: ${$.isSuitable?"rgba(22,163,74,0.06)":"rgba(220,38,38,0.06)"}; border: 1.5px solid ${$.isSuitable?"#16A34A":"#DC2626"}; border-radius: 8px; margin-bottom: 12px; font-size: 12.5px; line-height: 1.6;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
              <div><strong>${r.testedNumber}</strong> <code style="font-size: 15px; font-weight: 800; color: #0F172A;">${dt}</code></div>
              <div style="font-weight: 800; font-size: 12px; padding: 3px 10px; border-radius: 4px; background: ${$.isSuitable?"#DCFCE7":"#FEE2E2"}; color: ${$.isSuitable?"#15803D":"#B91C1C"}; border: 1px solid currentColor;">
                ${$.isSuitable?e.mobile.auspicious:e.mobile.inauspicious}
              </div>
            </div>
            <div style="margin-bottom: 4px;"><strong>${r.sumTotal}</strong> ${$.compoundSum} &bull; <strong>${r.singleRoot}</strong> ${$.singleNumber} (${((te=L[$.rulingPlanet])==null?void 0:te[t])||$.rulingPlanet}) &bull; <strong>${r.status}</strong> ${$.isSuitable?j.auspiciousStatus:j.inauspiciousStatus}</div>
            <div style="margin-bottom: 6px; color: ${$.isSuitable?"#15803D":"#B91C1C"}; font-weight: 600;">
              ${$.isSuitable?j.adviceSuitable:j.adviceUnsuitable}
            </div>
          </div>

          ${$.suggestions?`
            <div class="patrika-section-title">
              <span>${e.sections.s15}</span>
            </div>
            <div style="padding: 12px 16px; background: #FFFBEB; border: 1.5px solid #D97706; border-radius: 8px; font-size: 12.5px; line-height: 1.6;">
              <div style="font-weight: 800; color: #9A3412; font-size: 13.5px; margin-bottom: 6px;">
                ${O.newSimTitle}
              </div>
              <div style="margin-bottom: 5px;">
                <strong>${r.primeRoot}</strong> ${$.suggestions.primeSingle} (${((ee=L[$.suggestions.primeSinglePlanet])==null?void 0:ee[t])||$.suggestions.primeSinglePlanet}) &bull; <strong>${r.secondaryRoot}</strong> ${$.suggestions.secondarySingle} (${((ae=L[$.suggestions.secondarySinglePlanet])==null?void 0:ae[t])||$.suggestions.secondarySinglePlanet}) &bull; <strong>${r.royalCompounds}</strong> ${$.suggestions.recommendedCompounds.map(s=>s.compound).join(", ")}
              </div>
              <div style="margin-bottom: 6px;">
                <strong>${r.blueprintNumbers}</strong>
                <ul style="padding-left: 20px; margin-top: 3px; font-family: monospace; font-size: 13px; font-weight: 700; color: #0F172A;">
                  ${$.suggestions.sampleTemplates.map(s=>`<li>${s.pattern} (${s.category})</li>`).join("")}
                </ul>
              </div>
              <div style="font-size: 11.5px; color: #78350F;">
                <strong>${r.goldenChecklist}</strong> ${j.checklist.join(" • ")}
              </div>
            </div>
          `:""}
`:`
          <div class="patrika-section-title">
            <span>${e.sections.s14}</span>
          </div>
          <div style="padding: 16px 20px; background: #F8FAFC; border: 1.5px dashed #94A3B8; border-radius: 8px; margin-bottom: 12px; font-size: 12.5px; line-height: 1.7; color: #334155;">
            <div style="font-weight: 800; color: #475569; font-size: 13.5px; margin-bottom: 6px;">
              ${{kn:"📱 ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿಲ್ಲ (ಐಚ್ಛಿಕ ಸೇವೆ)",hi:"📱 मोबाइल नंबर दर्ज नहीं किया गया (ऐच्छिक सेवा)",mr:"📱 मोबाईल क्रमांक नोंदवला नाही (ऐच्छिक सेवा)",te:"📱 మొబైల్ నంబర్ నమోదు చేయలేదు (ఐచ్ఛిక సేవ)",en:"📱 Mobile Number Not Provided (Optional Service)"}[t]}
            </div>
            <div>
              ${{kn:"ಜಾತಕ ರಚನೆಯ ಸಮಯದಲ್ಲಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿಲ್ಲವಾದ್ದರಿಂದ ಮೊಬೈಲ್ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಅನ್ವಯಿಸಲಾಗಿಲ್ಲ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯ ಸಂಖ್ಯಾಬಲ, ಮೂಲಾಂಕ-ಭಾಗ್ಯಾಂಕ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಅದೃಷ್ಟಶಾಲಿ ಹೊಸ ಸಿಮ್ ಸಂಖ್ಯೆಯ ಶಿಫಾರಸು ಪಡೆಯಲು, ಮುಖಪುಟದ ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಿಮ್ಮ ೧೦ ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ದಾಖಲಿಸಿ ಕುಂಡಲಿ ಮರು-ರಚಿಸಿ.",hi:"कुंडली निर्माण के समय मोबाइल नंबर उपलब्ध नहीं कराया गया, अतः यह विश्लेषण लागू नहीं हुआ। यदि आप अपने मोबाइल नंबर का अंक ज्योतिष परीक्षण एवं भाग्यशाली सिम अनुशंसा चाहते हैं, तो कृपया फॉर्म में अपना नंबर दर्ज कर पुनः पत्रिका डाउनलोड करें।",mr:"पत्रिका तयार करताना मोबाईल क्रमांक नोंदवला नाही. मोबाईल अंकशास्त्र विश्लेषण व भाग्यशाली नवीन सिम शिफारस मिळवण्यासाठी फॉर्ममध्ये आपला १० अंकी मोबाईल नंबर टाकून पुन्हा पत्रिका तयार करा.",te:"కుండలి తయారీ సమయంలో మొబైల్ నంబరు నమోదు చేయలేదు. మీ మొబైల్ సంఖ్యాశాస్త్ర విశ్లేషణ మరియు శుభప్రదమైన కొత్త సిమ్ సంఖ్యల సూచనల కోసం దయచేసి ఫారంలో మీ మొబైల్ నంబరు నమోదు చేసి మళ్లీ పత్రికను రూపొందించండి.",en:"No mobile number was entered during chart creation. To receive complete mobile numerology resonance analysis and golden SIM recommendations, enter your 10-digit mobile number in the form and regenerate your Patrika."}[t]}
            </div>
          </div>
`}

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","6")} &bull; ${((se=ct[t])==null?void 0:se.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 7: COMPREHENSIVE PREDICTIONS & QUARTERLY FORECAST   -->
      <!-- ======================================================== -->
      <div class="patrika-page page-7">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s16}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s16}</span>
          </div>

          <div style="display: grid; grid-template-columns: 1fr; gap: 10px; margin-bottom: 12px;">
            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.physicalLongevity}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.health.constitution} &bull; ${p.health.longevityFactor}</div>
              <div style="font-size: 12px; color: #15803D; margin-top: 3px;"><strong>${r.dailyRegimen}</strong> ${p.health.ayurvedicAdvice}</div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.wealthCapital}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.wealth.dhanaYogas.join(" • ")}</div>
              <div style="font-size: 12px; color: #15803D; margin-top: 3px;"><strong>${r.wealthAnchor}</strong> ${p.wealth.primeAssetClasses}</div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.careerAscent}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.career.style}</div>
              <div style="font-size: 12px; color: #B45309; margin-top: 3px;"><strong>${r.goldenTrait}</strong> ${p.career.leadershipTrait}</div>
            </div>

            <div style="padding: 10px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px; line-height: 1.55;">
              <strong style="color: #9A3412; font-size: 13.5px;">${r.domesticBliss}</strong>
              <div style="margin-top: 3px; color: #1E293B;">${p.marriage.ageWindow} &bull; ${p.marriage.spouseNature}</div>
            </div>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s17}</span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
            <div style="padding: 10px 12px; background: #FFFDF8; border: 1px solid #D97706; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${yt[0]} (${p.quarterlyForecast.year})</strong>
              <div style="color: #1E293B; margin-top: 3px;">${p.quarterlyForecast.q1}</div>
            </div>
            <div style="padding: 10px 12px; background: #FFFDF8; border: 1px solid #D97706; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${yt[1]} (${p.quarterlyForecast.year})</strong>
              <div style="color: #1E293B; margin-top: 3px;">${p.quarterlyForecast.q2}</div>
            </div>
            <div style="padding: 10px 12px; background: #FFFDF8; border: 1px solid #D97706; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${yt[2]} (${p.quarterlyForecast.year})</strong>
              <div style="color: #1E293B; margin-top: 3px;">${p.quarterlyForecast.q3}</div>
            </div>
            <div style="padding: 10px 12px; background: #FFFDF8; border: 1px solid #D97706; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${yt[3]} (${p.quarterlyForecast.year})</strong>
              <div style="color: #1E293B; margin-top: 3px;">${p.quarterlyForecast.q4}</div>
            </div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","7")} &bull; ${((ie=ct[t])==null?void 0:ie.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 8: MASTER REMEDIAL BLUEPRINT                        -->
      <!-- ======================================================== -->
      <div class="patrika-page page-8">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s18}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s18}</span>
          </div>

          <!-- 1. Mantra Japa -->
          <div style="padding: 12px 14px; background: rgba(218,165,32,0.06); border: 1.5px solid #DAA520; border-radius: 8px; margin-bottom: 10px; font-size: 12.5px; line-height: 1.6;">
            <div style="font-weight: 800; font-size: 13.5px; color: #9A3412; margin-bottom: 4px;">
              ${r.primaryMantraTitle}
            </div>
            <div style="font-size: 14.5px; font-weight: 800; color: #B45309; margin-bottom: 4px;">
              ${r.lagnaBeeja} ${it} (${((ne=L[m.mantras.lagna.planet.split(" ")[0]])==null?void 0:ne[t])||m.mantras.lagna.planet})
            </div>
            <div style="font-size: 12.5px; color: #1E293B;">
              <strong>${r.bhagyaBeeja}</strong> ${bt} &bull; 
              <strong>${r.mahamrityunjaya}</strong> ${m.mantras.mahamrityunjaya.verse}
            </div>
          </div>

          <!-- 2. Gemstone 5-step Protocol -->
          <div style="padding: 12px 14px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 8px; margin-bottom: 10px; font-size: 12.5px; line-height: 1.6;">
            <div style="font-weight: 800; font-size: 13.5px; color: #9A3412; margin-bottom: 4px;">
              ${r.gemstoneProtocol}
            </div>
            <div><strong>${r.recommendedGem}</strong> <strong style="color: #15803D; font-size: 13.5px;">${N.primeGem}</strong> (${N.metal}, ${N.finger}, ${N.wearingDay})</div>
            <div style="font-size: 12px; color: #334155; margin-top: 3px;"><strong>${r.consecrationSteps}</strong> ${N.consecrationSteps?N.consecrationSteps.join(" • "):p.remedies.consecrationSteps.join(" • ")}</div>
            <div style="margin-top: 5px; padding: 6px 10px; background: #FEE2E2; border-left: 4px solid #DC2626; border-radius: 4px; font-size: 12px; color: #991B1B; font-weight: 700;">
              ${r.forbiddenGemsTitle} ${N.forbiddenGems}
            </div>
          </div>

          <!-- 3. Rudraksha & Yantra -->
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 10px;">
            <div style="padding: 10px 12px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${r.consecratedRudraksha}</strong>
              <div style="color: #0F172A; font-weight: 700; margin-top: 2px;">${ut.mukhi}</div>
              <div style="color: #475569; margin-top: 2px;">${ut.thread} &bull; ${ut.wearingDay}</div>
            </div>
            <div style="padding: 10px 12px; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12px; line-height: 1.5;">
              <strong style="color: #9A3412; font-size: 13px;">${r.shaniShield}</strong>
              <div style="color: #0F172A; font-weight: 700; margin-top: 2px;">${pt.name} (${pt.direction})</div>
              <div style="color: #475569; margin-top: 2px;">${pt.metal} &bull; ${p.remedies.shaniDeepam}</div>
            </div>
          </div>

          <!-- 4. Gau Seva & Charity -->
          <div style="padding: 10px 14px; background: #FFFBEB; border: 1.5px solid #D97706; border-radius: 6px; font-size: 12.5px; line-height: 1.6;">
            <strong style="color: #9A3412; font-size: 13px;">${r.daanGauSeva}</strong>
            <div>${p.remedies.daanSeva.join(" • ")}</div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","8")} &bull; ${((oe=ct[t])==null?void 0:oe.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- PAGE 9: MASTER SUMMARY & ASTROLOGICAL VERDICT           -->
      <!-- ======================================================== -->
      <div class="patrika-page page-9">
        <div class="patrika-border">
          <div class="patrika-header-small">
            <span>AstroVeda &bull; ${e.sections.s19}</span>
            <span>${z}</span>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s19}</span>
          </div>

          <div style="padding: 12px 16px; background: rgba(218,165,32,0.06); border: 2px solid #DAA520; border-radius: 8px; font-size: 13px; line-height: 1.6; margin-bottom: 12px;">
            <div style="font-weight: 800; font-size: 14.5px; color: #9A3412; margin-bottom: 5px;">
              ${r.executiveSummary.replace("{name}",z)}
            </div>
            <div style="color: #1E293B;">
              ${r.executiveDesc.replace("{lagna}",H).replace("{moon}",vt).replace("{nakshatra}",((re=Ht[v.nakshatraName])==null?void 0:re[t])||v.nakshatraName).replace("{dasha}",E?(((le=L[E.mahaDasha])==null?void 0:le[t])||E.mahaDasha)+" / "+(((de=L[E.antarDasha])==null?void 0:de[t])||E.antarDasha):"Vimshottari Cycle")}
            </div>
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s20}</span>
          </div>

          <table class="patrika-print-table" style="margin-bottom: 12px; font-size: 12.5px;">
            <thead>
              <tr>
                <th style="width: 30%;">${r.masterParameter}</th>
                <th style="width: 70%;">${r.auspiciousPrescription}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${e.fields.luckyColor}</strong></td>
                <td><strong style="color: #15803D;">${i.attributes.luckyColors.join(", ")}</strong></td>
              </tr>
              <tr>
                <td><strong>${e.fields.luckyNum}</strong></td>
                <td><strong style="color: #15803D;">${i.attributes.luckyNumbers.join(", ")}</strong></td>
              </tr>
              <tr>
                <td><strong>${e.fields.luckyDay}</strong></td>
                <td>${i.attributes.favorableDays.join(", ")}</td>
              </tr>
              <tr>
                <td><strong>${e.fields.ishtaDevata}</strong></td>
                <td><strong>${i.attributes.ishtaDevata}</strong> (${i.attributes.mantra})</td>
              </tr>
              <tr>
                <td><strong>${e.fields.bestCareers}</strong></td>
                <td><strong>${F.primeFields}</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="patrika-section-title">
            <span>${e.sections.s21}</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 7px; margin-bottom: 12px;">
            ${e.dailyRules.map((s,S)=>`
              <div style="padding: 8px 12px; background: #F8FAFC; border-left: 4px solid #DAA520; border-radius: 4px; font-size: 12.5px; line-height: 1.5;">
                <strong style="color: #9A3412;">${S+1}. ${s.title}:</strong> 
                <span style="color: #1E293B;">${s.desc}</span>
              </div>
            `).join("")}
          </div>

          <div class="patrika-section-title">
            <span>${e.sections.s22}</span>
          </div>

          <div style="padding: 14px 18px; background: linear-gradient(135deg, rgba(218,165,32,0.12), rgba(218,165,32,0.03)); border: 2px solid #DAA520; border-radius: 8px; text-align: center;">
            <div style="font-size: 26px; color: #DAA520; line-height: 1; margin-bottom: 4px;">${e.meta.om}</div>
            <div style="font-weight: 800; font-size: 15px; color: #9A3412; margin-bottom: 6px;">
              ${e.verdict.heading}
            </div>
            <div style="font-size: 13px; color: #1E293B; line-height: 1.6; max-width: 680px; margin: 0 auto;">
              ${e.verdict.text}
            </div>
            <div style="font-size: 11px; color: #B45309; margin-top: 8px; font-weight: 700;">
              ॥ शुभं भवतु ॥ ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು ॥ సర్వేజనాః సుఖినోభవంతు ॥
            </div>
          </div>

          <div class="patrika-footer">
            <span>AstroVeda &bull; ${e.meta.pageOf.replace("{p}","9")} &bull; ${((pe=ct[t])==null?void 0:pe.label)||""}</span>
            <span>${e.meta.helpline}</span>
          </div>
        </div>
      </div>
    </div>
  `}let _t=null;function sa(){return _t||(_t=Promise.all([De(()=>import("./jspdf.es.min-B5SnA9-0.js").then(o=>o.j),__vite__mapDeps([0,1,2]),import.meta.url),De(()=>import("./html2canvas.esm-CBrSDip1.js"),[],import.meta.url)]).then(([o,l])=>({jsPDF:o.jsPDF||o.default,html2canvas:l.default||l}))),_t}function Ut(o,l,g=0){let d=document.getElementById("astro-pdf-download-status");d||(d=document.createElement("div"),d.id="astro-pdf-download-status",d.className="no-print",d.style.cssText=`
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999999;
      background: #0F172A;
      color: #FFFFFF;
      border: 2px solid #DAA520;
      box-shadow: 0 10px 35px rgba(0,0,0,0.7);
      border-radius: 12px;
      padding: 16px 20px;
      min-width: 320px;
      max-width: 440px;
      font-family: 'Inter', -apple-system, sans-serif;
      transition: all 0.3s ease;
    `,document.body.appendChild(d)),o==="generating"?(d.style.display="block",d.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 18px; height: 18px; border: 2.5px solid rgba(218,165,32,0.3); border-top-color: #DAA520; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
          <strong style="color: #FBBF24; font-size: 13.5px;">AstroVeda HD PDF Generator</strong>
        </div>
        <span style="font-size: 12px; font-weight: 700; color: #10B981;">${g}%</span>
      </div>
      <div style="font-size: 12px; color: #E2E8F0; margin-bottom: 8px;">${l}</div>
      <div style="background: rgba(255,255,255,0.15); border-radius: 999px; height: 6px; overflow: hidden;">
        <div style="background: linear-gradient(90deg, #F59E0B, #10B981); height: 100%; width: ${Math.max(g,8)}%; transition: width 0.25s ease;"></div>
      </div>
      <div style="font-size: 11px; color: #94A3B8; margin-top: 6px;">
        Rendering ultra-crisp 9-Page Vedic Mahapatrika directly to your Downloads folder...
      </div>
    `):o==="success"?(d.style.display="block",d.innerHTML=`
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 24px;">✅</span>
        <div>
          <strong style="color: #34D399; font-size: 14px;">PDF Downloaded Successfully!</strong>
          <div style="font-size: 12px; color: #E2E8F0; margin-top: 2px;">${l}</div>
          <div style="font-size: 11px; color: #94A3B8; margin-top: 4px;">Saved to your browser's Downloads folder.</div>
        </div>
      </div>
    `,setTimeout(()=>{d&&(d.style.display="none")},5e3)):(o==="fallback"||o==="error")&&(d.style.display="block",d.innerHTML=`
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 24px;">🖨️</span>
        <div>
          <strong style="color: #FBBF24; font-size: 14px;">Opening Print / Save as PDF</strong>
          <div style="font-size: 12px; color: #E2E8F0; margin-top: 2px;">${l}</div>
          <div style="font-size: 11px; color: #94A3B8; margin-top: 4px;">Destination में "Save as PDF" चुनें।</div>
        </div>
      </div>
    `,setTimeout(()=>{d&&(d.style.display="none")},5e3))}async function we(o="printable-patrika",l="Seeker",g=null,d="hi"){const n=(F,A,u=0)=>{if(typeof g=="function")try{g(F,A,u)}catch{}Ut(F,A,u)},K=document.getElementById(o);if(!K){console.warn("Report container not found, triggering window.print()"),n("fallback","Launching Native Print / Save as PDF dialog..."),window.print();return}const t=K.querySelectorAll(".patrika-page");if(!t||t.length===0){n("fallback","Launching Native Print / Save as PDF dialog..."),window.print();return}const e=(l||"Seeker").trim().replace(/[^a-zA-Z0-9_\u0900-\u097F]/g,"_"),p={en:"English",hi:"Hindi",kn:"Kannada",mr:"Marathi",te:"Telugu"}[d]||"Patrika",j=`AstroVeda_Kundali_Patrika_${e}_${p}.pdf`;n("generating",`Preparing 9-Page HD Kundali Patrika (${p})...`,5);try{const{jsPDF:F,html2canvas:A}=await sa(),u=new F({orientation:"portrait",unit:"mm",format:"a4",compress:!0}),v=210,tt=297;for(let x=0;x<t.length;x++){const R=Math.round((x+1)/t.length*100);n("generating",`Processing HD Page ${x+1} of ${t.length} (${p})...`,R);const i=t[x],m=(await A(i,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#FFFFFF",windowWidth:1024})).toDataURL("image/jpeg",.95);x>0&&u.addPage("a4","portrait"),u.addImage(m,"JPEG",0,0,v,tt,void 0,"FAST")}u.save(j),n("success",`Saved as ${j} in your Downloads folder!`,100)}catch(F){console.warn("Direct canvas download error, launching native Print / Save as PDF:",F),n("fallback","Launching Native Print / Save as PDF dialog..."),setTimeout(()=>{window.print()},200)}}function ba(o){var et,_,q,E,h,$,gt,rt,z;const l=new URLSearchParams(window.location.search||""),g=ot.getSavedBirthDetails();let d=l.get("lang")||"hi";const n=l.get("name")||g.name||"Aarav Sharma",K=l.get("date")||g.date||"1995-10-24",t=l.get("time")||g.time||"10:30",e=g.fatherName||"",r=g.motherName||"";let p=g.phone||"";const j=l.get("city")||g.city||"Varanasi (Kashi / Banaras), UP",F=l.get("lat")?parseFloat(l.get("lat")):Number.isFinite(g.latitude)?g.latitude:25.3176,A=l.get("lon")?parseFloat(l.get("lon")):g.longitude||82.9739,u=l.get("tz")?parseFloat(l.get("tz")):Number.isFinite(g.timezone)?g.timezone:5.5,v=l.get("ayanamsa")||g.ayanamsa||"LAHIRI",tt=g.nodeType==="true"?"true":"mean";let x=g.tzName||(!l.get("tz")&&Number(u)===5.5?"Asia/Kolkata":null),R=!!g.tzManual;o.innerHTML=`
    <div class="kundali-page">
      <!-- Page Header -->
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-6);">
        <div>
          <h2 style="font-size: var(--text-3xl); font-weight: 800; background: var(--gradient-accent); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            🪐 Janam Kundali & 9-Page Brihat Mahapatrika
          </h2>
          <p style="color: var(--text-secondary); font-size: var(--text-sm);">
            Complete Vedic birth chart, Avakahada Janam Naam, Good/Bad attributes, Career, Marriage Timing & Multilingual HD PDF export.
          </p>
        </div>
        <div style="display: flex; gap: var(--space-2);">
          <button id="view-pdf-tab-btn" class="btn btn-primary" style="font-size: var(--text-xs); font-weight: 700;">
            📥 Calculate & Download 9-Page PDF Patrika
          </button>
        </div>
      </div>

      <!-- Input Form Card -->
      <div class="glass-card" style="margin-bottom: var(--space-8);">
        <h3 class="card-title"><span>✍️ Enter Birth Particulars</span></h3>
        <form id="kundali-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="k-name" class="form-input" value="${B(n)}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Date of Birth</label>
              <input type="date" id="k-date" class="form-input" value="${B(K)}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Time of Birth (24 Hr)</label>
              <input type="time" id="k-time" class="form-input" value="${B(t)}" required />
            </div>
          </div>

          <!-- Optional Parents Names & Phone for Numerology -->
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Father's Name (पिता का नाम - Optional)</label>
              <input type="text" id="k-father" class="form-input" placeholder="e.g. Pt. Ramakant Sharma" value="${B(e)}" />
            </div>
            <div class="form-group">
              <label class="form-label">Mother's Name (माता का नाम - Optional)</label>
              <input type="text" id="k-mother" class="form-input" placeholder="e.g. Smt. Shanti Devi" value="${B(r)}" />
            </div>
            <div class="form-group">
              <label class="form-label">Mobile Number (अंक ज्योतिष समाधान हेतु - Optional)</label>
              <input type="tel" id="k-phone" class="form-input" placeholder="e.g. 9876543210 (Optional / ಐಚ್ಛಿಕ)" value="${B(p)}" />
            </div>
          </div>

          <!-- Location Selector & Language Selector -->
          <div class="form-row">
            <div class="form-group" style="grid-column: span 2;">
              <label class="form-label" style="display: flex; justify-content: space-between;">
                <span>📍 Place of Birth (Indian cities, Tirthas & towns + 34,000 world cities)</span>
                <span style="color: var(--gold-400); font-size: 11px;">Timezone & DST set automatically</span>
              </label>
              <input type="text" id="k-place-input" list="k-indian-places-list" class="form-input" 
                     placeholder="Type to search e.g. Chirala, Varanasi, Bengaluru, London, New Jersey..." 
                     value="${B(j)}" autocomplete="off" />
              ${_e("k-indian-places-list")}
            </div>

            <!-- Multilingual Selector -->
            <div class="form-group">
              <label class="form-label" style="display: flex; justify-content: space-between;">
                <span>🌐 PDF & Report Language (ಭಾಷೆ / भाषा / భాష)</span>
                <span style="color: var(--gold-400); font-size: 11px;">5 Indian Languages</span>
              </label>
              <select id="k-report-lang" class="form-input" style="font-weight: 700; color: var(--gold-400);">
                <option value="en" ${d==="en"?"selected":""}>English (Global Universal)</option>
                <option value="hi" ${d==="hi"?"selected":""}>हिंदी (Hindi - राष्ट्रभाषा)</option>
                <option value="kn" ${d==="kn"?"selected":""}>ಕನ್ನಡ (Kannada - ಕರ್ನಾಟಕ ಶೈಲಿ)</option>
                <option value="mr" ${d==="mr"?"selected":""}>मराठी (Marathi - महाराष्ट्र पद्धती)</option>
                <option value="te" ${d==="te"?"selected":""}>తెలుగు (Telugu - ఆంధ్ర & తెలంగాణ శైలి)</option>
              </select>
            </div>
          </div>

          <!-- Precise Coordinates & Ayanamsa -->
          <div class="form-row" style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-secondary);">
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" style="font-size: 11px;">Latitude (°N)</label>
              <input type="number" step="0.0001" id="k-lat" class="form-input" value="${F}" required />
            </div>
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" style="font-size: 11px;">Longitude (°E)</label>
              <input type="number" step="0.0001" id="k-lon" class="form-input" value="${A}" required />
            </div>
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" style="font-size: 11px;">Timezone (UTC offset, hours)</label>
              <input type="number" step="0.0001" min="-12" max="14" id="k-tz" class="form-input" value="${u}" />
              <div id="k-tz-hint" style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px; line-height: 1.3;"></div>
            </div>
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" style="font-size: 11px;">Ayanamsa</label>
              <select id="k-ayanamsa" class="form-input" style="font-size: 12px;">
                <option value="LAHIRI" ${v==="LAHIRI"?"selected":""}>Lahiri (Chitrapaksha - Govt Standard)</option>
                <option value="KP" ${v==="KP"?"selected":""}>KP (Krishnamurti Paddhati)</option>
                <option value="RAMAN" ${v==="RAMAN"?"selected":""}>B.V. Raman</option>
                <option value="YUKTESHWAR" ${v==="YUKTESHWAR"?"selected":""}>Sri Yukteshwar</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" style="font-size: 11px;">Rahu / Ketu</label>
              <select id="k-node" class="form-input" style="font-size: 12px;">
                <option value="mean" ${tt==="mean"?"selected":""}>Mean Node</option>
                <option value="true" ${tt==="true"?"selected":""}>True Node</option>
              </select>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: var(--space-3); margin-top: var(--space-4); flex-wrap: wrap;">
            <button type="button" id="btn-calculate-interactive" class="btn btn-secondary" style="padding: var(--space-3) var(--space-6); font-weight: 700; display: inline-flex; align-items: center; gap: 8px;">
              <span>📊</span> Calculate & View Online (स्क्रीन पर देखें)
            </button>
            <button type="submit" id="btn-calculate-download-pdf" class="btn btn-primary" style="padding: var(--space-3) var(--space-8); font-weight: 800; font-size: var(--text-base); display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 20px rgba(218,165,32,0.4);">
              <span>📥</span> Calculate Kundali & Download PDF (पीडीएफ डाउनलोड करें)
            </button>
          </div>
        </form>
      </div>

      <!-- Mode View Tabs: Interactive Dashboard vs 9-Page Full Patrika Report -->
      <div style="display: flex; gap: 8px; margin-bottom: var(--space-6);" class="no-print">
        <button id="view-mode-interactive" class="btn btn-secondary" style="padding: 6px 14px; font-size: var(--text-xs);">
          📊 Interactive Chart Dashboard
        </button>
        <button id="view-mode-pdf" class="btn btn-primary" style="padding: 6px 14px; font-size: var(--text-xs);">
          📜 9-Page Complete Vedic Mahapatrika & Solutions (PDF View)
        </button>
      </div>

      <!-- Main Results Container -->
      <div id="kundali-results-container"></div>
    </div>
  `;let i=l.get("view")==="interactive"?"interactive":"pdf";setTimeout(i==="pdf"?()=>{var c,y;(c=document.getElementById("view-mode-interactive"))==null||c.classList.replace("btn-primary","btn-secondary"),(y=document.getElementById("view-mode-pdf"))==null||y.classList.replace("btn-secondary","btn-primary")}:()=>{var c,y;(c=document.getElementById("view-mode-interactive"))==null||c.classList.replace("btn-secondary","btn-primary"),(y=document.getElementById("view-mode-pdf"))==null||y.classList.replace("btn-primary","btn-secondary")},50),(et=document.getElementById("k-report-lang"))==null||et.addEventListener("change",c=>{d=c.target.value,P(!1)});const f=document.getElementById("k-place-input"),m=document.getElementById("k-tz"),T=()=>{var mt,dt,st,N;const c=((mt=document.getElementById("k-date"))==null?void 0:mt.value)||K,y=((dt=document.getElementById("k-time"))==null?void 0:dt.value)||t,G=parseFloat((st=document.getElementById("k-lat"))==null?void 0:st.value),at=parseFloat((N=document.getElementById("k-lon"))==null?void 0:N.value);let Q=parseFloat(m==null?void 0:m.value);x&&!R&&(Q=qe({tzName:x},c,y),m&&(m.value=Math.round(Q*1e4)/1e4));const lt=document.getElementById("k-tz-hint");lt&&(lt.textContent=Ye({tzName:R?null:x,lat:G,lon:at},c,Q)+(R?" (entered manually)":""))};Ue(f,document.getElementById("k-indian-places-list"),c=>{document.getElementById("k-lat").value=c.lat,document.getElementById("k-lon").value=c.lon,x=c.tzName||null,R=!1,!x&&m&&(m.value=c.tz),T(),P(!1)}),m==null||m.addEventListener("input",()=>{R=!0,T()}),(_=document.getElementById("k-date"))==null||_.addEventListener("change",T),(q=document.getElementById("k-time"))==null||q.addEventListener("change",T),T();const M=(c=!0)=>{i="pdf";const y=document.getElementById("view-mode-pdf"),G=document.getElementById("view-mode-interactive");y&&G&&(y.className="btn btn-primary",G.className="btn btn-secondary"),P(c)};(E=document.getElementById("kundali-form"))==null||E.addEventListener("submit",c=>{c.preventDefault(),M(!0)}),(h=document.getElementById("btn-calculate-download-pdf"))==null||h.addEventListener("click",c=>{c.preventDefault(),M(!0)}),($=document.getElementById("view-pdf-tab-btn"))==null||$.addEventListener("click",c=>{c.preventDefault(),M(!0)}),(gt=document.getElementById("btn-calculate-interactive"))==null||gt.addEventListener("click",()=>{i="interactive";const c=document.getElementById("view-mode-pdf"),y=document.getElementById("view-mode-interactive");c&&y&&(y.className="btn btn-primary",c.className="btn btn-secondary"),P(!1)}),(rt=document.getElementById("view-mode-interactive"))==null||rt.addEventListener("click",()=>{i="interactive",document.getElementById("view-mode-interactive").className="btn btn-primary",document.getElementById("view-mode-pdf").className="btn btn-secondary",P(!1)}),(z=document.getElementById("view-mode-pdf"))==null||z.addEventListener("click",()=>{i="pdf",document.getElementById("view-mode-pdf").className="btn btn-primary",document.getElementById("view-mode-interactive").className="btn btn-secondary",P(!1)}),P(!1);function P(c=!1){var Dt,At,wt,Ft,Et,St,Bt,Ct,zt,Nt,Lt,Pt,It,Rt,Tt,Mt;const y=(Dt=document.getElementById("k-report-lang"))==null?void 0:Dt.value;y&&(d=y);const G=((At=document.getElementById("k-name"))==null?void 0:At.value)||n,at=((wt=document.getElementById("k-date"))==null?void 0:wt.value)||K,Q=((Ft=document.getElementById("k-time"))==null?void 0:Ft.value)||t,lt=((Et=document.getElementById("k-place-input"))==null?void 0:Et.value)||j,mt=((St=document.getElementById("k-father"))==null?void 0:St.value)||e,dt=((Bt=document.getElementById("k-mother"))==null?void 0:Bt.value)||r,st=document.getElementById("k-phone")?document.getElementById("k-phone").value.trim():"",N=parseFloat((Ct=document.getElementById("k-lat"))==null?void 0:Ct.value),ut=parseFloat((zt=document.getElementById("k-lon"))==null?void 0:zt.value),pt=Number.isFinite(N)?N:F,it=Number.isFinite(ut)?ut:A,bt=parseFloat((Nt=document.getElementById("k-tz"))==null?void 0:Nt.value),vt=Number.isFinite(bt)?bt:u,H=((Lt=document.getElementById("k-ayanamsa"))==null?void 0:Lt.value)||v,Y=((Pt=document.getElementById("k-node"))==null?void 0:Pt.value)==="true"?"true":"mean",a={name:G,date:at,time:Q,city:lt,fatherName:mt,motherName:dt,phone:st,latitude:pt,longitude:it,timezone:vt,tzName:x,tzManual:R,ayanamsa:H,nodeType:Y,lang:d};ot.saveBirthDetails(a);const k=Be(at,Q,pt,it,vt,H,{nodeType:Y});ot.currentKundali=k;const O=Ce(k),yt=He(k),J=a.transitDate||a.assessmentDate||new Date().toISOString().split("T")[0],kt=Ke(k,J),ft=document.getElementById("kundali-results-container");if(ft)if(i==="pdf"){ft.innerHTML=aa(k,O,yt,kt,{...a,transitDate:J},d);const Vt=me(k),Ot={lagnaRashi:O.lagna.rashi,houses:{}};for(let D=1;D<=12;D++)Ot.houses[D]={rashi:O.houses[D-1].rashi,rashiSymbol:O.houses[D-1].rashiSymbol,planets:O.houses[D-1].planets.map(nt=>({abbr:nt.abbr,symbol:nt.symbol,color:nt.color,degree:""}))};Kt(Vt,"print-lagna-chart",ot.chartStyle||"north",{theme:"print"}),Kt(Ot,"print-navamsa-chart",ot.chartStyle||"north",{theme:"print"}),document.querySelectorAll(".patrika-lang-choice-btn").forEach(D=>{D.addEventListener("click",nt=>{nt.preventDefault();const ht=D.getAttribute("data-lang");if(ht){d=ht;const xt=document.getElementById("k-report-lang");xt&&(xt.value=ht),P(!1)}})}),(It=document.getElementById("trigger-pdf-download-btn"))==null||It.addEventListener("click",D=>{D.preventDefault(),we("printable-patrika",a.name,Ut,d)}),(Rt=document.getElementById("trigger-pdf-print-btn"))==null||Rt.addEventListener("click",D=>{D.preventDefault(),window.print()});const jt=()=>`${window.location.origin}${window.location.pathname}#kundali`;(Tt=document.getElementById("trigger-whatsapp-share-btn"))==null||Tt.addEventListener("click",()=>{const D=k.planets.find(xt=>xt.name==="Moon"),nt=jt(),ht=`🕉️ *AstroVedam • Vedic Kundali*

♈ *Lagna:* ${k.lagna.rashiName} (${k.lagna.rashiNameHi})
🌙 *Moon Sign:* ${D.rashiName} (${D.rashiNameHi})
⭐ *Nakshatra:* ${D.nakshatraName} (Pada ${D.pada})

📜 *Make your own free 9-page Kundali:*
${nt}`;window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(ht)}`,"_blank")}),(Mt=document.getElementById("trigger-copy-link-btn"))==null||Mt.addEventListener("click",()=>{const D=jt();navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(D).then(()=>{ia("✨ App link copied. Your birth details are not included.")}).catch(()=>{prompt("Copy this Sharable Patrika URL:",D)}):prompt("Copy this Sharable Patrika URL:",D)}),c&&setTimeout(()=>{const D=document.getElementById("printable-patrika");D&&D.scrollIntoView({behavior:"smooth",block:"start"}),we("printable-patrika",a.name,Ut,d)},300)}else V(ft,k,O,yt,kt,G,lt)}function V(c,y,G,at,Q,lt,mt){var bt,vt,H,Y;const dt=B(lt),st=B(mt);c.innerHTML=`
      <div class="grid-2" style="margin-bottom: var(--space-8);">
        <!-- Chart Render Panel -->
        <div class="glass-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-4); flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; gap: 8px;">
              <button id="chart-tab-lagna" class="btn btn-primary" style="padding: 4px 12px; font-size: var(--text-xs);">Lagna (D-1)</button>
              <button id="chart-tab-navamsa" class="btn btn-secondary" style="padding: 4px 12px; font-size: var(--text-xs);">Navamsa (D-9)</button>
            </div>
            <div style="display: flex; gap: 8px;">
              <button id="style-north-btn" class="btn ${ot.chartStyle==="north"?"btn-primary":"btn-secondary"}" style="padding: 4px 10px; font-size: var(--text-xs);">North Indian</button>
              <button id="style-south-btn" class="btn ${ot.chartStyle==="south"?"btn-primary":"btn-secondary"}" style="padding: 4px 10px; font-size: var(--text-xs);">South Indian</button>
            </div>
          </div>

          <div id="chart-viewport" style="display: flex; justify-content: center; align-items: center; min-height: 440px;"></div>
        </div>

        <!-- Lagna & Key Attributes Panel -->
        <div class="glass-card">
          <h3 class="card-title"><span>🌟 Kundali Summary</span></h3>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-3); margin-bottom: var(--space-4);">
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Seeker Name</div>
              <div style="font-size: var(--text-base); font-weight: 700; color: var(--gold-400);">${dt}</div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Place of Birth</div>
              <div style="font-size: 13px; font-weight: 700; color: #FFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${st}">
                📍 ${st}
              </div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Ascendant (लग्न)</div>
              <div style="font-size: var(--text-base); font-weight: 700; color: var(--gold-400);">
                ${y.lagna.rashiName} (${y.lagna.rashiNameHi})
              </div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Lagna Degree</div>
              <div style="font-weight: 600;">${y.lagna.degreeFormatted}</div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Lagna Nakshatra</div>
              <div style="font-weight: 600;">${y.lagna.nakshatraName} (${y.lagna.nakshatraNameHi})</div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Lagna Lord</div>
              <div style="font-weight: 600; color: var(--gold-300);">${y.lagna.lord}</div>
            </div>
            <div style="padding: 10px; background: rgba(255,255,255,0.03); border-radius: 8px; grid-column: span 2;">
              <div style="font-size: 11px; color: var(--text-tertiary);">Ayanamsa & Coordinates</div>
              <div style="font-size: 12px; font-weight: 600;">
                ${y.birthDetails.ayanamsaValue}° (${y.birthDetails.ayanamsaSystem}) &bull; Lat: ${y.birthDetails.latitude}°N, Lon: ${y.birthDetails.longitude}°E
              </div>
            </div>
          </div>

          <!-- Quick Dosha Badges -->
          <div style="margin-top: var(--space-4); border-top: 1px solid var(--border-secondary); padding-top: var(--space-3);">
            <div style="font-size: 12px; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">Core Dosha Scan:</div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${Q.map(a=>`
                <span style="font-size: 11px; padding: 4px 10px; border-radius: 9999px; font-weight: 600; background: ${a.present?a.cancelled?"rgba(245, 158, 11, 0.15)":"rgba(239, 68, 68, 0.15)":"rgba(16, 185, 129, 0.15)"}; color: ${a.present?a.cancelled?"#F59E0B":"#EF4444":"#10B981"}; border: 1px solid currentColor;">
                  ${a.name}: ${a.present?a.cancelled?"Cancelled / Mild":"Present":"Clear"}
                </span>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Planetary Positions Table -->
      <div class="glass-card" style="margin-bottom: var(--space-8);">
        <h3 class="card-title"><span>🪐 Planetary Positions (ग्रह स्थिति)</span></h3>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: var(--text-sm);">
            <thead>
              <tr style="border-bottom: 1px solid var(--border-primary); color: var(--gold-400);">
                <th style="padding: 10px;">Planet</th>
                <th style="padding: 10px;">Rashi (Sign)</th>
                <th style="padding: 10px;">Longitude</th>
                <th style="padding: 10px;">Nakshatra & Pada</th>
                <th style="padding: 10px;">Navamsa</th>
                <th style="padding: 10px;">House</th>
                <th style="padding: 10px;">Dignity / Status</th>
              </tr>
            </thead>
            <tbody>
              ${y.planets.map(a=>`
                <tr style="border-bottom: 1px solid var(--border-secondary);">
                  <td style="padding: 10px; font-weight: 600; color: ${a.color};">
                    ${a.symbol} ${a.name} (${a.nameHi})
                  </td>
                  <td style="padding: 10px;">${a.rashiSymbol} ${a.rashiName} (${a.rashiNameHi})</td>
                  <td style="padding: 10px; font-family: monospace;">${a.degreeFormatted}</td>
                  <td style="padding: 10px;">${a.nakshatraName} (Pada ${a.pada})</td>
                  <td style="padding: 10px;">${a.navamsaName} (${a.navamsaNameHi})</td>
                  <td style="padding: 10px; font-weight: 600; color: var(--gold-400);">House ${a.house}</td>
                  <td style="padding: 10px;">
                    <span style="font-size: 11px; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-secondary);">
                      ${a.strength.status}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Yogas & Doshas Analysis Section -->
      <div class="grid-2">
        <!-- Auspicious Yogas -->
        <div class="glass-card">
          <h3 class="card-title"><span style="color: #10B981;">✨ Auspicious Yogas Detected (${at.length})</span></h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            ${at.length===0?'<p style="color: var(--text-tertiary);">No major classical yogas detected under primary criteria.</p>':""}
            ${at.map(a=>`
              <div style="padding: var(--space-3); background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <span style="font-weight: 700; color: var(--gold-400);">${a.name} (${a.nameHi})</span>
                  <span style="font-size: 11px; color: #10B981; font-weight: 600;">${a.strength}</span>
                </div>
                <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 6px; line-height: 1.5;">${a.description}</div>
                <div style="font-size: 11px; color: var(--gold-300);"><strong>Vedic Remedy / Enhancement:</strong> ${a.remedy}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Dosha Analysis, Lifecycles & Remedies with Ending Dates -->
        <div class="glass-card">
          <h3 class="card-title" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <span style="color: #F59E0B;">🛡️ Dosha Analysis, Ending Dates & Authentic Sanatan Remedies</span>
            <span style="font-size: 11px; color: var(--gold-400); font-weight: 600;">Exact Ending Dates & Milestones Included</span>
          </h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            ${Q.filter(a=>a.present).map(a=>`
              <div style="padding: var(--space-4); background: rgba(239, 68, 68, 0.04); border: 1px solid rgba(239, 68, 68, 0.25); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 6px;">
                  <span style="font-weight: 800; font-size: 15px; color: #F59E0B;">${a.name} (${a.nameHi})</span>
                  <span style="font-size: 11px; padding: 2px 8px; border-radius: 4px; background: ${a.cancelled?"rgba(16, 185, 129, 0.2)":"rgba(239, 68, 68, 0.2)"}; color: ${a.cancelled?"#10B981":"#EF4444"}; font-weight: 700; border: 1px solid currentColor;">${a.intensity}</span>
                </div>
                <div style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 6px;">${a.details}</div>
                <div style="font-size: 12px; color: #E2E8F0; margin-bottom: 8px; line-height: 1.5;">${a.impact}</div>

                <!-- Ending Date & Lifecycle Banner -->
                ${a.endingTimeline?`
                  <div style="background: rgba(218, 165, 32, 0.08); border: 1px solid rgba(218, 165, 32, 0.35); border-radius: 6px; padding: 10px 12px; margin: 8px 0 10px 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: ${a.timelineMilestones&&a.timelineMilestones.length>0?"8px":"0"};">
                      <div style="font-size: 12px; color: var(--gold-300);">
                        <strong>⏳ Ending Date / Relief Milestone:</strong>
                        <span style="font-weight: 700; color: #FFF;"> ${a.endingTimeline}</span>
                      </div>
                      ${a.endDateFormatted&&a.endDateFormatted!=="N/A"?`
                        <span style="font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 4px; background: rgba(218,165,32,0.25); color: var(--gold-300); border: 1px solid var(--gold-400);">
                          🗓️ ${a.endDateFormatted}
                        </span>
                      `:""}
                    </div>

                    ${a.timelineMilestones&&a.timelineMilestones.length>0?`
                      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 6px; margin-top: 6px; font-size: 11px;">
                        ${a.timelineMilestones.map(k=>`
                          <div style="padding: 6px 8px; background: rgba(0,0,0,0.25); border-radius: 4px; border-left: 3px solid var(--gold-400);">
                            <div style="font-weight: 700; color: var(--gold-300);">${k.phase||k.label}</div>
                            <div style="color: #CBD5E1; font-size: 10.5px;">${k.period||k.date||""}</div>
                            ${k.desc?`<div style="color: var(--text-tertiary); font-size: 10px; margin-top: 2px;">${k.desc}</div>`:""}
                          </div>
                        `).join("")}
                      </div>
                    `:""}
                  </div>
                `:""}

                <!-- Structured Remedies Section -->
                ${a.structuredRemedies?`
                  <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-weight: 800; font-size: 12px; color: var(--gold-400); margin-bottom: 6px;">Authentic Sanatan Remedies & Vidhi:</div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 8px; font-size: 11.5px; line-height: 1.5;">
                      ${a.structuredRemedies.mantra?`
                        <div style="padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; border: 1px solid var(--border-secondary);">
                          <strong style="color: #38BDF8;">🕉️ Mantra Sadhana:</strong>
                          <div style="font-style: italic; color: #FFF; margin: 2px 0;">"${a.structuredRemedies.mantra.verse}"</div>
                          <div style="color: var(--text-secondary); font-size: 10.5px;"><strong>Japa:</strong> ${a.structuredRemedies.mantra.japaCount} &bull; <strong>Mala:</strong> ${a.structuredRemedies.mantra.mala}</div>
                        </div>
                      `:""}
                      ${a.structuredRemedies.rudraksha?`
                        <div style="padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; border: 1px solid var(--border-secondary);">
                          <strong style="color: #F43F5E;">📿 Sacred Rudraksha:</strong>
                          <div style="color: #FFF; font-weight: 600; margin: 2px 0;">${a.structuredRemedies.rudraksha.mukhi}</div>
                          <div style="color: var(--text-secondary); font-size: 10.5px;">${a.structuredRemedies.rudraksha.benefit}</div>
                        </div>
                      `:""}
                      ${a.structuredRemedies.daan?`
                        <div style="padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; border: 1px solid var(--border-secondary);">
                          <strong style="color: #34D399;">🌾 Daan & Seva (दान):</strong>
                          <div style="color: #E2E8F0; margin: 2px 0;">${a.structuredRemedies.daan.items}</div>
                          <div style="color: var(--text-secondary); font-size: 10.5px;"><strong>Day:</strong> ${a.structuredRemedies.daan.day} &bull; <strong>Recipient:</strong> ${a.structuredRemedies.daan.recipient}</div>
                        </div>
                      `:""}
                      ${a.structuredRemedies.tirthas?`
                        <div style="padding: 8px 10px; background: rgba(255,255,255,0.03); border-radius: 6px; border: 1px solid var(--border-secondary);">
                          <strong style="color: #FBBF24;">🏛️ Siddha Tirthas (सिद्ध पीठ):</strong>
                          <ul style="padding-left: 16px; margin: 3px 0 0 0; color: #CBD5E1; font-size: 10.5px;">
                            ${a.structuredRemedies.tirthas.map(k=>`<li>${k}</li>`).join("")}
                          </ul>
                        </div>
                      `:""}
                    </div>
                  </div>
                `:`
                  <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.08);">
                    <strong style="font-size: 11px; color: var(--gold-400);">Authentic Sanatan Remedies:</strong>
                    <ul style="padding-left: 18px; margin-top: 4px; font-size: 11px; color: var(--text-secondary); line-height: 1.5;">
                      ${a.remedies.map(k=>`<li>${k}</li>`).join("")}
                    </ul>
                  </div>
                `}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;let N="lagna";const ut=me(y),pt={lagnaRashi:G.lagna.rashi,houses:{}};for(let a=1;a<=12;a++)pt.houses[a]={rashi:G.houses[a-1].rashi,rashiSymbol:G.houses[a-1].rashiSymbol,planets:G.houses[a-1].planets.map(k=>({abbr:k.abbr,symbol:k.symbol,color:k.color,degree:""}))};function it(){Kt(N==="lagna"?ut:pt,"chart-viewport",ot.chartStyle)}it(),(bt=document.getElementById("style-north-btn"))==null||bt.addEventListener("click",()=>{ot.setChartStyle("north"),document.getElementById("style-north-btn").className="btn btn-primary",document.getElementById("style-south-btn").className="btn btn-secondary",it()}),(vt=document.getElementById("style-south-btn"))==null||vt.addEventListener("click",()=>{ot.setChartStyle("south"),document.getElementById("style-south-btn").className="btn btn-primary",document.getElementById("style-north-btn").className="btn btn-secondary",it()}),(H=document.getElementById("chart-tab-lagna"))==null||H.addEventListener("click",()=>{N="lagna",document.getElementById("chart-tab-lagna").className="btn btn-primary",document.getElementById("chart-tab-navamsa").className="btn btn-secondary",it()}),(Y=document.getElementById("chart-tab-navamsa"))==null||Y.addEventListener("click",()=>{N="navamsa",document.getElementById("chart-tab-navamsa").className="btn btn-primary",document.getElementById("chart-tab-lagna").className="btn btn-secondary",it()})}}function ia(o){let l=document.getElementById("astro-toast-notification");l||(l=document.createElement("div"),l.id="astro-toast-notification",l.className="astro-toast",document.body.appendChild(l)),l.textContent=o,l.classList.add("show"),setTimeout(()=>l.classList.remove("show"),3500)}export{ba as renderKundaliPage};
