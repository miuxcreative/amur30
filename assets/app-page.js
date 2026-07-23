/* ============================================================
   Shared data + renderer for the standalone app pages (one HTML
   file per app — see app-*.html). Each page loads this file, then
   calls renderAppPage('id') with its own id.

   DATA — one entry per unique app in the suite. Deal Coach appears
   under both Partners and Enterprise in the dock but is the same
   product, so it gets a single shared page (id:'coach').
   device: 'phone' (Customers) or 'desktop' (Partners + Enterprise,
   placeholder mockups — no final UI yet).
   ============================================================ */
const APP_PAGES = [
  { id:'paw', device:'desktop', name:'Partner Access Workspace',
    eyebrow:'Where Every Deal Begins',
    subtitle:'One Workspace To Originate, Track, And Manage Every Deal.',
    body:'Every partner deal starts here — one connected workspace to originate, track, and move business forward without switching screens or systems.',
    rows:[
      {t:'Redwater — 2026 Kenworth T880', s:'Submitted 2 days ago', v:'$267,280.92', tag:'In Review', cls:'pend'},
      {t:'Meridian Logistics — Fleet Add', s:'Awaiting documents', v:'$184,500', tag:'Action Needed', cls:'warn'},
      {t:'Apex Freight — Trailer Financing', s:'Funded', v:'$96,200', tag:'Complete', cls:'good'},
    ]},
  { id:'submit', device:'desktop', name:'Auto App Submission',
    eyebrow:'Submit In Seconds',
    subtitle:'Fill, Attach, And Send — Without The Back-And-Forth.',
    body:'A structured form captures exactly what credit needs the first time. Attach supporting documents and submit straight to underwriting in minutes.',
    rows:[
      {t:'Customer', s:'', v:'Redwater'},
      {t:'Equipment', s:'', v:'2026 Kenworth T880 Rolloff'},
      {t:'Amount', s:'', v:'$267,280.92'},
    ]},
  { id:'credit', device:'desktop', name:'Credit Conditions',
    eyebrow:'Clear Conditions Faster',
    subtitle:'Submit And Clear Credit Conditions Without The Email Chain.',
    body:'See exactly what credit needs, respond inline, and watch conditions resolve in real time — no more hunting through email threads for the latest ask.',
    rows:[
      {t:'Proof of insurance', s:'Uploaded', tag:'Cleared', cls:'good'},
      {t:'Updated financials', s:'Due in 2 days', tag:'Pending', cls:'pend'},
      {t:'Signed PG', s:'Awaiting signature', tag:'Action Needed', cls:'warn'},
    ]},
  { id:'docreq', device:'desktop', name:'Online Doc Requests',
    eyebrow:'Ask Once, Track Everything',
    subtitle:'Request The Documents A Deal Needs And Track Them To Done.',
    body:'Pick from a standard checklist, send the ask, and watch uploads land in the deal automatically — everyone sees what’s still outstanding.',
    rows:[
      {t:'Driver’s license', s:'', tag:'Received', cls:'good'},
      {t:'Business license', s:'', tag:'Received', cls:'good'},
      {t:'Voided check', s:'', tag:'Requested', cls:'pend'},
    ]},
  { id:'dash', device:'desktop', name:'Deal Dash',
    eyebrow:'Your Whole Pipeline, One View',
    subtitle:'A Live Pipeline Of Every Deal In Flight, Sorted The Way You Work.',
    body:'See every deal, every stage, at a glance — sort by value, age, or next action, and jump straight into whatever needs you next.',
    rows:[
      {t:'Redwater', s:'Docs pending', v:'$267,280.92', tag:'In Progress', cls:'pend'},
      {t:'Meridian Logistics', s:'Credit approved', v:'$184,500', tag:'Ready to Fund', cls:'good'},
      {t:'Apex Freight', s:'Funded', v:'$96,200', tag:'Complete', cls:'good'},
    ]},
  { id:'calc', device:'desktop', name:'Payment Calculator',
    eyebrow:'Structure It In Seconds',
    subtitle:'Build Accurate Payment Options And Share Them Instantly.',
    body:'Enter cost, term, and structure, then compare payment scenarios side by side — deliver the option your customer says yes to, in the same call.',
    rows:[
      {t:'60 months', s:'$267,280.92 financed', v:'$5,120/mo'},
      {t:'72 months', s:'$267,280.92 financed', v:'$4,410/mo'},
      {t:'84 months', s:'$267,280.92 financed', v:'$3,890/mo'},
    ]},
  { id:'coach', device:'desktop', name:'Deal Coach',
    eyebrow:'The Next Best Move, Explained',
    subtitle:'AI Deal Intelligence That Scores The Deal And Coaches What’s Next.',
    body:'Deal Coach reads every open deal and recommends the highest-impact next step — with the reasoning attached, so you see why, not just what.',
    rows:[
      {t:'Call Redwater — missing bank statement', s:'82% close probability once cleared', tag:'Next Best Action', cls:'good'},
      {t:'Meridian deal quiet for 5 days', s:'A nudge now keeps it from going cold', tag:'Early Signal', cls:'warn'},
    ]},
  { id:'sense', device:'desktop', name:'Deal Sense',
    eyebrow:'Know The Deal Before You Work It',
    subtitle:'An Instant Read On Deal Strength — Before You Commit The Time.',
    body:'Every incoming deal gets scored the moment it lands, so your team spends time on the deals most likely to close instead of chasing every lead equally.',
    rows:[
      {t:'Redwater — Rolloff Financing', s:'Strong credit, clean structure', v:'92', tag:'High Confidence', cls:'good'},
      {t:'Meridian Logistics — Fleet Add', s:'Thin file, needs conditions', v:'58', tag:'Needs Review', cls:'pend'},
    ]},
  { id:'payopt', device:'desktop', name:'Payment Options to Customers',
    eyebrow:'Send Options They Can Act On',
    subtitle:'Polished, Branded Payment Options — Delivered Instantly.',
    body:'Package the approved structures, present them cleanly, and let the customer review and select — no more PDFs stitched together by hand.',
    rows:[
      {t:'Option A — 60 months', s:'', v:'$5,120/mo'},
      {t:'Option B — 72 months', s:'', v:'$4,410/mo'},
      {t:'Option C — 84 months', s:'', v:'$3,890/mo'},
    ]},
  { id:'selfdoc', device:'desktop', name:'Self-Service Docs',
    eyebrow:'Documents, Generated Not Assembled',
    subtitle:'The Documents A Deal Needs — Built From Deal Data, Automatically.',
    body:'Select the document set the deal requires and the system builds it from what’s already on file — ready to route for signature in a click.',
    rows:[
      {t:'Master lease agreement', s:'', tag:'Generated', cls:'good'},
      {t:'Delivery & acceptance', s:'', tag:'Generated', cls:'good'},
      {t:'UCC filing', s:'', tag:'Ready to Route', cls:'pend'},
    ]},
  { id:'sendcredit', device:'desktop', name:'Credit Conditions to Customers',
    eyebrow:'Conditions, Without The Confusion',
    subtitle:'Pass Credit Conditions To The Customer With Clear, Trackable Asks.',
    body:'Forward what’s outstanding in plain language, with a clear explanation of each item, and see exactly what’s still open at a glance.',
    rows:[
      {t:'Updated financials', s:'Sent to customer', tag:'Awaiting', cls:'pend'},
      {t:'Proof of insurance', s:'Received', tag:'Cleared', cls:'good'},
    ]},
  { id:'cust', device:'phone', name:'Customer Access Workspace',
    eyebrow:'Your Deal, Under Control',
    subtitle:'Everything You Need To Manage, Pay, And Sign — In One Place.',
    body:'Track agreements, make payments, upload documents, and sign what needs signing — all without picking up the phone. Your financing, managed the way it should be.',
    rows:[
      {t:'Contract #OID5S530S', s:'2023 Peterbilt 567', v:'$238,416', tag:'In Good Standing', cls:'good'},
      {t:'App #OID547881', s:'2024 Cat 308 Excavator', v:'$184,500', tag:'Ready to Sign', cls:'pend'},
      {t:'App #OID547892', s:'2026 Kenworth T880 Rolloff', v:'$267,280', tag:'Terms Pending', cls:'warn'},
    ]},
  { id:'edoc', device:'phone', name:'E-Docs',
    eyebrow:'Sign From Anywhere',
    subtitle:'Review And Sign Documents Electronically, From Any Device.',
    body:'Your documents are ready when you are — read them clearly, sign with a tap, and get a fully executed copy stored automatically. No printer required.',
    rows:[
      {t:'Master lease agreement', s:'Ready to sign', tag:'Action Needed', cls:'warn'},
      {t:'Delivery & acceptance', s:'Signed Jun 4', tag:'Complete', cls:'good'},
    ]},
  { id:'enotary', device:'phone', name:'E-Notary',
    eyebrow:'Notarized, Without The Appointment',
    subtitle:'Complete Notarization Remotely — No Appointment, No Paper.',
    body:'Verify your identity securely, meet your notary live over video, and walk away with a finalized, notarized document — from wherever you are.',
    rows:[
      {t:'Identity verification', s:'', tag:'Verified', cls:'good'},
      {t:'Live notarization session', s:'Scheduled for 2:00 PM', tag:'Upcoming', cls:'pend'},
    ]},
  { id:'workbench', device:'desktop', name:'Deal Workbench',
    eyebrow:'The Command Center For Every Deal',
    subtitle:'Structure, Price, And Manage Deals End To End — In One Bench.',
    body:'Internal teams assemble every component of a deal in one place — configure terms, pricing, and documents, then drive it straight to funding.',
    rows:[
      {t:'Structure', s:'Configured', tag:'Complete', cls:'good'},
      {t:'Pricing', s:'3 options built', tag:'In Progress', cls:'pend'},
      {t:'Docs & Fund', s:'Not started', tag:'Queued', cls:''},
    ]},
];

function rowHtml(r){
  return `<div class="mrow">
    <div class="rleft"><div class="rt">${r.t}</div>${r.s?`<div class="rs">${r.s}</div>`:''}</div>
    <div class="rright">${r.v?`<div class="rv">${r.v}</div>`:''}${r.tag?`<div class="tag ${r.cls}">${r.tag}</div>`:''}</div>
  </div>`;
}
function buildPhone(a){
  return `<div class="phone-wrap"><div class="phone">
    <div class="notch"></div>
    <div class="screen">
      <div class="hdr">
        <img src="assets/media/leopard-roar.png" alt="">
        <div class="htop"><span class="hb">AMUR</span><span class="hp">MY PROFILE ⌄</span></div>
        <div class="hwelcome"><div class="heyebrow">${a.name}</div><h3>Welcome, Alex!</h3></div>
      </div>
      <div class="body">
        <div class="blab">Your Contracts</div>
        ${a.rows.map(rowHtml).join('')}
      </div>
    </div>
  </div></div>`;
}
function buildDesktop(a){
  return `<div class="desktop-wrap"><div class="desktop">
    <div class="bar"><i></i><i></i><i></i></div>
    <div class="screen">
      <div class="dtop">
        <div><div class="dlab">${a.eyebrow}</div><h3>${a.name}</h3></div>
        <div class="placeholder-badge">Placeholder UI</div>
      </div>
      ${a.rows.map(rowHtml).join('')}
    </div>
  </div></div>`;
}

function renderAppPage(id){
  const a = APP_PAGES.find(x=>x.id===id);
  if(!a){ document.getElementById('slideRoot').textContent = 'Unknown app: '+id; return; }
  document.title = 'Amur — '+a.name;
  document.getElementById('slideRoot').innerHTML = `
    <div class="slide-inner">
      <div class="brand"><img src="assets/logos/logo-leopard.svg" alt=""></div>
      <div class="copy">
        <div class="eyebrow">${a.eyebrow}</div>
        <h1>${a.name}</h1>
        <h2>${a.subtitle}</h2>
        <p>${a.body}</p>
      </div>
      <div class="footer"><span class="fa">AMUR</span><span class="fu">www.goamur.com</span></div>
      ${a.device==='phone' ? buildPhone(a) : buildDesktop(a)}
    </div>
  `;
}

/* fixed 1920x1080 canvas, scaled to fit — same pattern as the kiosk */
function fitStage(){
  const stage = document.getElementById('stage');
  const s = Math.min(window.innerWidth/1920, window.innerHeight/1080);
  stage.style.transform = `translate(-50%,-50%) scale(${s})`;
}
window.addEventListener('resize', fitStage);
fitStage();

/* ============================================================
   NAV BAR — cross-page: each app page has no screen router of its
   own, so Suite/Home/Timeline hand off to amur-showcase.html via a
   query param it reads on boot to jump straight to that state.
   ============================================================ */
document.getElementById('navBack').addEventListener('click', ()=>{
  if(history.length>1) history.back(); else location.href='amur-showcase.html';
});
document.getElementById('navSuite').addEventListener('click', ()=>{ location.href='amur-showcase.html?open=suite'; });
document.getElementById('navHome').addEventListener('click', ()=>{ location.href='amur-showcase.html'; });
document.getElementById('navTimeline').addEventListener('click', ()=>{ location.href='amur-showcase.html?open=timeline'; });
document.getElementById('navMute').addEventListener('click', ()=>{ document.getElementById('navbar').classList.toggle('sound-on'); });
