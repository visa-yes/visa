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

const version="0.4.0", reviewed="2026-12-02";
const css=`*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f7f4;color:#163337;font:16px/1.6 system-ui,sans-serif}a{color:#075e54;text-underline-offset:4px}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #de9740;outline-offset:4px}.wrap{width:min(1120px,calc(100% - 40px));margin:auto}header{background:#fff;border-bottom:1px solid #dce5df}nav{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;padding:20px 0}nav a{font-weight:650;text-decoration:none}.brand{font-size:26px;letter-spacing:-1.5px;color:#163337}.navlinks{display:flex;gap:20px;flex-wrap:wrap;font-size:14px}.hero{background:#0b3937;color:#f7faf5;padding:66px 0 52px}.hero p{max-width:740px;color:#d2e7dc;font-size:19px}.hero .eyebrow{color:#a7dbbe;font-size:12px}.hero h1{font-size:clamp(43px,7vw,76px);line-height:1.03;letter-spacing:-.055em;margin:15px 0 20px;max-width:850px}.eyebrow{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:750;color:#176b5e}.btn{display:inline-block;background:#0a6155;color:white;padding:12px 19px;border-radius:7px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font:inherit;font-weight:700}.hero .btn{background:#d0e9a3;color:#18382b}.hero .secondary{background:transparent;border:1px solid #8daea1;color:white;margin-left:8px}.section{padding:34px 0}h2{font-size:29px;line-height:1.2;letter-spacing:-.035em}h3{font-size:22px;line-height:1.2;letter-spacing:-.025em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:16px}.card{background:white;border:1px solid #dce5df;border-radius:13px;padding:22px;display:flex;flex-direction:column;align-items:flex-start}.card h3{margin:10px 0 3px}.card p{color:#506462}.card a{margin-top:auto;font-weight:700}.flag{font-size:30px}.tag{font-size:12px;background:#e9f3e6;color:#17594c;border-radius:5px;padding:4px 8px;font-weight:700}.urgent{background:#fff3d9;border:1px solid #ebd59a;border-radius:12px;padding:20px;margin-top:25px}.muted{color:#516765;font-size:14px}.panel{background:white;border:1px solid #dce5df;border-radius:13px;padding:25px;margin:18px 0}form{display:grid;gap:15px;max-width:620px}label{font-weight:650;display:block}input,select{width:100%;padding:10px;border:1px solid #9cb3aa;border-radius:6px;background:white;font:inherit;margin-top:4px}footer{border-top:1px solid #dce5df;padding:25px 0;color:#516765;font-size:14px}.list li{margin-bottom:14px}.status{font-size:13px;font-weight:650;color:#506462}.skip{position:absolute;left:-1000px}.skip:focus{left:15px;top:10px;background:white;padding:10px;z-index:2}`;
function page(title,body){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="IITian-led open-source initiative for fair access to global academic opportunities."><title>'+title+' | OSHOK.org</title><style>'+css+'</style></head><body><a class="skip" href="#main">Skip to content</a><header><nav class="wrap"><a class="brand" href="/">OSHOK.org</a><div class="navlinks"><a href="/extension">Chrome extension</a><a href="/global">Global VFS finder</a><a href="/visa">Visa tools</a><a href="/planner">Deadline planner</a><a href="/status">Status</a><a href="https://github.com/visa-yes/visa">GitHub ↗</a></div></nav></header><main id="main">'+body+'</main><footer><div class="wrap"><strong>OSHOK.org</strong> · An independent IITian-led open-source initiative for students everywhere.<br>Not affiliated with or endorsed by any IIT, government, embassy or visa provider. <a href="https://github.com/visa-yes/visa">Open source</a> · <a href="/api/v1/routes">Public data API</a></div></footer></body></html>';}
function cards(){return Object.entries(routes).map(([k,r])=>'<article class="card"><span class="flag" aria-hidden="true">'+r.flag+'</span><span class="tag">'+r.tag+'</span><h3>'+r.title+'</h3><span class="muted">'+r.route+'</span><p>'+r.summary+'</p><a href="/visa/'+k+'">Open route guide →</a></article>').join("");}
function routePage(key){const r=routes[key];return page(r.title,'<div class="wrap section"><a href="/visa">← All routes</a><p class="eyebrow">'+r.tag+' · '+r.route+'</p><h2>'+r.title+'</h2><p>'+r.summary+'</p><div class="panel"><h3>What to do next</h3><ol class="list">'+r.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><a class="btn" href="/planner?route='+key+'">Plan your deadline</a></div><div class="panel"><h3>Official sources</h3><ul class="list">'+r.links.map(l=>'<li><a href="'+l[1]+'">'+l[0]+' ↗</a></li>').join('')+'</ul><p class="muted">Source review: '+(r.sourceReview||reviewed)+'. Follow the latest official instructions. Automation permission: not established. No live slot data or guaranteed appointment.</p></div></div>');}
function planner(params){const key=params.get("route")||"bulgaria", date=params.get("date")||"", mode=params.get("mode")||"unknown", result=date?assess(key,date,mode,new Date().toISOString().slice(0,10)):null;return page("Deadline planner",'<div class="wrap section"><p class="eyebrow">Student tools / 01</p><h2>Academic deadline planner</h2><p>Get a practical next-step plan. This is not a visa eligibility decision or processing-time forecast.</p><div class="panel"><form method="get" action="/planner"><label>Destination route<select name="route">'+Object.entries(routes).map(([k,r])=>'<option value="'+k+'"'+(key===k?' selected':'')+'>'+r.route+'</option>').join('')+'</select></label><label>Programme start date<input name="date" type="date" required value="'+(/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'')+'"></label><label>For UAE route only<select name="mode">'+[["unknown","Not sure / visitor"],["resident","UAE resident"],["transit","Airport transit only"]].map(([k,v])=>'<option value="'+k+'"'+(mode===k?' selected':'')+'>'+v+'</option>').join('')+'</select></label><button class="btn">Generate my action plan</button></form><p class="muted">No account or identity required. The selected route and date are sent in the URL; do not enter personal identifiers.</p></div>'+(result?'<div class="urgent"><h3>'+ (result.days>=0?result.days+' days until programme start':'Programme start date passed')+'</h3><p>'+result.message+'</p><a href="/visa/'+key+'">Open official route guide →</a></div>':date?'<p>Enter a valid route and calendar date.</p>':'')+'</div>');}
function home(){return page("Equal access. Global opportunities.",'<section class="hero"><div class="wrap"><p class="eyebrow">Independent • IITian-led • Open source</p><h1>Talent should cross borders. Barriers should not.</h1><p>Built by IITians for students everywhere. Find reliable visa guidance, navigate academic deadlines, and access official appointment channels without paid priority or slot resellers.</p><a class="btn" href="/global">Find your global visa route</a><a class="btn secondary" href="https://github.com/visa-yes/visa">Contribute ↗</a></div></section><div class="wrap"><section class="panel"><p class="eyebrow">New · Free browser extension</p><h2>OSHOK Global Visa Companion</h2><p>Find worldwide visa routes and keep your academic deadline close at hand. Install our open-source Chrome developer preview.</p><a class="btn" href="/downloads/oshok-chrome-0.1.0.zip">Download Chrome extension</a> <a href="/extension">Installation guide →</a></section><aside class="urgent"><strong>December 2026 focus: Bulgaria</strong><p>Travelling for an internship or research project this month? Start with the official Bulgaria route and your academic deadline plan.</p><a href="/visa/bulgaria">Bulgaria guide →</a> · <a href="/planner?route=bulgaria">Plan your deadline →</a></aside><section class="section"><p class="eyebrow">Five priority guides · Global finder available</p><h2>Find your next step</h2><div class="grid">'+cards()+'</div></section><section class="section"><h2>Fair access, by design</h2><div class="grid"><article class="card"><h3>Official first</h3><p>Source-linked guidance, with clear limits and review dates.</p></article><article class="card"><h3>Student first</h3><p>Free tools, no paid priority, no fake identities and no slot resale.</p></article><article class="card"><h3>Open collaboration</h3><p>Public code, transparent roadmap and contributions from around the world.</p></article></div><p class="status">Foundation release '+version+' · Route guides and planner available. Live alerts and booking are not active.</p></section></div>');}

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


const extensionZipBase64="UEsDBBQAAAgAAAAAgl1IohzOcwEAAHMBAAANAAAAbWFuaWZlc3QuanNvbnsKICAibWFuaWZlc3RfdmVyc2lvbiI6IDMsCiAgIm5hbWUiOiAiT1NIT0sg4oCUIEdsb2JhbCBWaXNhIENvbXBhbmlvbiIsCiAgInZlcnNpb24iOiAiMC4xLjAiLAogICJkZXNjcmlwdGlvbiI6ICJJSVRpYW4tbGVkIG9wZW4tc291cmNlIHZpc2Egcm91dGUgZmluZGVyIGFuZCBhY2FkZW1pYyBkZWFkbGluZSBjb21wYW5pb24uIiwKICAiYWN0aW9uIjogewogICAgImRlZmF1bHRfcG9wdXAiOiAicG9wdXAuaHRtbCIsCiAgICAiZGVmYXVsdF90aXRsZSI6ICJPU0hPSyBWaXNhIENvbXBhbmlvbiIKICB9LAogICJob21lcGFnZV91cmwiOiAiaHR0cHM6Ly9vc2hvay5vcmcvZXh0ZW5zaW9uIiwKICAibWluaW11bV9jaHJvbWVfdmVyc2lvbiI6ICIxMTAiCn0KUEsDBBQAAAgAAAAAgl2kkcCO1AUAANQFAAAKAAAAcG9wdXAuaHRtbDwhZG9jdHlwZSBodG1sPjxodG1sIGxhbmc9ImVuIj48aGVhZD48bWV0YSBjaGFyc2V0PSJ1dGYtOCI+PG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEiPjx0aXRsZT5PU0hPSyBWaXNhIENvbXBhbmlvbjwvdGl0bGU+PGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSJwb3B1cC5jc3MiPjwvaGVhZD48Ym9keT48aGVhZGVyPjxzbWFsbD5JSVRJQU4tTEVEIMK3IE9QRU4gU09VUkNFPC9zbWFsbD48aDE+T1NIT0s8c3Bhbj4ub3JnPC9zcGFuPjwvaDE+PHA+RnJvbSBhbnl3aGVyZSB0byBhbnl3aGVyZS48L3A+PC9oZWFkZXI+PG1haW4+PGxhYmVsPkFwcGx5aW5nIGZyb208c2VsZWN0IGlkPSJmcm9tIj48L3NlbGVjdD48L2xhYmVsPjxsYWJlbD5Hb2luZyB0bzxzZWxlY3QgaWQ9InRvIj48L3NlbGVjdD48L2xhYmVsPjxidXR0b24gaWQ9ImZpbmQiPkZpbmQgb2ZmaWNpYWwgdmlzYSByb3V0ZSDihpc8L2J1dHRvbj48ZGl2IGNsYXNzPSJsaW5rcyI+PGEgaWQ9Imd1aWRlIiBoaWRkZW4gdGFyZ2V0PSJfYmxhbmsiIHJlbD0ibm9yZWZlcnJlciBub29wZW5lciI+UHJpb3JpdHkgY291bnRyeSBndWlkZSDihpc8L2E+PGEgaHJlZj0iaHR0cHM6Ly93d3cudmZzZ2xvYmFsLmNvbS9lbi9pbmRpdmlkdWFscyIgdGFyZ2V0PSJfYmxhbmsiIHJlbD0ibm9yZWZlcnJlciBub29wZW5lciI+T2ZmaWNpYWwgVkZTIHNlbGVjdG9yIOKGlzwvYT48L2Rpdj48aHI+PGxhYmVsPkFjYWRlbWljIHN0YXJ0IGRhdGUgKG9wdGlvbmFsKTxpbnB1dCBpZD0iZGF0ZSIgdHlwZT0iZGF0ZSI+PC9sYWJlbD48cCBpZD0iY291bnQiIGFyaWEtbGl2ZT0icG9saXRlIj48L3A+PGJ1dHRvbiBjbGFzcz0ic2Vjb25kYXJ5IiBpZD0ic2F2ZSI+U2F2ZSByb3V0ZSAmIGRhdGUgbG9jYWxseTwvYnV0dG9uPjxidXR0b24gY2xhc3M9InNlY29uZGFyeSIgaWQ9ImNsZWFyIj5DbGVhciBzYXZlZCBkZXRhaWxzPC9idXR0b24+PHAgaWQ9InN0YXR1cyIgcm9sZT0ic3RhdHVzIj48L3A+PHNtYWxsPkd1aWRhbmNlIG9ubHkuIE5vIGxpdmUgc2xvdHMsIGF1dG9tYXRlZCBib29raW5nLCBvciBiYWNrZ3JvdW5kIHNjYW5uaW5nLiBBcHBsaWNhdGlvbiBqdXJpc2RpY3Rpb24gbXVzdCBiZSBjb25maXJtZWQuIE5vdGhpbmcgaXMgc2VudCB1bnRpbCB5b3Ugb3BlbiBhIGxpbmsuPC9zbWFsbD48L21haW4+PGZvb3Rlcj48YSBocmVmPSJodHRwczovL29zaG9rLm9yZy9leHRlbnNpb24iIHRhcmdldD0iX2JsYW5rIiByZWw9Im5vcmVmZXJyZXIgbm9vcGVuZXIiPkhlbHAgJiB1cGRhdGVzPC9hPiDCtyA8YSBocmVmPSJodHRwczovL2dpdGh1Yi5jb20vdmlzYS15ZXMvdmlzYS90cmVlL21haW4vZXh0ZW5zaW9ucy9jaHJvbWUiIHRhcmdldD0iX2JsYW5rIiByZWw9Im5vcmVmZXJyZXIgbm9vcGVuZXIiPlNvdXJjZSBjb2RlPC9hPjwvZm9vdGVyPjxzY3JpcHQgc3JjPSJwb3B1cC5qcyI+PC9zY3JpcHQ+PC9ib2R5PjwvaHRtbD5QSwMEFAAACAAAAACCXfZUBGvRBAAA0QQAAAkAAABwb3B1cC5jc3Mqe2JveC1zaXppbmc6Ym9yZGVyLWJveH1ib2R5e3dpZHRoOjM1MHB4O21hcmdpbjowO2JhY2tncm91bmQ6I2Y1ZjdmNDtjb2xvcjojMTgzYjM2O2ZvbnQ6MTRweC8xLjQ1IHN5c3RlbS11aSxzYW5zLXNlcmlmfWhlYWRlcntiYWNrZ3JvdW5kOiMwYjM5Mzc7Y29sb3I6I2ZmZjtwYWRkaW5nOjE3cHggMjBweH1oZWFkZXIgc21hbGx7Zm9udC1zaXplOjEwcHg7bGV0dGVyLXNwYWNpbmc6MXB4O2NvbG9yOiNiN2RiYmV9aDF7bWFyZ2luOjRweCAwO2ZvbnQtc2l6ZToyOXB4O2xldHRlci1zcGFjaW5nOi0xLjJweH1oMSBzcGFue2NvbG9yOiNiN2RiYmV9aGVhZGVyIHB7bWFyZ2luOjA7Y29sb3I6I2Q0ZThkZn1tYWlue3BhZGRpbmc6MTZweCAyMHB4fWxhYmVse2Rpc3BsYXk6YmxvY2s7Zm9udC13ZWlnaHQ6NjUwO21hcmdpbi1ib3R0b206MTJweH1zZWxlY3QsaW5wdXR7ZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO2ZvbnQ6aW5oZXJpdDtwYWRkaW5nOjlweDtib3JkZXI6MXB4IHNvbGlkICNhOGJkYjU7Ym9yZGVyLXJhZGl1czo2cHg7YmFja2dyb3VuZDp3aGl0ZTttYXJnaW4tdG9wOjRweDtjb2xvcjojMTgzYjM2fWJ1dHRvbntkaXNwbGF5OmJsb2NrO3dpZHRoOjEwMCU7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czo3cHg7cGFkZGluZzoxMHB4O2JhY2tncm91bmQ6IzA3NWU1NDtjb2xvcjp3aGl0ZTtmb250OmluaGVyaXQ7Zm9udC13ZWlnaHQ6NzAwO2N1cnNvcjpwb2ludGVyO21hcmdpbjo4cHggMH1idXR0b246ZGlzYWJsZWR7b3BhY2l0eTouNTtjdXJzb3I6bm90LWFsbG93ZWR9LnNlY29uZGFyeXtiYWNrZ3JvdW5kOndoaXRlO2NvbG9yOiMwNzVlNTQ7Ym9yZGVyOjFweCBzb2xpZCAjYThiZGI1fWF7Y29sb3I6IzA3NWU1NDt0ZXh0LXVuZGVybGluZS1vZmZzZXQ6M3B4fS5saW5rcyBhe2Rpc3BsYXk6YmxvY2s7bWFyZ2luOjhweCAwfS5saW5rcyBhW2hpZGRlbl17ZGlzcGxheTpub25lfWhye2JvcmRlcjowO2JvcmRlci10b3A6MXB4IHNvbGlkICNkY2U1ZGY7bWFyZ2luOjE2cHggMH0jY291bnR7Zm9udC13ZWlnaHQ6NjUwO21pbi1oZWlnaHQ6MThweH0jc3RhdHVze2ZvbnQtc2l6ZToxMnB4O2NvbG9yOiMwNzVlNTR9c21hbGx7Y29sb3I6IzUwNjQ2Mn1mb290ZXJ7cGFkZGluZzoxMnB4IDIwcHg7Ym9yZGVyLXRvcDoxcHggc29saWQgI2RjZTVkZjtmb250LXNpemU6MTJweH06Zm9jdXMtdmlzaWJsZXtvdXRsaW5lOjNweCBzb2xpZCAjZGU5NzQwO291dGxpbmUtb2Zmc2V0OjJweH1QSwMEFAAACAAAAACCXZikD1D5DgAA+Q4AAAgAAABwb3B1cC5qcyJ1c2Ugc3RyaWN0IjsKY29uc3QgY29kZXM9WyJBRCIsIkFFIiwiQUYiLCJBRyIsIkFJIiwiQUwiLCJBTSIsIkFPIiwiQVEiLCJBUiIsIkFTIiwiQVQiLCJBVSIsIkFXIiwiQVgiLCJBWiIsIkJBIiwiQkIiLCJCRCIsIkJFIiwiQkYiLCJCRyIsIkJIIiwiQkkiLCJCSiIsIkJMIiwiQk0iLCJCTiIsIkJPIiwiQlEiLCJCUiIsIkJTIiwiQlQiLCJCViIsIkJXIiwiQlkiLCJCWiIsIkNBIiwiQ0MiLCJDRCIsIkNGIiwiQ0ciLCJDSCIsIkNJIiwiQ0siLCJDTCIsIkNNIiwiQ04iLCJDTyIsIkNSIiwiQ1UiLCJDViIsIkNXIiwiQ1giLCJDWSIsIkNaIiwiREUiLCJESiIsIkRLIiwiRE0iLCJETyIsIkRaIiwiRUMiLCJFRSIsIkVHIiwiRUgiLCJFUiIsIkVTIiwiRVQiLCJGSSIsIkZKIiwiRksiLCJGTSIsIkZPIiwiRlIiLCJHQSIsIkdCIiwiR0QiLCJHRSIsIkdGIiwiR0ciLCJHSCIsIkdJIiwiR0wiLCJHTSIsIkdOIiwiR1AiLCJHUSIsIkdSIiwiR1MiLCJHVCIsIkdVIiwiR1ciLCJHWSIsIkhLIiwiSE0iLCJITiIsIkhSIiwiSFQiLCJIVSIsIklEIiwiSUUiLCJJTCIsIklNIiwiSU4iLCJJTyIsIklRIiwiSVIiLCJJUyIsIklUIiwiSkUiLCJKTSIsIkpPIiwiSlAiLCJLRSIsIktHIiwiS0giLCJLSSIsIktNIiwiS04iLCJLUCIsIktSIiwiS1ciLCJLWSIsIktaIiwiTEEiLCJMQiIsIkxDIiwiTEkiLCJMSyIsIkxSIiwiTFMiLCJMVCIsIkxVIiwiTFYiLCJMWSIsIk1BIiwiTUMiLCJNRCIsIk1FIiwiTUYiLCJNRyIsIk1IIiwiTUsiLCJNTCIsIk1NIiwiTU4iLCJNTyIsIk1QIiwiTVEiLCJNUiIsIk1TIiwiTVQiLCJNVSIsIk1WIiwiTVciLCJNWCIsIk1ZIiwiTVoiLCJOQSIsIk5DIiwiTkUiLCJORiIsIk5HIiwiTkkiLCJOTCIsIk5PIiwiTlAiLCJOUiIsIk5VIiwiTloiLCJPTSIsIlBBIiwiUEUiLCJQRiIsIlBHIiwiUEgiLCJQSyIsIlBMIiwiUE0iLCJQTiIsIlBSIiwiUFMiLCJQVCIsIlBXIiwiUFkiLCJRQSIsIlJFIiwiUk8iLCJSUyIsIlJVIiwiUlciLCJTQSIsIlNCIiwiU0MiLCJTRCIsIlNFIiwiU0ciLCJTSCIsIlNJIiwiU0oiLCJTSyIsIlNMIiwiU00iLCJTTiIsIlNPIiwiU1IiLCJTUyIsIlNUIiwiU1YiLCJTWCIsIlNZIiwiU1oiLCJUQyIsIlREIiwiVEYiLCJURyIsIlRIIiwiVEoiLCJUSyIsIlRMIiwiVE0iLCJUTiIsIlRPIiwiVFIiLCJUVCIsIlRWIiwiVFciLCJUWiIsIlVBIiwiVUciLCJVTSIsIlVTIiwiVVkiLCJVWiIsIlZBIiwiVkMiLCJWRSIsIlZHIiwiVkkiLCJWTiIsIlZVIiwiV0YiLCJXUyIsIllFIiwiWVQiLCJaQSIsIlpNIiwiWlciXTsKZnVuY3Rpb24gZGVhZGxpbmUoZGF0ZSx0b2RheSl7aWYoIS9eXGR7NH0tXGR7Mn0tXGR7Mn0kLy50ZXN0KGRhdGUpKXJldHVybiBudWxsO2NvbnN0IHg9RGF0ZS5wYXJzZShkYXRlKyJUMDA6MDA6MDBaIikseT1EYXRlLnBhcnNlKHRvZGF5KyJUMDA6MDA6MDBaIik7aWYoIU51bWJlci5pc0Zpbml0ZSh4KXx8IU51bWJlci5pc0Zpbml0ZSh5KXx8bmV3IERhdGUoeCkudG9JU09TdHJpbmcoKS5zbGljZSgwLDEwKSE9PWRhdGUpcmV0dXJuIG51bGw7cmV0dXJuIE1hdGgucm91bmQoKHgteSkvODY0MDAwMDApO30KZnVuY3Rpb24gcm91dGVVUkwoZnJvbSx0byxjb2Rlcyl7cmV0dXJuIGNvZGVzLmluY2x1ZGVzKGZyb20pJiZjb2Rlcy5pbmNsdWRlcyh0bykmJmZyb20hPT10bz8iaHR0cHM6Ly9vc2hvay5vcmcvZ2xvYmFsP2Zyb209Iitmcm9tKyImdG89Iit0bzpudWxsO30KY29uc3QgZ3VpZGVzPXsiSU4tQkciOiJidWxnYXJpYSIsIklOLVVTIjoidXNhIiwiQUUtQkciOiJ1YWUtYnVsZ2FyaWEiLCJJTi1MViI6ImxhdHZpYSIsIklOLUJBIjoiYm9zbmlhIn07Y29uc3QgJD1pZD0+ZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpO2NvbnN0IGZyb209JCgiZnJvbSIpLHRvPSQoInRvIiksZGF0ZT0kKCJkYXRlIiksc3RhdHVzPSQoInN0YXR1cyIpLGtleT0ib3Nob2stcm91dGUtdjEiO2NvbnN0IG5hbWVzPW5ldyBJbnRsLkRpc3BsYXlOYW1lcyhbImVuIl0se3R5cGU6InJlZ2lvbiJ9KTtjb25zdCBsaXN0PWNvZGVzLm1hcChjPT5bYyxuYW1lcy5vZihjKXx8Y10pLnNvcnQoKGEsYik9PmFbMV0ubG9jYWxlQ29tcGFyZShiWzFdKSk7Zm9yKGNvbnN0IGVsIG9mIFtmcm9tLHRvXSl7Zm9yKGNvbnN0IFtjLG5dIG9mIGxpc3Qpe2NvbnN0IG9wdD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJvcHRpb24iKTtvcHQudmFsdWU9YztvcHQudGV4dENvbnRlbnQ9bjtlbC5hcHBlbmQob3B0KTt9fWZ1bmN0aW9uIHJlc2V0KCl7ZnJvbS52YWx1ZT0iSU4iO3RvLnZhbHVlPSJCRyI7ZGF0ZS52YWx1ZT0iIjt9cmVzZXQoKTt0cnl7Y29uc3Qgc2F2ZWQ9SlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpfHwibnVsbCIpO2lmKHNhdmVkJiZyb3V0ZVVSTChzYXZlZC5mcm9tLHNhdmVkLnRvLGNvZGVzKSl7ZnJvbS52YWx1ZT1zYXZlZC5mcm9tO3RvLnZhbHVlPXNhdmVkLnRvO2RhdGUudmFsdWU9dHlwZW9mIHNhdmVkLmRhdGU9PT0ic3RyaW5nIj9zYXZlZC5kYXRlOiIiO319Y2F0Y2h7fWZ1bmN0aW9uIHJlbmRlcigpe2NvbnN0IHVybD1yb3V0ZVVSTChmcm9tLnZhbHVlLHRvLnZhbHVlLGNvZGVzKTskKCJmaW5kIikuZGlzYWJsZWQ9IXVybDtjb25zdCBndWlkZT1ndWlkZXNbZnJvbS52YWx1ZSsiLSIrdG8udmFsdWVdOyQoImd1aWRlIikuaGlkZGVuPSFndWlkZTtpZihndWlkZSkkKCJndWlkZSIpLmhyZWY9Imh0dHBzOi8vb3Nob2sub3JnL3Zpc2EvIitndWlkZTtjb25zdCBub3c9bmV3IERhdGUoKSx0b2RheT1bbm93LmdldEZ1bGxZZWFyKCksU3RyaW5nKG5vdy5nZXRNb250aCgpKzEpLnBhZFN0YXJ0KDIsIjAiKSxTdHJpbmcobm93LmdldERhdGUoKSkucGFkU3RhcnQoMiwiMCIpXS5qb2luKCItIik7Y29uc3QgZGF5cz1kZWFkbGluZShkYXRlLnZhbHVlLHRvZGF5KTskKCJjb3VudCIpLnRleHRDb250ZW50PWRheXM9PT1udWxsPyIiOmRheXM8MD8iU3RhcnQgZGF0ZSBwYXNzZWQuIENvbnRhY3QgeW91ciBob3N0LiI6ZGF5czw9MzA/ZGF5cysiIGRheXMgbGVmdCDigJQgY29udGFjdCB5b3VyIGhvc3QgYW5kIG9mZmljaWFsIHZpc2EgY2hhbm5lbCBwcm9tcHRseS4iOmRheXMrIiBkYXlzIHVudGlsIHlvdXIgcHJvZ3JhbW1lIHN0YXJ0cy4iO30kKCJmaW5kIikuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLCgpPT57Y29uc3QgdXJsPXJvdXRlVVJMKGZyb20udmFsdWUsdG8udmFsdWUsY29kZXMpO2lmKHVybCljaHJvbWUudGFicy5jcmVhdGUoe3VybH0pO30pOyQoInNhdmUiKS5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsKCk9PntpZighcm91dGVVUkwoZnJvbS52YWx1ZSx0by52YWx1ZSxjb2Rlcykpe3N0YXR1cy50ZXh0Q29udGVudD0iQ2hvb3NlIGRpZmZlcmVudCBjb3VudHJpZXMuIjtyZXR1cm47fXRyeXtsb2NhbFN0b3JhZ2Uuc2V0SXRlbShrZXksSlNPTi5zdHJpbmdpZnkoe2Zyb206ZnJvbS52YWx1ZSx0bzp0by52YWx1ZSxkYXRlOmRhdGUudmFsdWV9KSk7c3RhdHVzLnRleHRDb250ZW50PSJTYXZlZCBvbiB0aGlzIGRldmljZS4iO31jYXRjaHtzdGF0dXMudGV4dENvbnRlbnQ9IlVuYWJsZSB0byBzYXZlIGxvY2FsbHkuIjt9fSk7JCgiY2xlYXIiKS5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsKCk9Pnt0cnl7bG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oa2V5KTtyZXNldCgpO3JlbmRlcigpO3N0YXR1cy50ZXh0Q29udGVudD0iU2F2ZWQgZGV0YWlscyBjbGVhcmVkLiI7fWNhdGNoe3N0YXR1cy50ZXh0Q29udGVudD0iVW5hYmxlIHRvIGNsZWFyIHNhdmVkIGRldGFpbHMuIjt9fSk7Zm9yKGNvbnN0IGVsIG9mIFtmcm9tLHRvLGRhdGVdKWVsLmFkZEV2ZW50TGlzdGVuZXIoImNoYW5nZSIscmVuZGVyKTtyZW5kZXIoKTsKUEsDBBQAAAgAAAAAgl31cUnVbQQAAG0EAAAJAAAAUkVBRE1FLm1kIyBPU0hPSyBHbG9iYWwgVmlzYSBDb21wYW5pb24g4oCUIENocm9tZSBleHRlbnNpb24gdjAuMS4wCgpJbmRlcGVuZGVudCBJSVRpYW4tbGVkIG9wZW4tc291cmNlIHN0dWRlbnQgdG9vbC4gTWFuaWZlc3QgVjMuIFN1cHBvcnRzIDI0OSBjb3VudHJ5L3RlcnJpdG9yeSBzZWxlY3Rpb25zLCBvZmZpY2lhbCBWRlMgc2VsZWN0b3IsIGZpdmUgcHJpb3JpdHkgcm91dGUgZ3VpZGVzLCBsb2NhbCBhY2FkZW1pYyBkZWFkbGluZSBjYWxjdWxhdGlvbiBhbmQgc2F2ZWQgcm91dGUvZGF0ZS4gTm8gaG9zdCBwZXJtaXNzaW9ucywgY29udGVudCBzY3JpcHRzLCBhbmFseXRpY3Mgb3IgYmFja2dyb3VuZCBzY2Fucy4gVGhlIHJvdXRlIGlzIHBhc3NlZCB0byBPU0hPSyBvbmx5IHdoZW4gdGhlIHVzZXIgb3BlbnMgdGhlIHJvdXRlIGZpbmRlci4gTm8gbGl2ZSBzbG90cyBvciBib29raW5nLgoKIyMgSW5zdGFsbCAoZGVza3RvcCBDaHJvbWUsIHVucGFja2VkIHByZXZpZXcpCjEuIERvd25sb2FkIGh0dHBzOi8vb3Nob2sub3JnL2Rvd25sb2Fkcy9vc2hvay1jaHJvbWUtMC4xLjAuemlwIGFuZCBleHRyYWN0IGl0LCBvciBjbG9uZSB0aGlzIHJlcG9zaXRvcnkuCjIuIE9wZW4gY2hyb21lOi8vZXh0ZW5zaW9ucyBpbiBDaHJvbWUuCjMuIEVuYWJsZSBEZXZlbG9wZXIgbW9kZSwgc2VsZWN0IExvYWQgdW5wYWNrZWQsIHRoZW4gY2hvb3NlIHRoZSBleHRyYWN0ZWQgZm9sZGVyIGNvbnRhaW5pbmcgbWFuaWZlc3QuanNvbiAob3IgZXh0ZW5zaW9ucy9jaHJvbWUgZnJvbSB0aGUgY2xvbmUpLgo0LiBQaW4gT1NIT0sgdmlhIHRoZSBleHRlbnNpb25zIG1lbnUuCgpUaGlzIHZlcnNpb24gaXMgbm90IGxpc3RlZCBvbiBDaHJvbWUgV2ViIFN0b3JlLiBCcm93c2VyIGNvbXBhdGliaWxpdHkgbmVlZHMgbWFudWFsIHRlc3RpbmcuIE5vIHBhc3N3b3JkcywgcGFzc3BvcnQgb3IgcGF5bWVudCBkYXRhIGNvbGxlY3RlZC4gU2F2ZWQgZGV0YWlscyByZW1haW4gaW4gbG9jYWxTdG9yYWdlIHVudGlsIGNsZWFyZWQgb3IgZXh0ZW5zaW9uIHJlbW92ZWQuIFZpc2l0aW5nIGV4dGVybmFsIHNpdGVzIGlzIHN1YmplY3QgdG8gdGhlaXIgb3duIHByaXZhY3kgcHJhY3RpY2VzLiBBcGFjaGUtMi4wOyBzZWUgcmVwb3NpdG9yeSBMSUNFTlNFLgpQSwMEFAAACAAAAACCXbwEXXtdLAAAXSwAAAcAAABMSUNFTlNFICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgQXBhY2hlIExpY2Vuc2UKICAgICAgICAgICAgICAgICAgICAgICAgICAgVmVyc2lvbiAyLjAsIEphbnVhcnkgMjAwNAogICAgICAgICAgICAgICAgICAgICAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvCgogICBURVJNUyBBTkQgQ09ORElUSU9OUyBGT1IgVVNFLCBSRVBST0RVQ1RJT04sIEFORCBESVNUUklCVVRJT04KCiAgIDEuIERlZmluaXRpb25zLgoKICAgICAgIkxpY2Vuc2UiIHNoYWxsIG1lYW4gdGhlIHRlcm1zIGFuZCBjb25kaXRpb25zIGZvciB1c2UsIHJlcHJvZHVjdGlvbiwKICAgICAgYW5kIGRpc3RyaWJ1dGlvbiBhcyBkZWZpbmVkIGJ5IFNlY3Rpb25zIDEgdGhyb3VnaCA5IG9mIHRoaXMgZG9jdW1lbnQuCgogICAgICAiTGljZW5zb3IiIHNoYWxsIG1lYW4gdGhlIGNvcHlyaWdodCBvd25lciBvciBlbnRpdHkgYXV0aG9yaXplZCBieQogICAgICB0aGUgY29weXJpZ2h0IG93bmVyIHRoYXQgaXMgZ3JhbnRpbmcgdGhlIExpY2Vuc2UuCgogICAgICAiTGVnYWwgRW50aXR5IiBzaGFsbCBtZWFuIHRoZSB1bmlvbiBvZiB0aGUgYWN0aW5nIGVudGl0eSBhbmQgYWxsCiAgICAgIG90aGVyIGVudGl0aWVzIHRoYXQgY29udHJvbCwgYXJlIGNvbnRyb2xsZWQgYnksIG9yIGFyZSB1bmRlciBjb21tb24KICAgICAgY29udHJvbCB3aXRoIHRoYXQgZW50aXR5LiBGb3IgdGhlIHB1cnBvc2VzIG9mIHRoaXMgZGVmaW5pdGlvbiwKICAgICAgImNvbnRyb2wiIG1lYW5zIChpKSB0aGUgcG93ZXIsIGRpcmVjdCBvciBpbmRpcmVjdCwgdG8gY2F1c2UgdGhlCiAgICAgIGRpcmVjdGlvbiBvciBtYW5hZ2VtZW50IG9mIHN1Y2ggZW50aXR5LCB3aGV0aGVyIGJ5IGNvbnRyYWN0IG9yCiAgICAgIG90aGVyd2lzZSwgb3IgKGlpKSBvd25lcnNoaXAgb2YgZmlmdHkgcGVyY2VudCAoNTAlKSBvciBtb3JlIG9mIHRoZQogICAgICBvdXRzdGFuZGluZyBzaGFyZXMsIG9yIChpaWkpIGJlbmVmaWNpYWwgb3duZXJzaGlwIG9mIHN1Y2ggZW50aXR5LgoKICAgICAgIllvdSIgKG9yICJZb3VyIikgc2hhbGwgbWVhbiBhbiBpbmRpdmlkdWFsIG9yIExlZ2FsIEVudGl0eQogICAgICBleGVyY2lzaW5nIHBlcm1pc3Npb25zIGdyYW50ZWQgYnkgdGhpcyBMaWNlbnNlLgoKICAgICAgIlNvdXJjZSIgZm9ybSBzaGFsbCBtZWFuIHRoZSBwcmVmZXJyZWQgZm9ybSBmb3IgbWFraW5nIG1vZGlmaWNhdGlvbnMsCiAgICAgIGluY2x1ZGluZyBidXQgbm90IGxpbWl0ZWQgdG8gc29mdHdhcmUgc291cmNlIGNvZGUsIGRvY3VtZW50YXRpb24KICAgICAgc291cmNlLCBhbmQgY29uZmlndXJhdGlvbiBmaWxlcy4KCiAgICAgICJPYmplY3QiIGZvcm0gc2hhbGwgbWVhbiBhbnkgZm9ybSByZXN1bHRpbmcgZnJvbSBtZWNoYW5pY2FsCiAgICAgIHRyYW5zZm9ybWF0aW9uIG9yIHRyYW5zbGF0aW9uIG9mIGEgU291cmNlIGZvcm0sIGluY2x1ZGluZyBidXQKICAgICAgbm90IGxpbWl0ZWQgdG8gY29tcGlsZWQgb2JqZWN0IGNvZGUsIGdlbmVyYXRlZCBkb2N1bWVudGF0aW9uLAogICAgICBhbmQgY29udmVyc2lvbnMgdG8gb3RoZXIgbWVkaWEgdHlwZXMuCgogICAgICAiV29yayIgc2hhbGwgbWVhbiB0aGUgd29yayBvZiBhdXRob3JzaGlwLCB3aGV0aGVyIGluIFNvdXJjZSBvcgogICAgICBPYmplY3QgZm9ybSwgbWFkZSBhdmFpbGFibGUgdW5kZXIgdGhlIExpY2Vuc2UsIGFzIGluZGljYXRlZCBieSBhCiAgICAgIGNvcHlyaWdodCBub3RpY2UgdGhhdCBpcyBpbmNsdWRlZCBpbiBvciBhdHRhY2hlZCB0byB0aGUgd29yawogICAgICAoYW4gZXhhbXBsZSBpcyBwcm92aWRlZCBpbiB0aGUgQXBwZW5kaXggYmVsb3cpLgoKICAgICAgIkRlcml2YXRpdmUgV29ya3MiIHNoYWxsIG1lYW4gYW55IHdvcmssIHdoZXRoZXIgaW4gU291cmNlIG9yIE9iamVjdAogICAgICBmb3JtLCB0aGF0IGlzIGJhc2VkIG9uIChvciBkZXJpdmVkIGZyb20pIHRoZSBXb3JrIGFuZCBmb3Igd2hpY2ggdGhlCiAgICAgIGVkaXRvcmlhbCByZXZpc2lvbnMsIGFubm90YXRpb25zLCBlbGFib3JhdGlvbnMsIG9yIG90aGVyIG1vZGlmaWNhdGlvbnMKICAgICAgcmVwcmVzZW50LCBhcyBhIHdob2xlLCBhbiBvcmlnaW5hbCB3b3JrIG9mIGF1dGhvcnNoaXAuIEZvciB0aGUgcHVycG9zZXMKICAgICAgb2YgdGhpcyBMaWNlbnNlLCBEZXJpdmF0aXZlIFdvcmtzIHNoYWxsIG5vdCBpbmNsdWRlIHdvcmtzIHRoYXQgcmVtYWluCiAgICAgIHNlcGFyYWJsZSBmcm9tLCBvciBtZXJlbHkgbGluayAob3IgYmluZCBieSBuYW1lKSB0byB0aGUgaW50ZXJmYWNlcyBvZiwKICAgICAgdGhlIFdvcmsgYW5kIERlcml2YXRpdmUgV29ya3MgdGhlcmVvZi4KCiAgICAgICJDb250cmlidXRpb24iIHNoYWxsIG1lYW4gYW55IHdvcmsgb2YgYXV0aG9yc2hpcCwgaW5jbHVkaW5nCiAgICAgIHRoZSBvcmlnaW5hbCB2ZXJzaW9uIG9mIHRoZSBXb3JrIGFuZCBhbnkgbW9kaWZpY2F0aW9ucyBvciBhZGRpdGlvbnMKICAgICAgdG8gdGhhdCBXb3JrIG9yIERlcml2YXRpdmUgV29ya3MgdGhlcmVvZiwgdGhhdCBpcyBpbnRlbnRpb25hbGx5CiAgICAgIHN1Ym1pdHRlZCB0byBMaWNlbnNvciBmb3IgaW5jbHVzaW9uIGluIHRoZSBXb3JrIGJ5IHRoZSBjb3B5cmlnaHQgb3duZXIKICAgICAgb3IgYnkgYW4gaW5kaXZpZHVhbCBvciBMZWdhbCBFbnRpdHkgYXV0aG9yaXplZCB0byBzdWJtaXQgb24gYmVoYWxmIG9mCiAgICAgIHRoZSBjb3B5cmlnaHQgb3duZXIuIEZvciB0aGUgcHVycG9zZXMgb2YgdGhpcyBkZWZpbml0aW9uLCAic3VibWl0dGVkIgogICAgICBtZWFucyBhbnkgZm9ybSBvZiBlbGVjdHJvbmljLCB2ZXJiYWwsIG9yIHdyaXR0ZW4gY29tbXVuaWNhdGlvbiBzZW50CiAgICAgIHRvIHRoZSBMaWNlbnNvciBvciBpdHMgcmVwcmVzZW50YXRpdmVzLCBpbmNsdWRpbmcgYnV0IG5vdCBsaW1pdGVkIHRvCiAgICAgIGNvbW11bmljYXRpb24gb24gZWxlY3Ryb25pYyBtYWlsaW5nIGxpc3RzLCBzb3VyY2UgY29kZSBjb250cm9sIHN5c3RlbXMsCiAgICAgIGFuZCBpc3N1ZSB0cmFja2luZyBzeXN0ZW1zIHRoYXQgYXJlIG1hbmFnZWQgYnksIG9yIG9uIGJlaGFsZiBvZiwgdGhlCiAgICAgIExpY2Vuc29yIGZvciB0aGUgcHVycG9zZSBvZiBkaXNjdXNzaW5nIGFuZCBpbXByb3ZpbmcgdGhlIFdvcmssIGJ1dAogICAgICBleGNsdWRpbmcgY29tbXVuaWNhdGlvbiB0aGF0IGlzIGNvbnNwaWN1b3VzbHkgbWFya2VkIG9yIG90aGVyd2lzZQogICAgICBkZXNpZ25hdGVkIGluIHdyaXRpbmcgYnkgdGhlIGNvcHlyaWdodCBvd25lciBhcyAiTm90IGEgQ29udHJpYnV0aW9uLiIKCiAgICAgICJDb250cmlidXRvciIgc2hhbGwgbWVhbiBMaWNlbnNvciBhbmQgYW55IGluZGl2aWR1YWwgb3IgTGVnYWwgRW50aXR5CiAgICAgIG9uIGJlaGFsZiBvZiB3aG9tIGEgQ29udHJpYnV0aW9uIGhhcyBiZWVuIHJlY2VpdmVkIGJ5IExpY2Vuc29yIGFuZAogICAgICBzdWJzZXF1ZW50bHkgaW5jb3Jwb3JhdGVkIHdpdGhpbiB0aGUgV29yay4KCiAgIDIuIEdyYW50IG9mIENvcHlyaWdodCBMaWNlbnNlLiBTdWJqZWN0IHRvIHRoZSB0ZXJtcyBhbmQgY29uZGl0aW9ucyBvZgogICAgICB0aGlzIExpY2Vuc2UsIGVhY2ggQ29udHJpYnV0b3IgaGVyZWJ5IGdyYW50cyB0byBZb3UgYSBwZXJwZXR1YWwsCiAgICAgIHdvcmxkd2lkZSwgbm9uLWV4Y2x1c2l2ZSwgbm8tY2hhcmdlLCByb3lhbHR5LWZyZWUsIGlycmV2b2NhYmxlCiAgICAgIGNvcHlyaWdodCBsaWNlbnNlIHRvIHJlcHJvZHVjZSwgcHJlcGFyZSBEZXJpdmF0aXZlIFdvcmtzIG9mLAogICAgICBwdWJsaWNseSBkaXNwbGF5LCBwdWJsaWNseSBwZXJmb3JtLCBzdWJsaWNlbnNlLCBhbmQgZGlzdHJpYnV0ZSB0aGUKICAgICAgV29yayBhbmQgc3VjaCBEZXJpdmF0aXZlIFdvcmtzIGluIFNvdXJjZSBvciBPYmplY3QgZm9ybS4KCiAgIDMuIEdyYW50IG9mIFBhdGVudCBMaWNlbnNlLiBTdWJqZWN0IHRvIHRoZSB0ZXJtcyBhbmQgY29uZGl0aW9ucyBvZgogICAgICB0aGlzIExpY2Vuc2UsIGVhY2ggQ29udHJpYnV0b3IgaGVyZWJ5IGdyYW50cyB0byBZb3UgYSBwZXJwZXR1YWwsCiAgICAgIHdvcmxkd2lkZSwgbm9uLWV4Y2x1c2l2ZSwgbm8tY2hhcmdlLCByb3lhbHR5LWZyZWUsIGlycmV2b2NhYmxlCiAgICAgIChleGNlcHQgYXMgc3RhdGVkIGluIHRoaXMgc2VjdGlvbikgcGF0ZW50IGxpY2Vuc2UgdG8gbWFrZSwgaGF2ZSBtYWRlLAogICAgICB1c2UsIG9mZmVyIHRvIHNlbGwsIHNlbGwsIGltcG9ydCwgYW5kIG90aGVyd2lzZSB0cmFuc2ZlciB0aGUgV29yaywKICAgICAgd2hlcmUgc3VjaCBsaWNlbnNlIGFwcGxpZXMgb25seSB0byB0aG9zZSBwYXRlbnQgY2xhaW1zIGxpY2Vuc2FibGUKICAgICAgYnkgc3VjaCBDb250cmlidXRvciB0aGF0IGFyZSBuZWNlc3NhcmlseSBpbmZyaW5nZWQgYnkgdGhlaXIKICAgICAgQ29udHJpYnV0aW9uKHMpIGFsb25lIG9yIGJ5IGNvbWJpbmF0aW9uIG9mIHRoZWlyIENvbnRyaWJ1dGlvbihzKQogICAgICB3aXRoIHRoZSBXb3JrIHRvIHdoaWNoIHN1Y2ggQ29udHJpYnV0aW9uKHMpIHdhcyBzdWJtaXR0ZWQuIElmIFlvdQogICAgICBpbnN0aXR1dGUgcGF0ZW50IGxpdGlnYXRpb24gYWdhaW5zdCBhbnkgZW50aXR5IChpbmNsdWRpbmcgYQogICAgICBjcm9zcy1jbGFpbSBvciBjb3VudGVyY2xhaW0gaW4gYSBsYXdzdWl0KSBhbGxlZ2luZyB0aGF0IHRoZSBXb3JrCiAgICAgIG9yIGEgQ29udHJpYnV0aW9uIGluY29ycG9yYXRlZCB3aXRoaW4gdGhlIFdvcmsgY29uc3RpdHV0ZXMgZGlyZWN0CiAgICAgIG9yIGNvbnRyaWJ1dG9yeSBwYXRlbnQgaW5mcmluZ2VtZW50LCB0aGVuIGFueSBwYXRlbnQgbGljZW5zZXMKICAgICAgZ3JhbnRlZCB0byBZb3UgdW5kZXIgdGhpcyBMaWNlbnNlIGZvciB0aGF0IFdvcmsgc2hhbGwgdGVybWluYXRlCiAgICAgIGFzIG9mIHRoZSBkYXRlIHN1Y2ggbGl0aWdhdGlvbiBpcyBmaWxlZC4KCiAgIDQuIFJlZGlzdHJpYnV0aW9uLiBZb3UgbWF5IHJlcHJvZHVjZSBhbmQgZGlzdHJpYnV0ZSBjb3BpZXMgb2YgdGhlCiAgICAgIFdvcmsgb3IgRGVyaXZhdGl2ZSBXb3JrcyB0aGVyZW9mIGluIGFueSBtZWRpdW0sIHdpdGggb3Igd2l0aG91dAogICAgICBtb2RpZmljYXRpb25zLCBhbmQgaW4gU291cmNlIG9yIE9iamVjdCBmb3JtLCBwcm92aWRlZCB0aGF0IFlvdQogICAgICBtZWV0IHRoZSBmb2xsb3dpbmcgY29uZGl0aW9uczoKCiAgICAgIChhKSBZb3UgbXVzdCBnaXZlIGFueSBvdGhlciByZWNpcGllbnRzIG9mIHRoZSBXb3JrIG9yCiAgICAgICAgICBEZXJpdmF0aXZlIFdvcmtzIGEgY29weSBvZiB0aGlzIExpY2Vuc2U7IGFuZAoKICAgICAgKGIpIFlvdSBtdXN0IGNhdXNlIGFueSBtb2RpZmllZCBmaWxlcyB0byBjYXJyeSBwcm9taW5lbnQgbm90aWNlcwogICAgICAgICAgc3RhdGluZyB0aGF0IFlvdSBjaGFuZ2VkIHRoZSBmaWxlczsgYW5kCgogICAgICAoYykgWW91IG11c3QgcmV0YWluLCBpbiB0aGUgU291cmNlIGZvcm0gb2YgYW55IERlcml2YXRpdmUgV29ya3MKICAgICAgICAgIHRoYXQgWW91IGRpc3RyaWJ1dGUsIGFsbCBjb3B5cmlnaHQsIHBhdGVudCwgdHJhZGVtYXJrLCBhbmQKICAgICAgICAgIGF0dHJpYnV0aW9uIG5vdGljZXMgZnJvbSB0aGUgU291cmNlIGZvcm0gb2YgdGhlIFdvcmssCiAgICAgICAgICBleGNsdWRpbmcgdGhvc2Ugbm90aWNlcyB0aGF0IGRvIG5vdCBwZXJ0YWluIHRvIGFueSBwYXJ0IG9mCiAgICAgICAgICB0aGUgRGVyaXZhdGl2ZSBXb3JrczsgYW5kCgogICAgICAoZCkgSWYgdGhlIFdvcmsgaW5jbHVkZXMgYSAiTk9USUNFIiB0ZXh0IGZpbGUgYXMgcGFydCBvZiBpdHMKICAgICAgICAgIGRpc3RyaWJ1dGlvbiwgdGhlbiBhbnkgRGVyaXZhdGl2ZSBXb3JrcyB0aGF0IFlvdSBkaXN0cmlidXRlIG11c3QKICAgICAgICAgIGluY2x1ZGUgYSByZWFkYWJsZSBjb3B5IG9mIHRoZSBhdHRyaWJ1dGlvbiBub3RpY2VzIGNvbnRhaW5lZAogICAgICAgICAgd2l0aGluIHN1Y2ggTk9USUNFIGZpbGUsIGV4Y2x1ZGluZyB0aG9zZSBub3RpY2VzIHRoYXQgZG8gbm90CiAgICAgICAgICBwZXJ0YWluIHRvIGFueSBwYXJ0IG9mIHRoZSBEZXJpdmF0aXZlIFdvcmtzLCBpbiBhdCBsZWFzdCBvbmUKICAgICAgICAgIG9mIHRoZSBmb2xsb3dpbmcgcGxhY2VzOiB3aXRoaW4gYSBOT1RJQ0UgdGV4dCBmaWxlIGRpc3RyaWJ1dGVkCiAgICAgICAgICBhcyBwYXJ0IG9mIHRoZSBEZXJpdmF0aXZlIFdvcmtzOyB3aXRoaW4gdGhlIFNvdXJjZSBmb3JtIG9yCiAgICAgICAgICBkb2N1bWVudGF0aW9uLCBpZiBwcm92aWRlZCBhbG9uZyB3aXRoIHRoZSBEZXJpdmF0aXZlIFdvcmtzOyBvciwKICAgICAgICAgIHdpdGhpbiBhIGRpc3BsYXkgZ2VuZXJhdGVkIGJ5IHRoZSBEZXJpdmF0aXZlIFdvcmtzLCBpZiBhbmQKICAgICAgICAgIHdoZXJldmVyIHN1Y2ggdGhpcmQtcGFydHkgbm90aWNlcyBub3JtYWxseSBhcHBlYXIuIFRoZSBjb250ZW50cwogICAgICAgICAgb2YgdGhlIE5PVElDRSBmaWxlIGFyZSBmb3IgaW5mb3JtYXRpb25hbCBwdXJwb3NlcyBvbmx5IGFuZAogICAgICAgICAgZG8gbm90IG1vZGlmeSB0aGUgTGljZW5zZS4gWW91IG1heSBhZGQgWW91ciBvd24gYXR0cmlidXRpb24KICAgICAgICAgIG5vdGljZXMgd2l0aGluIERlcml2YXRpdmUgV29ya3MgdGhhdCBZb3UgZGlzdHJpYnV0ZSwgYWxvbmdzaWRlCiAgICAgICAgICBvciBhcyBhbiBhZGRlbmR1bSB0byB0aGUgTk9USUNFIHRleHQgZnJvbSB0aGUgV29yaywgcHJvdmlkZWQKICAgICAgICAgIHRoYXQgc3VjaCBhZGRpdGlvbmFsIGF0dHJpYnV0aW9uIG5vdGljZXMgY2Fubm90IGJlIGNvbnN0cnVlZAogICAgICAgICAgYXMgbW9kaWZ5aW5nIHRoZSBMaWNlbnNlLgoKICAgICAgWW91IG1heSBhZGQgWW91ciBvd24gY29weXJpZ2h0IHN0YXRlbWVudCB0byBZb3VyIG1vZGlmaWNhdGlvbnMgYW5kCiAgICAgIG1heSBwcm92aWRlIGFkZGl0aW9uYWwgb3IgZGlmZmVyZW50IGxpY2Vuc2UgdGVybXMgYW5kIGNvbmRpdGlvbnMKICAgICAgZm9yIHVzZSwgcmVwcm9kdWN0aW9uLCBvciBkaXN0cmlidXRpb24gb2YgWW91ciBtb2RpZmljYXRpb25zLCBvcgogICAgICBmb3IgYW55IHN1Y2ggRGVyaXZhdGl2ZSBXb3JrcyBhcyBhIHdob2xlLCBwcm92aWRlZCBZb3VyIHVzZSwKICAgICAgcmVwcm9kdWN0aW9uLCBhbmQgZGlzdHJpYnV0aW9uIG9mIHRoZSBXb3JrIG90aGVyd2lzZSBjb21wbGllcyB3aXRoCiAgICAgIHRoZSBjb25kaXRpb25zIHN0YXRlZCBpbiB0aGlzIExpY2Vuc2UuCgogICA1LiBTdWJtaXNzaW9uIG9mIENvbnRyaWJ1dGlvbnMuIFVubGVzcyBZb3UgZXhwbGljaXRseSBzdGF0ZSBvdGhlcndpc2UsCiAgICAgIGFueSBDb250cmlidXRpb24gaW50ZW50aW9uYWxseSBzdWJtaXR0ZWQgZm9yIGluY2x1c2lvbiBpbiB0aGUgV29yawogICAgICBieSBZb3UgdG8gdGhlIExpY2Vuc29yIHNoYWxsIGJlIHVuZGVyIHRoZSB0ZXJtcyBhbmQgY29uZGl0aW9ucyBvZgogICAgICB0aGlzIExpY2Vuc2UsIHdpdGhvdXQgYW55IGFkZGl0aW9uYWwgdGVybXMgb3IgY29uZGl0aW9ucy4KICAgICAgTm90d2l0aHN0YW5kaW5nIHRoZSBhYm92ZSwgbm90aGluZyBoZXJlaW4gc2hhbGwgc3VwZXJzZWRlIG9yIG1vZGlmeQogICAgICB0aGUgdGVybXMgb2YgYW55IHNlcGFyYXRlIGxpY2Vuc2UgYWdyZWVtZW50IHlvdSBtYXkgaGF2ZSBleGVjdXRlZAogICAgICB3aXRoIExpY2Vuc29yIHJlZ2FyZGluZyBzdWNoIENvbnRyaWJ1dGlvbnMuCgogICA2LiBUcmFkZW1hcmtzLiBUaGlzIExpY2Vuc2UgZG9lcyBub3QgZ3JhbnQgcGVybWlzc2lvbiB0byB1c2UgdGhlIHRyYWRlCiAgICAgIG5hbWVzLCB0cmFkZW1hcmtzLCBzZXJ2aWNlIG1hcmtzLCBvciBwcm9kdWN0IG5hbWVzIG9mIHRoZSBMaWNlbnNvciwKICAgICAgZXhjZXB0IGFzIHJlcXVpcmVkIGZvciByZWFzb25hYmxlIGFuZCBjdXN0b21hcnkgdXNlIGluIGRlc2NyaWJpbmcgdGhlCiAgICAgIG9yaWdpbiBvZiB0aGUgV29yayBhbmQgcmVwcm9kdWNpbmcgdGhlIGNvbnRlbnQgb2YgdGhlIE5PVElDRSBmaWxlLgoKICAgNy4gRGlzY2xhaW1lciBvZiBXYXJyYW50eS4gVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yCiAgICAgIGFncmVlZCB0byBpbiB3cml0aW5nLCBMaWNlbnNvciBwcm92aWRlcyB0aGUgV29yayAoYW5kIGVhY2gKICAgICAgQ29udHJpYnV0b3IgcHJvdmlkZXMgaXRzIENvbnRyaWJ1dGlvbnMpIG9uIGFuICJBUyBJUyIgQkFTSVMsCiAgICAgIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWSBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvcgogICAgICBpbXBsaWVkLCBpbmNsdWRpbmcsIHdpdGhvdXQgbGltaXRhdGlvbiwgYW55IHdhcnJhbnRpZXMgb3IgY29uZGl0aW9ucwogICAgICBvZiBUSVRMRSwgTk9OLUlORlJJTkdFTUVOVCwgTUVSQ0hBTlRBQklMSVRZLCBvciBGSVRORVNTIEZPUiBBCiAgICAgIFBBUlRJQ1VMQVIgUFVSUE9TRS4gWW91IGFyZSBzb2xlbHkgcmVzcG9uc2libGUgZm9yIGRldGVybWluaW5nIHRoZQogICAgICBhcHByb3ByaWF0ZW5lc3Mgb2YgdXNpbmcgb3IgcmVkaXN0cmlidXRpbmcgdGhlIFdvcmsgYW5kIGFzc3VtZSBhbnkKICAgICAgcmlza3MgYXNzb2NpYXRlZCB3aXRoIFlvdXIgZXhlcmNpc2Ugb2YgcGVybWlzc2lvbnMgdW5kZXIgdGhpcyBMaWNlbnNlLgoKICAgOC4gTGltaXRhdGlvbiBvZiBMaWFiaWxpdHkuIEluIG5vIGV2ZW50IGFuZCB1bmRlciBubyBsZWdhbCB0aGVvcnksCiAgICAgIHdoZXRoZXIgaW4gdG9ydCAoaW5jbHVkaW5nIG5lZ2xpZ2VuY2UpLCBjb250cmFjdCwgb3Igb3RoZXJ3aXNlLAogICAgICB1bmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgKHN1Y2ggYXMgZGVsaWJlcmF0ZSBhbmQgZ3Jvc3NseQogICAgICBuZWdsaWdlbnQgYWN0cykgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsIHNoYWxsIGFueSBDb250cmlidXRvciBiZQogICAgICBsaWFibGUgdG8gWW91IGZvciBkYW1hZ2VzLCBpbmNsdWRpbmcgYW55IGRpcmVjdCwgaW5kaXJlY3QsIHNwZWNpYWwsCiAgICAgIGluY2lkZW50YWwsIG9yIGNvbnNlcXVlbnRpYWwgZGFtYWdlcyBvZiBhbnkgY2hhcmFjdGVyIGFyaXNpbmcgYXMgYQogICAgICByZXN1bHQgb2YgdGhpcyBMaWNlbnNlIG9yIG91dCBvZiB0aGUgdXNlIG9yIGluYWJpbGl0eSB0byB1c2UgdGhlCiAgICAgIFdvcmsgKGluY2x1ZGluZyBidXQgbm90IGxpbWl0ZWQgdG8gZGFtYWdlcyBmb3IgbG9zcyBvZiBnb29kd2lsbCwKICAgICAgd29yayBzdG9wcGFnZSwgY29tcHV0ZXIgZmFpbHVyZSBvciBtYWxmdW5jdGlvbiwgb3IgYW55IGFuZCBhbGwKICAgICAgb3RoZXIgY29tbWVyY2lhbCBkYW1hZ2VzIG9yIGxvc3NlcyksIGV2ZW4gaWYgc3VjaCBDb250cmlidXRvcgogICAgICBoYXMgYmVlbiBhZHZpc2VkIG9mIHRoZSBwb3NzaWJpbGl0eSBvZiBzdWNoIGRhbWFnZXMuCgogICA5LiBBY2NlcHRpbmcgV2FycmFudHkgb3IgQWRkaXRpb25hbCBMaWFiaWxpdHkuIFdoaWxlIHJlZGlzdHJpYnV0aW5nCiAgICAgIHRoZSBXb3JrIG9yIERlcml2YXRpdmUgV29ya3MgdGhlcmVvZiwgWW91IG1heSBjaG9vc2UgdG8gb2ZmZXIsCiAgICAgIGFuZCBjaGFyZ2UgYSBmZWUgZm9yLCBhY2NlcHRhbmNlIG9mIHN1cHBvcnQsIHdhcnJhbnR5LCBpbmRlbW5pdHksCiAgICAgIG9yIG90aGVyIGxpYWJpbGl0eSBvYmxpZ2F0aW9ucyBhbmQvb3IgcmlnaHRzIGNvbnNpc3RlbnQgd2l0aCB0aGlzCiAgICAgIExpY2Vuc2UuIEhvd2V2ZXIsIGluIGFjY2VwdGluZyBzdWNoIG9ibGlnYXRpb25zLCBZb3UgbWF5IGFjdCBvbmx5CiAgICAgIG9uIFlvdXIgb3duIGJlaGFsZiBhbmQgb24gWW91ciBzb2xlIHJlc3BvbnNpYmlsaXR5LCBub3Qgb24gYmVoYWxmCiAgICAgIG9mIGFueSBvdGhlciBDb250cmlidXRvciwgYW5kIG9ubHkgaWYgWW91IGFncmVlIHRvIGluZGVtbmlmeSwKICAgICAgZGVmZW5kLCBhbmQgaG9sZCBlYWNoIENvbnRyaWJ1dG9yIGhhcm1sZXNzIGZvciBhbnkgbGlhYmlsaXR5CiAgICAgIGluY3VycmVkIGJ5LCBvciBjbGFpbXMgYXNzZXJ0ZWQgYWdhaW5zdCwgc3VjaCBDb250cmlidXRvciBieSByZWFzb24KICAgICAgb2YgeW91ciBhY2NlcHRpbmcgYW55IHN1Y2ggd2FycmFudHkgb3IgYWRkaXRpb25hbCBsaWFiaWxpdHkuCgogICBFTkQgT0YgVEVSTVMgQU5EIENPTkRJVElPTlMKCiAgIEFQUEVORElYOiBIb3cgdG8gYXBwbHkgdGhlIEFwYWNoZSBMaWNlbnNlIHRvIHlvdXIgd29yay4KCiAgICAgIFRvIGFwcGx5IHRoZSBBcGFjaGUgTGljZW5zZSB0byB5b3VyIHdvcmssIGF0dGFjaCB0aGUgZm9sbG93aW5nCiAgICAgIGJvaWxlcnBsYXRlIG5vdGljZSwgd2l0aCB0aGUgZmllbGRzIGVuY2xvc2VkIGJ5IGJyYWNrZXRzICJbXSIKICAgICAgcmVwbGFjZWQgd2l0aCB5b3VyIG93biBpZGVudGlmeWluZyBpbmZvcm1hdGlvbi4gKERvbid0IGluY2x1ZGUKICAgICAgdGhlIGJyYWNrZXRzISkgIFRoZSB0ZXh0IHNob3VsZCBiZSBlbmNsb3NlZCBpbiB0aGUgYXBwcm9wcmlhdGUKICAgICAgY29tbWVudCBzeW50YXggZm9yIHRoZSBmaWxlIGZvcm1hdC4gV2UgYWxzbyByZWNvbW1lbmQgdGhhdCBhCiAgICAgIGZpbGUgb3IgY2xhc3MgbmFtZSBhbmQgZGVzY3JpcHRpb24gb2YgcHVycG9zZSBiZSBpbmNsdWRlZCBvbiB0aGUKICAgICAgc2FtZSAicHJpbnRlZCBwYWdlIiBhcyB0aGUgY29weXJpZ2h0IG5vdGljZSBmb3IgZWFzaWVyCiAgICAgIGlkZW50aWZpY2F0aW9uIHdpdGhpbiB0aGlyZC1wYXJ0eSBhcmNoaXZlcy4KCiAgIENvcHlyaWdodCBbeXl5eV0gW25hbWUgb2YgY29weXJpZ2h0IG93bmVyXQoKICAgTGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlICJMaWNlbnNlIik7CiAgIHlvdSBtYXkgbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS4KICAgWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0CgogICAgICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wCgogICBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsIHNvZnR3YXJlCiAgIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuICJBUyBJUyIgQkFTSVMsCiAgIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWSBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLgogICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZSBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kCiAgIGxpbWl0YXRpb25zIHVuZGVyIHRoZSBMaWNlbnNlLgpQSwECFAAUAAAIAAAAAIJdSKIcznMBAABzAQAADQAAAAAAAAAAAAAAAAAAAAAAbWFuaWZlc3QuanNvblBLAQIUABQAAAgAAAAAgl2kkcCO1AUAANQFAAAKAAAAAAAAAAAAAAAAAJ4BAABwb3B1cC5odG1sUEsBAhQAFAAACAAAAACCXfZUBGvRBAAA0QQAAAkAAAAAAAAAAAAAAAAAmgcAAHBvcHVwLmNzc1BLAQIUABQAAAgAAAAAgl2YpA9Q+Q4AAPkOAAAIAAAAAAAAAAAAAAAAAJIMAABwb3B1cC5qc1BLAQIUABQAAAgAAAAAgl31cUnVbQQAAG0EAAAJAAAAAAAAAAAAAAAAALEbAABSRUFETUUubWRQSwECFAAUAAAIAAAAAIJdvARde10sAABdLAAABwAAAAAAAAAAAAAAAABFIAAATElDRU5TRVBLBQYAAAAABgAGAEwBAADHTAAAAAA=";
function extensionPage(){return page("Chrome extension",'<div class="wrap section"><p class="eyebrow">Free · Open source · Desktop Chrome</p><h2>OSHOK Global Visa Companion</h2><p>From anywhere to anywhere, right from your browser toolbar. Built by IITians for students worldwide.</p><div class="panel"><span class="tag">Developer preview · v0.1.0</span><h3>Download Chrome extension</h3><p>249 country and territory choices, official route links, local academic deadline countdown and saved route details. No website access permissions, no background scanning, no automatic booking.</p><a class="btn" href="/downloads/oshok-chrome-0.1.0.zip">Download ZIP</a> <a href="https://github.com/visa-yes/visa/tree/main/extensions/chrome">View source code ↗</a></div><div class="panel"><h3>Install on desktop Chrome</h3><ol class="list"><li>Download and extract the ZIP file.</li><li>Open Chrome and enter <code>chrome://extensions</code> in the address bar.</li><li>Turn on Developer mode and click Load unpacked.</li><li>Select the extracted folder containing manifest.json, then pin OSHOK from the extensions menu.</li></ol><p>This is an unpacked developer preview, not a Chrome Web Store listing. Only install software you trust. Chrome browser testing is pending.</p><a href="https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world">Official Chrome installation guidance ↗</a></div><div class="panel"><h3>Privacy by design</h3><p>Route and programme date are saved locally only if you select Save. Clear them at any time. The extension does not request access to browsing history, cookies or visa account credentials. Opening a link sends the selected route to the destination site as applicable. No alerts or live appointment data are included.</p></div></div>');}

export default {async fetch(request){const u=new URL(request.url),p=u.pathname.replace(/\/$/,"")||"/",head=request.method==="HEAD";const headers={"content-type":"text/html; charset=utf-8","x-content-type-options":"nosniff","referrer-policy":"no-referrer","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'","cache-control":"public, max-age=120"};if(!["GET","HEAD"].includes(request.method))return new Response(null,{status:405,headers:{allow:"GET, HEAD"}});if(p==="/downloads/oshok-chrome-0.1.0.zip"){const bytes=Uint8Array.from(atob(extensionZipBase64),c=>c.charCodeAt(0));return new Response(head?null:bytes,{headers:{"content-type":"application/zip","content-disposition":"attachment; filename=oshok-chrome-0.1.0.zip","content-length":String(bytes.length),"cache-control":"public, max-age=3600","x-content-type-options":"nosniff"}});}if(p==="/api/v1/vfs/route"||p==="/api/v1/vfs/coverage"){const data=p.endsWith("/route")?lookupGlobal(u.searchParams.get("from"),u.searchParams.get("to")):{version,source:"https://www.vfsglobal.com/en/general/footprint-map.html",reviewed:"2026-12-02",countryCodes,footprint,status:"partial-footprint-registry",automationPermission:"unverified"};return new Response(head?null:JSON.stringify(data||{error:"Invalid or same-country route"},null,2),{status:data?200:400,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","access-control-allow-origin":"*"}});}if(p==="/health"||p==="/api/v1/routes"){const data=p==="/health"?{status:"ok",version,liveBooking:false,liveAlerts:false}:{version,reviewed,automation:"not-authorized-or-verified",routes};return new Response(head?null:JSON.stringify(data,null,2),{headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","access-control-allow-origin":"*"}});}let body,status=200;if(p==="/")body=home();else if(p==="/extension")body=extensionPage();else if(p==="/global"){body=globalFinder(u.searchParams);headers["cache-control"]="no-store";}else if(p==="/visa")body=page("Visa tools",'<div class="wrap section"><p class="eyebrow">Official-source directory</p><h2>Visa route guides</h2><div class="grid">'+cards()+'</div></div>');else if(p==="/planner"){body=planner(u.searchParams);headers["cache-control"]="no-store";}else if(p==="/status")body=page("Status",'<div class="wrap section"><h2>Service status</h2><div class="panel"><p>Release '+version+'</p><p>Global VFS route finder, priority route directory and deadline planner: available. Registry verification is partial.</p><p>Live slot monitoring, notification delivery and automated booking: not enabled. Provider permissions have not been verified.</p><p>Sources reviewed '+reviewed+'.</p></div></div>');else if(p.startsWith("/visa/")&&Object.prototype.hasOwnProperty.call(routes,p.slice(6)))body=routePage(p.slice(6));else{status=404;body=page("Not found",'<div class="wrap section"><h2>Page not found</h2><a href="/">Return home</a></div>');}return new Response(head?null:body,{status,headers});}};
