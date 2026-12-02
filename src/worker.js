const routes = {
  "bulgaria": {
    "title": "Bulgaria",
    "tag": "December priority",
    "flag": "🇧🇬",
    "route": "India → Bulgaria",
    "summary": "For research visits, internships, projects and study in Bulgaria.",
    "steps": [
      "Confirm the visa category with your host and Bulgarian authorities. Short-stay C and long-stay D routes have different requirements.",
      "Check the official Bulgaria VFS India portal for the correct category and available application centre.",
      "Ask your university for an updated invitation and flexibility if the start date is at risk."
    ],
    "links": [
      [
        "Bulgaria MFA — India guidance",
        "https://www.mfa.bg/en/embassyinfo/india"
      ],
      [
        "Official VFS India — Bulgaria",
        "https://visa.vfsglobal.com/ind/en/bgr"
      ],
      [
        "Bulgaria visa rules",
        "https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria"
      ]
    ]
  },
  "usa": {
    "title": "United States",
    "tag": "Priority route",
    "flag": "🇺🇸",
    "route": "India → United States",
    "summary": "For study, exchange, internships and academic research.",
    "steps": [
      "Confirm the visa category with your sponsor; an approved J-1 exchange internship is different from F/M study.",
      "Use the official visa wizard and follow the embassy's appointment instructions.",
      "Check published interview wait times; these are estimates, not live slots or processing guarantees."
    ],
    "links": [
      [
        "Official visa wizard",
        "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/wizard.html"
      ],
      [
        "J visa / exchange guidance",
        "https://travel.state.gov/content/travel/en/us-visas/study/exchange.html"
      ],
      [
        "F/M student visa guidance",
        "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html"
      ],
      [
        "Official global visa wait times",
        "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html"
      ]
    ]
  },
  "uae-bulgaria": {
    "title": "Dubai / UAE → Bulgaria",
    "tag": "Eligibility check",
    "flag": "🇦🇪",
    "route": "UAE → Bulgaria",
    "summary": "Check the difference between airport transit, a visit to the UAE and applying as a UAE resident.",
    "steps": [
      "If merely transiting through Dubai, verify transit and entry requirements with your airline and UAE authorities; the Bulgarian visa must be appropriate for your destination.",
      "Do not travel to Dubai solely to secure a Bulgarian appointment unless the consulate confirms jurisdiction and eligibility in writing.",
      "For an eligible UAE-based applicant, short-stay C applications are generally handled through VFS UAE; long-stay D appointments follow the Dubai consulate's official instructions."
    ],
    "links": [
      [
        "Bulgarian Consulate in Dubai",
        "https://www.mfa.bg/en/embassies/uaegc"
      ],
      [
        "Official VFS UAE — Bulgaria",
        "https://visa.vfsglobal.com/are/en/bgr/"
      ],
      [
        "Bulgaria visa rules",
        "https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria"
      ],
      [
        "UAE Ministry of Foreign Affairs",
        "https://www.mofa.gov.ae/"
      ]
    ]
  },
  "latvia": {
    "title": "Latvia",
    "tag": "Student route",
    "flag": "🇱🇻",
    "route": "India → Latvia",
    "summary": "For academic visits, research and longer study programmes.",
    "steps": [
      "Confirm short-stay or national visa/residence requirements with the host and official authorities.",
      "Latvia's embassy guidance for study visa submissions in India directs applicants to VFS and lists its appointment call centre.",
      "For a long-stay study route, ask the host whether residence approval is needed before submission."
    ],
    "links": [
      [
        "Latvia Embassy — student guidance",
        "https://www2.mfa.gov.lv/en/newdelhi/consular-section/applying-for-a-long-stay-visa/students"
      ],
      [
        "Latvia Embassy — consular information",
        "https://www2.mfa.gov.lv/en/newdelhi/consular-section"
      ],
      [
        "Official VFS India — Latvia",
        "https://visa.vfsglobal.com/ind/en/lva"
      ]
    ]
  },
  "bosnia": {
    "title": "Bosnia and Herzegovina",
    "tag": "Student route",
    "flag": "🇧🇦",
    "route": "India → Bosnia and Herzegovina",
    "summary": "Official-source guidance for Indian students travelling for internships, research and academic projects.",
    "steps": [
      "Indian ordinary passport holders generally need a Bosnian visa unless a documented exemption applies. Confirm your permitted activity and length of stay with the consular mission and host university.",
      "The Indian Embassy in Budapest advises that a valid multiple-entry Schengen visa or qualifying residence permit issued by a Schengen/EU country or the United States may permit entry without a separate Bosnian visa, subject to applicable conditions. Confirm before travelling; do not assume that a US visitor visa alone qualifies.",
      "The Bosnia and Herzegovina Border Police describes limits of 30 days per continuous stay and 90 days within 180 days under its qualifying-document exemption, within the document validity. This is not automatic permission to undertake an internship or work.",
      "If you require a separate visa, ask the Bosnia and Herzegovina mission in India for the current application procedure, appointment channel and category. Request an invitation and any required supporting documents from your host. Do not submit passport data to an unverified website."
    ],
    "links": [
      [
        "Embassy of India — Bosnia travel advisory",
        "https://www.eoibudapest.gov.in/page/visiting-bosnia-and-herzegovina-tips/"
      ],
      [
        "Bosnia and Herzegovina Ministry of Foreign Affairs — visa information",
        "https://www.mvp.gov.ba/en/visa"
      ],
      [
        "Official Border Police — entry conditions",
        "https://www.granpol.gov.ba/en/org_cmkoqebly0cvvio3un4ip4k59_639052707654704632"
      ],
      [
        "Service for Foreigners’ Affairs — entry guidance",
        "https://sps.gov.ba/en/information-for-foreigners/entry-of-aliens-to-bih/"
      ],
      [
        "Foreign Ministry — diplomatic mission directory",
        "https://www.mvp.gov.ba/en/diplomatic-consular-offices-of-bosnia-and-herzegovina-in-the-world"
      ]
    ],
    "sourceReview": "2026-12-02",
    "automationPermission": "unverified"
  }
};
function assess(key,date,mode,now){
if(!Object.prototype.hasOwnProperty.call(routes,key))return null;
if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
const d=Date.parse(date+"T00:00:00Z");
if(!Number.isFinite(d)||new Date(d).toISOString().slice(0,10)!==date)return null;
const days=Math.round((d-Date.parse(now+"T00:00:00Z"))/86400000);
let message=days<0?"The start date has passed. Contact your host about a revised date.":days<=30?"Time-sensitive: contact your host and official visa channel today. Ask about any authorized urgent process and a revised start date.": "Start the official visa process promptly and verify timelines with your host.";
if(key==="uae-bulgaria")message+=" "+(mode==="resident"?"Confirm the consulate accepts your residence status and visa category before booking.":mode==="transit"?"Transit is not permission to lodge a visa application in Dubai. Check airline transit rules.":"Do not assume a UAE visit grants application eligibility; obtain written consular confirmation before travel.");
return {days,message};
}

const version="0.3.0", reviewed="2026-12-02";
const css=`*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f7f4;color:#163337;font:16px/1.6 system-ui,sans-serif}a{color:#075e54;text-underline-offset:4px}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #de9740;outline-offset:4px}.wrap{width:min(1120px,calc(100% - 40px));margin:auto}header{background:#fff;border-bottom:1px solid #dce5df}nav{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;padding:20px 0}nav a{font-weight:650;text-decoration:none}.brand{font-size:26px;letter-spacing:-1.5px;color:#163337}.navlinks{display:flex;gap:20px;flex-wrap:wrap;font-size:14px}.hero{background:#0b3937;color:#f7faf5;padding:66px 0 52px}.hero p{max-width:740px;color:#d2e7dc;font-size:19px}.hero .eyebrow{color:#a7dbbe;font-size:12px}.hero h1{font-size:clamp(43px,7vw,76px);line-height:1.03;letter-spacing:-.055em;margin:15px 0 20px;max-width:850px}.eyebrow{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:750;color:#176b5e}.btn{display:inline-block;background:#0a6155;color:white;padding:12px 19px;border-radius:7px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font:inherit;font-weight:700}.hero .btn{background:#d0e9a3;color:#18382b}.hero .secondary{background:transparent;border:1px solid #8daea1;color:white;margin-left:8px}.section{padding:34px 0}h2{font-size:29px;line-height:1.2;letter-spacing:-.035em}h3{font-size:22px;line-height:1.2;letter-spacing:-.025em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:16px}.card{background:white;border:1px solid #dce5df;border-radius:13px;padding:22px;display:flex;flex-direction:column;align-items:flex-start}.card h3{margin:10px 0 3px}.card p{color:#506462}.card a{margin-top:auto;font-weight:700}.flag{font-size:30px}.tag{font-size:12px;background:#e9f3e6;color:#17594c;border-radius:5px;padding:4px 8px;font-weight:700}.urgent{background:#fff3d9;border:1px solid #ebd59a;border-radius:12px;padding:20px;margin-top:25px}.muted{color:#516765;font-size:14px}.panel{background:white;border:1px solid #dce5df;border-radius:13px;padding:25px;margin:18px 0}form{display:grid;gap:15px;max-width:620px}label{font-weight:650;display:block}input,select{width:100%;padding:10px;border:1px solid #9cb3aa;border-radius:6px;background:white;font:inherit;margin-top:4px}footer{border-top:1px solid #dce5df;padding:25px 0;color:#516765;font-size:14px}.list li{margin-bottom:14px}.status{font-size:13px;font-weight:650;color:#506462}.skip{position:absolute;left:-1000px}.skip:focus{left:15px;top:10px;background:white;padding:10px;z-index:2}`;
function page(title,body){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="IITian-led open-source initiative for fair access to global academic opportunities."><title>'+title+' | OSHOK.org</title><style>'+css+'</style></head><body><a class="skip" href="#main">Skip to content</a><header><nav class="wrap"><a class="brand" href="/">OSHOK.org</a><div class="navlinks"><a href="/global">Global VFS finder</a><a href="/visa">Visa tools</a><a href="/planner">Deadline planner</a><a href="/status">Status</a><a href="https://github.com/visa-yes/visa">GitHub ↗</a></div></nav></header><main id="main">'+body+'</main><footer><div class="wrap"><strong>OSHOK.org</strong> · An independent IITian-led open-source initiative for students everywhere.<br>Not affiliated with or endorsed by any IIT, government, embassy or visa provider. <a href="https://github.com/visa-yes/visa">Open source</a> · <a href="/api/v1/routes">Public data API</a></div></footer></body></html>';}
function cards(){return Object.entries(routes).map(([k,r])=>'<article class="card"><span class="flag" aria-hidden="true">'+r.flag+'</span><span class="tag">'+r.tag+'</span><h3>'+r.title+'</h3><span class="muted">'+r.route+'</span><p>'+r.summary+'</p><a href="/visa/'+k+'">Open route guide →</a></article>').join("");}
function routePage(key){const r=routes[key];return page(r.title,'<div class="wrap section"><a href="/visa">← All routes</a><p class="eyebrow">'+r.tag+' · '+r.route+'</p><h2>'+r.title+'</h2><p>'+r.summary+'</p><div class="panel"><h3>What to do next</h3><ol class="list">'+r.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><a class="btn" href="/planner?route='+key+'">Plan your deadline</a></div><div class="panel"><h3>Official sources</h3><ul class="list">'+r.links.map(l=>'<li><a href="'+l[1]+'">'+l[0]+' ↗</a></li>').join('')+'</ul><p class="muted">Source review: '+(r.sourceReview||reviewed)+'. Follow the latest official instructions. Automation permission: not established. No live slot data or guaranteed appointment.</p></div></div>');}
function planner(params){const key=params.get("route")||"bulgaria", date=params.get("date")||"", mode=params.get("mode")||"unknown", result=date?assess(key,date,mode,new Date().toISOString().slice(0,10)):null;return page("Deadline planner",'<div class="wrap section"><p class="eyebrow">Student tools / 01</p><h2>Academic deadline planner</h2><p>Get a practical next-step plan. This is not a visa eligibility decision or processing-time forecast.</p><div class="panel"><form method="get" action="/planner"><label>Destination route<select name="route">'+Object.entries(routes).map(([k,r])=>'<option value="'+k+'"'+(key===k?' selected':'')+'>'+r.route+'</option>').join('')+'</select></label><label>Programme start date<input name="date" type="date" required value="'+(/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'')+'"></label><label>For UAE route only<select name="mode">'+[["unknown","Not sure / visitor"],["resident","UAE resident"],["transit","Airport transit only"]].map(([k,v])=>'<option value="'+k+'"'+(mode===k?' selected':'')+'>'+v+'</option>').join('')+'</select></label><button class="btn">Generate my action plan</button></form><p class="muted">No account or identity required. The selected route and date are sent in the URL; do not enter personal identifiers.</p></div>'+(result?'<div class="urgent"><h3>'+ (result.days>=0?result.days+' days until programme start':'Programme start date passed')+'</h3><p>'+result.message+'</p><a href="/visa/'+key+'">Open official route guide →</a></div>':date?'<p>Enter a valid route and calendar date.</p>':'')+'</div>');}
function home(){return page("Equal access. Global opportunities.",'<section class="hero"><div class="wrap"><p class="eyebrow">Independent • IITian-led • Open source</p><h1>Talent should cross borders. Barriers should not.</h1><p>Built by IITians for students everywhere. Find reliable visa guidance, navigate academic deadlines, and access official appointment channels without paid priority or slot resellers.</p><a class="btn" href="/global">Find your global visa route</a><a class="btn secondary" href="https://github.com/visa-yes/visa">Contribute ↗</a></div></section><div class="wrap"><aside class="urgent"><strong>December 2026 focus: Bulgaria</strong><p>Travelling for an internship or research project this month? Start with the official Bulgaria route and your academic deadline plan.</p><a href="/visa/bulgaria">Bulgaria guide →</a> · <a href="/planner?route=bulgaria">Plan your deadline →</a></aside><section class="section"><p class="eyebrow">Five priority guides · Global finder available</p><h2>Find your next step</h2><div class="grid">'+cards()+'</div></section><section class="section"><h2>Fair access, by design</h2><div class="grid"><article class="card"><h3>Official first</h3><p>Source-linked guidance, with clear limits and review dates.</p></article><article class="card"><h3>Student first</h3><p>Free tools, no paid priority, no fake identities and no slot resale.</p></article><article class="card"><h3>Open collaboration</h3><p>Public code, transparent roadmap and contributions from around the world.</p></article></div><p class="status">Foundation release '+version+' · Route guides and planner available. Live alerts and booking are not active.</p></section></div>');}

const countryCodes=["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
const footprint={
  "IN": [
    "DZ",
    "AU",
    "AT",
    "BE",
    "BG",
    "CA",
    "CN",
    "HR",
    "CY",
    "CZ",
    "DK",
    "DO",
    "EG",
    "EE",
    "FI",
    "FR",
    "GE",
    "DE",
    "GR",
    "HU",
    "IS",
    "IE",
    "IT",
    "JP",
    "KR",
    "LV",
    "LB",
    "LT",
    "LU",
    "MT",
    "MD",
    "ME",
    "MA",
    "NZ",
    "NO",
    "PT",
    "PL",
    "SA",
    "SG",
    "SI",
    "SK",
    "ZA",
    "SR",
    "SE",
    "CH",
    "TH",
    "NL",
    "TR",
    "UA",
    "AE",
    "GB",
    "US"
  ],
  "UZ": [
    "AT",
    "BG",
    "CZ",
    "HR",
    "EE",
    "FI",
    "GR",
    "HU",
    "IE",
    "IL",
    "IT",
    "LV",
    "LT",
    "ME",
    "SA",
    "SR",
    "SK",
    "CH",
    "GB",
    "AE",
    "MT"
  ],
  "BD": [
    "DK",
    "FR",
    "GE",
    "DE",
    "HU",
    "IT",
    "JP",
    "MT",
    "ME",
    "SR",
    "SE",
    "NL",
    "UA",
    "GB",
    "SA"
  ],
  "BA": [
    "AU",
    "CA",
    "LT",
    "SA",
    "SI",
    "SR",
    "SE",
    "GB",
    "US"
  ],
  "PY": [
    "CA",
    "IT",
    "SR"
  ],
  "NI": [
    "CA",
    "SR"
  ],
  "HN": [
    "CA",
    "SR"
  ],
  "GT": [
    "CA",
    "SR"
  ],
  "SV": [
    "CA",
    "SR"
  ],
  "CR": [
    "CA",
    "SR"
  ],
  "PE": [
    "AU",
    "CA",
    "IE",
    "SR",
    "TH",
    "AE",
    "GB"
  ],
  "MM": [
    "AU",
    "CA",
    "DE",
    "JP",
    "NO",
    "SR",
    "SE",
    "NL",
    "GB"
  ],
  "MW": [
    "NO",
    "SR",
    "GB"
  ],
  "UA": [
    "CA",
    "DK",
    "LT",
    "SR",
    "GB",
    "US"
  ],
  "AM": [
    "AT",
    "CA",
    "HR",
    "CY",
    "GR",
    "LV",
    "LT",
    "ME",
    "SK",
    "SR",
    "GB",
    "US"
  ],
  "GE": [
    "CA",
    "CY",
    "IE",
    "LT",
    "SR",
    "GB",
    "US"
  ],
  "AE": [
    "BG"
  ],
  "ES": [
    "CA",
    "DO",
    "NL",
    "LR",
    "SA",
    "SR",
    "GB"
  ],
  "GN": [
    "CA",
    "SA",
    "SR"
  ],
  "CI": [
    "BE",
    "CA",
    "FR",
    "IT",
    "NO",
    "SA",
    "CH",
    "UA",
    "AE",
    "GB",
    "SR"
  ],
  "MD": [
    "CA",
    "IL",
    "LT",
    "SR",
    "UA",
    "GB",
    "US"
  ]
};
const globalGuides={"IN-BG":"/visa/bulgaria","IN-US":"/visa/usa","AE-BG":"/visa/uae-bulgaria","IN-LV":"/visa/latvia","IN-BA":"/visa/bosnia"};
function lookupGlobal(from,to){if(!countryCodes.includes(from)||!countryCodes.includes(to)||from===to)return null;const guide=globalGuides[from+"-"+to]||null;return {from,to,provider:"VFS Global",status:(footprint[from]||[]).includes(to)?"footprint-listed":"unverified",source:"https://www.vfsglobal.com/en/general/footprint-map.html",officialSelector:"https://www.vfsglobal.com/en/individuals",guide,automationPermission:"unverified",liveAvailability:"unknown",checked:"2026-12-02"};}
const regionNames=new Intl.DisplayNames(["en"],{type:"region"});
const countryName=(code)=>regionNames.of(code)||code;
function globalFinder(params){const from=params.get("from")||"IN",to=params.get("to")||"BG",result=lookupGlobal(from,to);const opts=(selected)=>countryCodes.map(c=>[c,countryName(c)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>'<option value="'+c+'"'+(c===selected?' selected':'')+'>'+n+'</option>').join("");const resultHtml=result?'<div class="panel"><p class="eyebrow">'+(result.status==="footprint-listed"?"Listed in VFS footprint — check service category":"Provider coverage not verified")+'</p><h3>'+countryName(from)+' → '+countryName(to)+'</h3><p>'+ (result.status==="footprint-listed"?"VFS lists a service for this country pair. It may be visa processing, biometrics, eVisa, passport or another limited service; this is not confirmation of student visa eligibility or available appointments.":"Our registry has not confirmed VFS service for this pair. Use the official selector or contact the relevant diplomatic mission.")+'</p><p>Select your country of lawful residence/application and destination on the official site. Check your visa category and jurisdiction before travelling.</p><a class="btn" href="'+result.officialSelector+'">Open official VFS selector ↗</a> <a href="'+result.source+'">Official footprint ↗</a>'+(result.guide?'<p><a href="'+result.guide+'">Read OSHOK priority route guide →</a></p>':'')+'<p class="muted">Live slots: unknown · Automation permission: unverified · No booking performed.</p><p><a href="/api/v1/vfs/route?from='+from+'&amp;to='+to+'">Route JSON</a></p></div>':'<p>Select two different valid countries or territories.</p>';return page("Global VFS route finder",'<div class="wrap section"><p class="eyebrow">From anywhere to anywhere</p><h2>Global visa route finder</h2><p>Choose the country where you are eligible to apply and your destination. All 249 ISO country and territory codes are selectable; not all pairs have VFS services.</p><div class="panel"><form method="get" action="/global"><label>Applying from<select name="from">'+opts(from)+'</select></label><label>Going to<select name="to">'+opts(to)+'</select></label><button class="btn">Find official route</button></form></div>'+resultHtml+'<div class="panel"><h3>Registry coverage</h3><p>'+Object.values(footprint).reduce((n,v)=>n+v.length,0)+' footprint-listed pairs from '+Object.keys(footprint).length+' origins in the initial evidence registry. Other pairs remain unverified, not unsupported.</p><p><a href="https://github.com/visa-yes/visa/issues">Help verify a route on GitHub ↗</a></p></div></div>');}

export default {async fetch(request){const u=new URL(request.url),p=u.pathname.replace(/\/$/,"")||"/",head=request.method==="HEAD";const headers={"content-type":"text/html; charset=utf-8","x-content-type-options":"nosniff","referrer-policy":"no-referrer","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'","cache-control":"public, max-age=120"};if(!["GET","HEAD"].includes(request.method))return new Response(null,{status:405,headers:{allow:"GET, HEAD"}});if(p==="/api/v1/vfs/route"||p==="/api/v1/vfs/coverage"){const data=p.endsWith("/route")?lookupGlobal(u.searchParams.get("from"),u.searchParams.get("to")):{version,source:"https://www.vfsglobal.com/en/general/footprint-map.html",reviewed:"2026-12-02",countryCodes,footprint,status:"partial-footprint-registry",automationPermission:"unverified"};return new Response(head?null:JSON.stringify(data||{error:"Invalid or same-country route"},null,2),{status:data?200:400,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","access-control-allow-origin":"*"}});}if(p==="/health"||p==="/api/v1/routes"){const data=p==="/health"?{status:"ok",version,liveBooking:false,liveAlerts:false}:{version,reviewed,automation:"not-authorized-or-verified",routes};return new Response(head?null:JSON.stringify(data,null,2),{headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","access-control-allow-origin":"*"}});}let body,status=200;if(p==="/")body=home();else if(p==="/global"){body=globalFinder(u.searchParams);headers["cache-control"]="no-store";}else if(p==="/visa")body=page("Visa tools",'<div class="wrap section"><p class="eyebrow">Official-source directory</p><h2>Visa route guides</h2><div class="grid">'+cards()+'</div></div>');else if(p==="/planner"){body=planner(u.searchParams);headers["cache-control"]="no-store";}else if(p==="/status")body=page("Status",'<div class="wrap section"><h2>Service status</h2><div class="panel"><p>Release '+version+'</p><p>Global VFS route finder, priority route directory and deadline planner: available. Registry verification is partial.</p><p>Live slot monitoring, notification delivery and automated booking: not enabled. Provider permissions have not been verified.</p><p>Sources reviewed '+reviewed+'.</p></div></div>');else if(p.startsWith("/visa/")&&Object.prototype.hasOwnProperty.call(routes,p.slice(6)))body=routePage(p.slice(6));else{status=404;body=page("Not found",'<div class="wrap section"><h2>Page not found</h2><a href="/">Return home</a></div>');}return new Response(head?null:body,{status,headers});}};
