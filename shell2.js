/* ============================================================
   SiteCRM — shell v2 (layered over app.js)
   Overrides: sidebar() · render() · vDashboard()
   Adds: territory map (real permit coords), today queue, ⌘K palette
   ============================================================ */

const PAGE = {
  "#/":            ["Operations", "Overview"],
  "#/projects":    ["Projects", "Delivery"],
  "#/leadgen":     ["Lead engine", "Public data"],
  "#/enquiries":   ["Enquiries", "Inbox"],
  "#/team":        ["Team", "People"],
  "#/automations": ["Automations", "Agents"],
  "#/quote":       ["Quote builder", "Lead magnet"],
  "#/reports":     ["Reports", "Analysis"],
  "#/settings":    ["Settings", "Workspace"],
};
const NAV_GROUPS = [
  ["Workspace", [["home","Dashboard","#/"],["folder","Projects","#/projects"],["inbox","Enquiries","#/enquiries"]]],
  ["Growth",    [["radar","Lead engine","#/leadgen"],["bolt","Automations","#/automations"]]],
  ["Client",    [["house","Client portal","#/portal/richmond"],["pen","Quote builder","#/quote"]]],
  ["Admin",     [["chart","Reports","#/reports"],["gear","Settings","#/settings"]]],
];

/* ---------- sidebar ---------- */
function sidebar(){
  const h = location.hash || "#/";
  const qual = (LG && LG.leads) ? LG.leads.filter(l => (l.score||0) >= 80).length : null;
  const enqOpen = (S && S.enquiries) ? S.enquiries.filter(e => e.status !== "completed").length : 0;
  const badge = { "#/leadgen": qual, "#/enquiries": enqOpen };
  $("#sidebar").innerHTML =
    `<a class="logo" href="#/"><b>S</b><span>SiteCRM<small>${esc(S?.company?.name || "Ashby & Lowe")}</small></span></a>` +
    NAV_GROUPS.map(([label, items]) =>
      `<div class="side-label">${label}</div>` +
      items.map(([n, text, href]) => {
        const active = href === "#/" ? (h === "#/" || h === "") : h.startsWith(href);
        const b = badge[href];
        return `<a class="nav-btn ${active ? "active" : ""}" href="${href}" title="${text}">
          ${ic(n)}<span class="label-text">${text}</span>${b ? `<span class="badge">${b}</span>` : ""}</a>`;
      }).join("")
    ).join("") +
    `<div class="side-spacer"></div>
     <div class="side-avatar"><i>${esc((S?.company?.owner||"B")[0].toUpperCase())}</i>
       <span>${esc(S?.company?.owner || "Ben")} Ashby<small>Owner · ${esc(S?.company?.currency||"£")}</small></span></div>`;
}

/* ---------- router ---------- */
function render(){
  if (!S) return;
  sidebar();
  const h = location.hash || "#/";
  const [title, kicker] = PAGE[h] || (h.startsWith("#/project/") ? ["Project", "Delivery"]
    : h.startsWith("#/agent/") ? ["Automation", "Agents"]
    : h.startsWith("#/portal/") ? ["Client portal", "Shared view"] : ["SiteCRM", ""]);
  let body;
  if (h.startsWith("#/project/")) body = vProject(h.split("/")[2]);
  else if (h.startsWith("#/agent/")) body = vAgent(h.split("/")[2]);
  else if (h.startsWith("#/portal/")) body = vPortal(h.split("/")[2]);
  else if (h === "#/leadgen") { if (!LG) loadLG().then(render); body = vLeadGen(); }
  else if (h === "#/quote") body = vQuote();
  else if (h === "#/projects") body = vProjects();
  else if (h === "#/enquiries") body = vEnquiries();
  else if (h === "#/team") body = vTeam();
  else if (h === "#/reports") body = vReports();
  else if (h === "#/automations" || h === "#/settings") body = vAutomations();
  else body = vDashboard();

  const now = new Date();
  const clock = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  $("#main").innerHTML = `
    <div class="topbar">
      <div class="crumbline"><span class="kicker">${esc(kicker)}</span><h1>${esc(title)}</h1></div>
      <button class="search-trigger" onclick="openPalette()">
        ${ic("search")}<span>Jump to project, lead, page…</span><kbd>⌘K</kbd>
      </button>
      <span class="sync-badge"><span class="dot live"></span>Live · ${esc(clock)}</span>
    </div>
    ${body}`;
  countUp();

  if (h === "#/agent/weekly-client-update") {
    api("/api/drafts").then(d => {
      const box = $("#draft-box");
      if (box && d.drafts && d.drafts.length) {
        box.innerHTML = `<div class="card pad" style="margin-top:16px"><div class="between"><div class="h2">Latest drafts</div><span class="pill pill-amber">Awaiting PM approval</span></div>
          ${d.drafts.slice(0,3).map(x => `<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:650;font-size:13px">${esc(x.file)}</summary><pre style="white-space:pre-wrap;font-size:12px;color:var(--mut);margin-top:8px">${esc(x.content)}</pre></details>`).join("")}
          <div class="foot-note">Generated from Google Tasks · sending requires one-tap approval (gated).</div></div>`;
      }
    });
  }
}

/* ---------- territory map ---------- */
let MAP_TAB = "london";
const TERRITORY = {
  nyc:    { label: "NYC · permits",   src: "nyc_dob", minLat: 40.49, maxLat: 40.87, minLng: -74.26, maxLng: -73.68 },
  london: { label: "SW London · planning", src: "planit", minLat: 51.33, maxLat: 51.52, minLng: -0.46, maxLng: -0.12 },
};
const MW = 800, MH = 400, MPAD = 44;

const leadsAll = () => (LG && LG.leads) ? LG.leads : [];

function project(t, lat, lng){
  const x = MPAD + ((lng - t.minLng) / (t.maxLng - t.minLng)) * (MW - 2 * MPAD);
  const y = MPAD + ((t.maxLat - lat) / (t.maxLat - t.minLat)) * (MH - 2 * MPAD);
  return [x, y];
}
function hull(pts){
  if (pts.length < 3) return pts;
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0]);
  const lo = []; for (const q of p){ while (lo.length>=2 && cross(lo[lo.length-2],lo[lo.length-1],q)<=0) lo.pop(); lo.push(q); }
  const up = []; for (let i=p.length-1;i>=0;i--){ const q=p[i]; while (up.length>=2 && cross(up[up.length-2],up[up.length-1],q)<=0) up.pop(); up.push(q); }
  lo.pop(); up.pop(); return lo.concat(up);
}
function mapSVG(tab){
  const t = TERRITORY[tab];
  const pts = leadsAll().filter(l => l.source === t.src && l.lat && l.lng);
  const cost = pts.map(l => +l.cost || 0);
  const maxCost = Math.max(1, ...cost);
  const coords = pts.map(l => project(t, +l.lat, +l.lng));
  const h = hull(coords);
  const hullPath = h.length >= 3 ? "M" + h.map(c => c.map(n => n.toFixed(1)).join(",")).join("L") + "Z" : "";

  // blueprint grid
  let grid = "";
  for (let x = MPAD; x <= MW - MPAD + 1; x += (MW - 2*MPAD)/10)
    grid += `<line x1="${x}" y1="${MPAD}" x2="${x}" y2="${MH-MPAD}"/>`;
  for (let y = MPAD; y <= MH - MPAD + 1; y += (MH - 2*MPAD)/6)
    grid += `<line x1="${MPAD}" y1="${y}" x2="${MW-MPAD}" y2="${y}"/>`;

  // area labels at cluster centroids
  const groups = {};
  pts.forEach((l, i) => { const a = l.area || "—"; (groups[a] = groups[a] || []).push(coords[i]); });
  const labels = Object.entries(groups).map(([a, cs]) => {
    const cx = cs.reduce((s, c) => s + c[0], 0) / cs.length;
    const cy = cs.reduce((s, c) => s + c[1], 0) / cs.length;
    return `<text class="bp-label" x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" text-anchor="middle">${esc(a.toUpperCase())}</text>`;
  }).join("");

  const dots = pts.map((l, i) => {
    const [x, y] = coords[i];
    const v = +l.cost || 0;
    const r = (v ? 3.4 + 6.6 * Math.sqrt(v / maxCost) : 4.2 + 2.4 * ((l.score || 60) / 100)).toFixed(1);
    const pushed = l.status === "pushed";
    const fill = pushed ? "var(--bp-dot)" : "var(--bp-dot-2)";
    const val = v ? gbp(v) : `score ${l.score ?? "—"}`;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(+r+3.2).toFixed(1)}" fill="${fill}" opacity=".15"/><circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" fill-opacity="${pushed ? ".92" : ".78"}"
      stroke="${pushed ? "#ffd7ba" : "#b8fff2"}" stroke-width=".6" style="--i:${i}"
      onclick="openLead('${esc(l.uid)}')" ><title>${esc(l.title || "")} — ${val}${l.area ? " · " + esc(l.area) : ""}</title></circle>`;
  }).join("");

  return `<svg class="territory" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Territory map of ${t.label}">
    <rect x="0" y="0" width="${MW}" height="${MH}" fill="none"/>
    <g class="bp-grid">${grid}</g>
    ${hullPath ? `<path d="${hullPath}" fill="rgba(255,157,92,.06)" stroke="rgba(255,157,92,.3)" stroke-width="1.2" stroke-dasharray="5 4"/>` : ""}
    ${labels}
    ${dots}
  </svg>`;
}
function mapCard(){
  if (!LG) return `<div class="card mapcard"><div class="maphd"><h2>Territory</h2></div><div class="mapwrap"><div class="skel" style="height:340px;background:#0d1d2c"></div></div></div>`;
  const t = TERRITORY[MAP_TAB];
  const pts = leadsAll().filter(l => l.source === t.src && l.lat && l.lng);
  const pushed = pts.filter(l => l.status === "pushed").length;
  const total = pts.reduce((s, l) => s + (+l.cost || 0), 0);
  const counts = {}; pts.forEach(l => { const a = l.area || "—"; counts[a] = (counts[a] || 0) + 1; });
  const topAreas = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([a,n])=>`${a} ${n}`).join(" · ");
  return `<div class="card mapcard">
    <div class="maphd">
      <div><h2>Territory</h2><div class="sub">Live permit &amp; planning locations</div></div>
      <div class="tabs">
        <button class="${MAP_TAB==='nyc'?'on':''}" onclick="MAP_TAB='nyc';render()">NYC</button>
        <button class="${MAP_TAB==='london'?'on':''}" onclick="MAP_TAB='london';render()">LONDON</button>
      </div>
    </div>
    <div class="mapwrap">${mapSVG(MAP_TAB)}</div>
    <div class="map-foot">
      <span class="key"><span class="sw" style="background:var(--bp-dot)"></span>In CRM (${pushed})</span>
      <span class="key"><span class="sw" style="background:var(--bp-dot-2)"></span>New (${pts.length - pushed})</span>
      ${total ? `<span class="key">Pipeline ${gbp(total)}</span>` : ""}
      <span class="stat">${pts.length} plotted${topAreas ? " · " + topAreas : ""}</span>
    </div>
  </div>`;
}

/* ---------- today queue ---------- */
function todayQueue(){
  const th = (LG && LG.config && LG.config.threshold) || 55;
  const leads = leadsAll().filter(l => l.status !== "dismissed" && (l.score || 0) >= th);
  leads.sort((a, b) => (b.score||0) - (a.score||0) || (+b.cost||0) - (+a.cost||0));
  const overdue = [];
  (S.projects || []).forEach(p => (p.tasks||[]).forEach(t => {
    if (t.status !== "completed" && isOver(t.due)) overdue.push({ p, t });
  }));
  const items = [];
  leads.slice(0, 4).forEach((l, i) => items.push({
    hot: i === 0,
    title: l.title || l.uid,
    meta: [l.area, l.cost ? gbp(l.cost) : null, `score ${l.score}`, l.source === "planit" ? "UK planning" : "NYC permit"].filter(Boolean),
    href: "#/leadgen", icon: "radar", action: "Open lead"
  }));
  overdue.slice(0, 3).forEach(({ p, t }) => items.push({
    title: t.title, meta: [p.name, "overdue", dueFmt(t.due)], href: `#/project/${p.key}`, icon: "folder", action: "Open project"
  }));
  if (!items.length) return `<div class="empty">Nothing urgent. The engine runs at 07:30.</div>`;
  return `<ul class="queue">${items.map((it, i) => `
    <li class="${it.hot ? "hot" : ""}">
      <span class="rank">${i + 1}</span>
      <div class="q-main">
        <div class="q-title" title="${esc(it.title)}">${esc(it.title)}</div>
        <div class="q-meta">${it.meta.map(m => `<span>${esc(m)}</span>`).join("")}</div>
      </div>
      <a class="btn btn-sm btn-ghost" href="${it.href}">${esc(it.action)}</a>
    </li>`).join("")}</ul>`;
}

/* ---------- dashboard ---------- */
function vDashboard(){
  const f = S.finance;
  const leads = leadsAll();
  const qual = leads.filter(l => (l.score||0) >= 80).length;
  const pushed = leads.filter(l => l.status === "pushed").length;
  const kpi = (lbl, val, foot, num, fmt) => `<div class="card kpi"><div class="lbl">${lbl}</div><div class="val"${num != null ? ` data-count="${num}" data-fmt="${fmt || "int"}"` : ""}>${val}</div><div class="foot">${foot}</div></div>`;
  const QUEUE_HTML = todayQueue();
  const QUEUE_N = (QUEUE_HTML.match(/<li/g) || []).length;
  const cashVals = cashMode === "weekly" ? f.cashWeekly : f.cashMonthly;
  const cashLabels = cashMode === "weekly" ? ["Sep","","Oct","","Nov","","Dec"] : ["May","Jun","Jul","Aug","Sep","Oct","Nov"];
  return `
  <div class="dash-head">
    <div>
      <div class="h1">${greeting()}, ${esc(S.company.owner)}</div>
      <div class="sub">${esc(S.company.name)} · ${esc(S.company.tagline)} — every job, site team and pound in one place.</div>
    </div>
    <div class="row">
      <a class="btn btn-ghost" href="#/leadgen">${ic("radar")} Lead engine</a>
      <a class="btn btn-orange" href="#/projects">${ic("arrow")} View projects</a>
    </div>
  </div>

  <div class="kpis">
    ${kpi("Pipeline value", gbp(f.pipelineValue), `<span class="delta-up">▲ ${f.pipelineDelta}%</span> vs last quarter`, f.pipelineValue, "gbp")}
    ${kpi("Open enquiries", gbp(f.openEnquiriesValue), `${f.openEnquiriesCount} live · awaiting quote`, f.openEnquiriesValue, "gbp")}
    ${kpi("Cash this week", gbp(f.cashThisWeek), `<span class="delta-up">▲ ${Math.round((f.cashThisWeek/Math.max(1,f.cashLastWeek)-1)*100)}%</span> on last week`, f.cashThisWeek, "gbp")}
    ${kpi("Leads ≥ 80", String(qual), `${pushed} in CRM · ${leads.length} in store`, qual, "int")}
  </div>

  <div class="detail-grid" style="grid-template-columns:minmax(0,1.72fr) minmax(0,1fr)">
    ${mapCard()}
    <div class="card pad">
      <div class="between" style="margin-bottom:6px"><div class="h2">Today's queue</div><span class="pill pill-orange">${QUEUE_N} actions</span></div>
      ${QUEUE_HTML}
      <div class="foot-note">Ranked by score × job value, then overdue tasks.</div>
    </div>
  </div>

  <div class="detail-grid" style="grid-template-columns:minmax(0,1.72fr) minmax(0,1fr);margin-top:14px">
    <div class="card pad">
      <div class="between"><div><div class="h2">Cash collected</div><div class="sub">Target vs won, last seven months</div></div>
        <div class="seg"><button class="${cashMode==='weekly'?'on':''}" onclick="cashMode='weekly';render()">Weekly</button><button class="${cashMode==='monthly'?'on':''}" onclick="cashMode='monthly';render()">Monthly</button></div>
      </div>
      <div style="margin-top:10px">${bars(cashVals, "var(--orange)", { h: 168, labels: cashLabels, hover: v => gbp(v) })}</div>
    </div>
    <div class="card pad">
      <div class="between" style="margin-bottom:8px"><div class="h2">Agents on shift</div><a class="faint" href="#/automations" style="font-size:11.5px">All →</a></div>
      ${(S.agents||[]).slice(0,5).map(a => `<div class="mini-proj" onclick="location.hash='#/agent/${a.id}'">
        <div class="between"><span class="nm">${esc(a.name)}</span><span class="pill ${a.enabled ? 'pill-green' : 'pill-gray'}">${a.enabled ? "on" : "off"}</span></div>
        <div class="loc">${esc(a.desc || "")}</div></div>`).join("")}
      <div class="foot-note">Tick a task on the dashboard, it syncs to your phone.</div>
    </div>
  </div>`;
}

/* ---------- ⌘K palette ---------- */
function paletteItems(){
  const items = [];
  Object.entries(PAGE).forEach(([href, [t, k]]) => items.push({ group: "Pages", label: t, hint: k, href }));
  (S?.projects || []).forEach(p => items.push({ group: "Projects", label: p.name, hint: p.location || "", href: `#/project/${p.key}` }));
  (S?.agents || []).forEach(a => items.push({ group: "Automations", label: a.name, hint: "agent", href: `#/agent/${a.id}` }));
  leadsAll().slice(0, 80).forEach(l => items.push({ group: "Leads", label: l.title || l.uid, hint: l.area || "", href: "#/leadgen" }));
  return items;
}
let PAL_SEL = 0, PAL_RES = [];
function openPalette(){
  let el = $("#palette");
  if (!el) {
    el = document.createElement("div");
    el.id = "palette"; el.className = "palette";
    el.innerHTML = `<div class="box" role="dialog" aria-label="Command palette">
      <input id="pal-input" placeholder="Search pages, projects, leads…" autocomplete="off">
      <div class="res" id="pal-res"></div></div>`;
    el.addEventListener("click", e => { if (e.target === el) closePalette(); });
    document.body.appendChild(el);
    $("#pal-input").addEventListener("input", () => palRender());
    $("#pal-input").addEventListener("keydown", e => {
      if (e.key === "ArrowDown"){ PAL_SEL = Math.min(PAL_SEL+1, PAL_RES.length-1); palRender(); e.preventDefault(); }
      else if (e.key === "ArrowUp"){ PAL_SEL = Math.max(0, PAL_SEL-1); palRender(); e.preventDefault(); }
      else if (e.key === "Enter"){ const r = PAL_RES[PAL_SEL]; if (r){ location.hash = r.href; closePalette(); } }
      else if (e.key === "Escape"){ closePalette(); }
    });
  }
  PAL_SEL = 0; el.classList.add("open");
  const inp = $("#pal-input"); inp.value = ""; palRender(); setTimeout(() => inp.focus(), 20);
}
function closePalette(){ const el = $("#palette"); if (el) el.classList.remove("open"); }
function palRender(){
  const q = ($("#pal-input")?.value || "").toLowerCase().trim();
  const all = paletteItems();
  PAL_RES = q ? all.filter(i => (i.label + " " + i.hint).toLowerCase().includes(q)).slice(0, 40)
              : all.filter(i => i.group === "Pages").concat(all.filter(i => i.group !== "Pages").slice(0, 8));
  PAL_SEL = Math.min(PAL_SEL, Math.max(0, PAL_RES.length - 1));
  let lastGroup = "";
  $("#pal-res").innerHTML = PAL_RES.map((r, i) => {
    const head = r.group !== lastGroup ? `<div class="k">${r.group}</div>` : "";
    lastGroup = r.group;
    return head + `<button class="${i === PAL_SEL ? "sel" : ""}" onclick="location.hash='${r.href}';closePalette()">
      <span>${esc(r.label)}</span><span class="hint">${esc(r.hint || "")}</span></button>`;
  }).join("") || `<div class="empty" style="padding:22px">No matches.</div>`;
}


/* ---------- lead drawer ---------- */
function openLead(uid){
  const l = leadsAll().find(x => x.uid === uid || x.id === uid);
  if (!l) return;
  let el = $("#lead-sheet");
  if (!el){ el = document.createElement("div"); el.id = "lead-sheet"; el.className = "sheet-wrap"; document.body.appendChild(el); }
  const v = +l.cost || 0;
  const why = String(l.score_why || "").split(";").map(s => s.trim()).filter(Boolean).slice(0, 6);
  el.innerHTML = `<div class="sheet-back" onclick="closeLead()"></div>
    <aside class="sheet" role="dialog" aria-label="Lead detail">
      <div class="sheet-hd">
        <span class="pill ${l.source === "planit" ? "pill-blue" : "pill-green"}">${l.source === "planit" ? "UK planning" : "NYC permit"}</span>
        <button class="btn btn-sm btn-ghost" onclick="closeLead()">Close</button>
      </div>
      <h3>${esc(l.title || l.uid)}</h3>
      <div class="mut" style="font-size:12.5px">${esc(l.area || "")}${l.date ? " · " + esc(l.date) : ""}${l.app_type ? " · " + esc(l.app_type) : ""}</div>
      <div class="sheet-grid">
        <div><div class="lbl">Score</div><div class="big-metric">${l.score ?? "—"}</div></div>
        <div><div class="lbl">Job value</div><div class="big-metric">${v ? gbp(v) : "—"}</div></div>
        <div><div class="lbl">Status</div><div class="big-metric" style="font-size:15px;text-transform:capitalize">${esc(l.status || "new")}</div></div>
      </div>
      ${why.length ? `<div class="h2" style="margin-top:16px">Why it scored</div><ul class="why">${why.map(w => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      ${l.description ? `<div class="h2" style="margin-top:16px">The job</div><p class="sub" style="margin-top:4px">${esc(l.description.slice(0, 340))}</p>` : ""}
      <div class="sheet-actions">
        <button class="btn btn-orange" onclick="pushLead('${esc(l.id)}')">Add to CRM</button>
        <button class="btn btn-ghost" onclick="dismissLead('${esc(l.id)}')">Dismiss</button>
        ${l.link ? `<a class="btn btn-ghost" href="${esc(l.link)}" target="_blank" rel="noopener">Public record</a>` : ""}
      </div>
    </aside>`;
  el.classList.add("open");
}
function closeLead(){ const el = $("#lead-sheet"); if (el) el.classList.remove("open"); }
async function pushLead(id){
  toast("Adding to Google Tasks…");
  const r = await api("/api/leadgen/push", { id });
  LG = await api("/api/leadgen"); closeLead(); render();
  toast(r && r.ok ? "Added to CRM ✓" : "Could not push — see console");
}
async function dismissLead(id){
  await api("/api/leadgen/dismiss", { id });
  LG = await api("/api/leadgen"); closeLead(); render(); toast("Dismissed");
}


/* ---------- v2: real borough geometry + value heat (overrides above) ---------- */
let MAP_MODE = "heat";
let GEO = {};
async function loadGeo(){
  for (const k of ["nyc","london"]){
    try { const r = await fetch("geo/" + k + ".json"); GEO[k] = r.ok ? await r.json() : null; }
    catch(e){ GEO[k] = null; }
  }
  render();
}
function projFn(t){
  const W = MW - 2*MPAD, H = MH - 2*MPAD;
  const latMid = (t.maxLat + t.minLat) / 2, aspect = Math.cos(latMid * Math.PI / 180);
  const w = (t.maxLng - t.minLng) * aspect, h = (t.maxLat - t.minLat);
  const s = Math.min(W / w, H / h);
  const ox = (MW - w*s) / 2, oy = (MH - h*s) / 2;
  return (lat, lng) => [ox + (lng - t.minLng)*aspect*s, oy + (t.maxLat - lat)*s];
}
function normArea(a){
  const s = String(a || "").toLowerCase();
  if (s.includes("richmond")) return "richmond upon thames";
  if (s.includes("kingston")) return "kingston upon thames";
  return s;
}
function heatFor(tab, featName){
  const t = TERRITORY[tab], key = String(featName || "").toLowerCase();
  const inArea = leadsAll().filter(l => l.source === t.src && l.area && (() => {
    const a = normArea(l.area); return a === key || key.includes(a) || a.includes(key);
  })());
  const cost = inArea.reduce((s, l) => s + (+l.cost || 0), 0);
  return { n: inArea.length, cost, v: cost || inArea.length, name: featName };
}
function mapSVG(tab){
  const t = TERRITORY[tab], P = projFn(t);
  const pts = leadsAll().filter(l => l.source === t.src && l.lat && l.lng);
  const feats = (GEO[tab] && GEO[tab].features) || [];
  const heats = feats.map(f => heatFor(tab, f.properties.name));
  const maxV = Math.max(1, ...heats.map(h => h.v));
  let paths = "";
  feats.forEach((f, i) => {
    const h = heats[i];
    const alpha = MAP_MODE === "heat" ? (0.05 + 0.55 * (h.v / maxV)) : 0.03;
    const d = f.geometry.coordinates.map(poly =>
      poly.map(ring => "M" + ring.map(([lng, lat]) => { const [x, y] = P(lat, lng); return x.toFixed(1) + "," + y.toFixed(1); }).join("L") + "Z").join("")
    ).join("");
    paths += `<path d="${d}" fill="rgba(255,157,92,${alpha.toFixed(3)})" stroke="rgba(255,255,255,.16)" stroke-width=".8" stroke-linejoin="round"><title>${esc(h.name)} — ${h.cost ? gbp(h.cost) : h.n + " leads"}</title></path>`;
  });
  let grid = "";
  for (let x = MPAD; x <= MW - MPAD + 1; x += (MW - 2*MPAD)/10) grid += `<line x1="${x}" y1="${MPAD}" x2="${x}" y2="${MH-MPAD}"/>`;
  for (let y = MPAD; y <= MH - MPAD + 1; y += (MH - 2*MPAD)/6) grid += `<line x1="${MPAD}" y1="${y}" x2="${MW-MPAD}" y2="${y}"/>`;
  const costs = pts.map(l => +l.cost || 0), maxCost = Math.max(1, ...costs);
  const dots = pts.map((l, i) => {
    const [x, y] = P(+l.lat, +l.lng); const v = +l.cost || 0;
    const r = (v ? 3.2 + 6.2 * Math.sqrt(v / maxCost) : 4 + 2.2 * ((l.score || 60) / 100)).toFixed(1);
    const pushed = l.status === "pushed";
    const fill = pushed ? "var(--bp-dot)" : "var(--bp-dot-2)";
    const val = v ? gbp(v) : "score " + (l.score ?? "—");
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(+r+3).toFixed(1)}" fill="${fill}" opacity=".14"/>`
      + `<circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" fill-opacity="${pushed ? ".95" : ".8"}" stroke="${pushed ? "#ffd7ba" : "#b8fff2"}" stroke-width=".6" style="--i:${i}" onclick="openLead('${esc(l.uid)}')"><title>${esc(l.title || "")} — ${val}</title></circle>`;
  }).join("");
  return `<svg class="territory" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Territory map"><g class="bp-grid">${grid}</g>${paths}${dots}</svg>`;
}
function mapCard(){
  const t = TERRITORY[MAP_TAB];
  const pts = leadsAll().filter(l => l.source === t.src && l.lat && l.lng);
  const pushed = pts.filter(l => l.status === "pushed").length;
  const total = pts.reduce((s, l) => s + (+l.cost || 0), 0);
  const counts = {}; pts.forEach(l => { const a = l.area || "—"; counts[a] = (counts[a] || 0) + 1; });
  const topAreas = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([a, n]) => `${a} ${n}`).join(" · ");
  return `<div class="card mapcard">
    <div class="maphd">
      <div><h2>Territory</h2><div class="sub">${GEO[MAP_TAB] ? "Borough boundaries · live permits" : "Loading geometry…"}</div></div>
      <div class="tabs">
        <button class="${MAP_TAB === "london" ? "on" : ""}" onclick="MAP_TAB='london';render()">LONDON</button>
        <button class="${MAP_TAB === "nyc" ? "on" : ""}" onclick="MAP_TAB='nyc';render()">NYC</button>
        <button class="${MAP_MODE === "heat" ? "on" : ""}" onclick="MAP_MODE='heat';render()">HEAT</button>
        <button class="${MAP_MODE === "dots" ? "on" : ""}" onclick="MAP_MODE='dots';render()">DOTS</button>
      </div>
    </div>
    <div class="mapwrap">${mapSVG(MAP_TAB)}</div>
    <div class="map-foot">
      <span class="key"><span class="sw" style="background:var(--bp-dot)"></span>In CRM (${pushed})</span>
      <span class="key"><span class="sw" style="background:var(--bp-dot-2)"></span>New (${pts.length - pushed})</span>
      ${total ? `<span class="key">Pipeline ${gbp(total)}</span>` : ""}
      <span class="stat">${pts.length} plotted${topAreas ? " · " + topAreas : ""}</span>
    </div>
  </div>`;
}

/* ---------- boot ---------- */
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); openPalette(); }
  if (e.key === "Escape") closePalette();
});
window.addEventListener("hashchange", render);
if (typeof loadLG === "function" && !LG) loadLG().then(render);
TERRITORY.nyc.minLat = 40.49; TERRITORY.nyc.maxLat = 40.92;
TERRITORY.nyc.minLng = -74.27; TERRITORY.nyc.maxLng = -73.68;
TERRITORY.london.minLat = 51.28; TERRITORY.london.maxLat = 51.70;
TERRITORY.london.minLng = -0.52; TERRITORY.london.maxLng = 0.34;
load();
loadGeo();
setInterval(() => { if (!document.hidden) load(); }, 90000);

function countUp(){
  let reduce = false;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(e){}
  document.querySelectorAll(".kpi .val[data-count]").forEach(el => {
    const target = +el.dataset.count; if (!target) return;
    const fmt = el.dataset.fmt, f = v => fmt === "gbp" ? gbp(v) : Math.round(v).toLocaleString("en-GB");
    // final value is already in the HTML; only animate if motion is allowed
    if (reduce) { el.textContent = f(target); return; }
    const t0 = performance.now(), dur = 700;
    let closed = false;
    const close = () => { if (closed) return; closed = true; el.textContent = f(target); };
    (function tick(t){
      if (closed) return;
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = f(target * e);
      if (k < 1) requestAnimationFrame(tick); else close();
    })(t0);
    // hard guarantee: even if rAF is throttled or the clock is frozen
    setTimeout(close, dur + 300);
  });
}
