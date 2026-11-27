/* SiteCRM frontend — replica of @mattxwebb's construction CRM, wired to Google Tasks */
"use strict";

/* ---------- icons ---------- */
const I = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6Z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 15.2c2.6.4 4.3 1.9 5 4.8"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  doc: '<path d="M6 2h9l5 5v15H6Z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
  star: '<path d="m12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8Z"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  pen: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  swap: '<path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7"/>',
  ruler: '<path d="m3 17 14-14 4 4L7 21Z"/><path d="m8 12 1.5 1.5M11 9l1.5 1.5M14 6l1.5 1.5"/>',
  shield: '<path d="M12 2 4 5.5v6c0 5 3.4 8.6 8 10.5 4.6-1.9 8-5.5 8-10.5v-6Z"/><path d="m9 12 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
  spark: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5 19 19M19 5l-2.5 2.5M7.5 16.5 5 19"/><circle cx="12" cy="12" r="3"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
  send: '<path d="M22 2 11 13M22 2 15 22l-4-9-9-4Z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  flag: '<path d="M4 22V3"/><path d="M4 4h14l-2.5 4L18 12H4"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
  play: '<path d="M6 4v16l14-8Z"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  truck: '<path d="M1 5h13v11H1Z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="6" cy="18.5" r="2"/><circle cx="17" cy="18.5" r="2"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12 18.5 5.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  house: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-2.5 0-4.5-1-4.5-3S9 2.5 12 8c3-5.5 4.5-3 4.5-1S14.5 8 12 8Z"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
};
const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[n] || I.doc}</svg>`;

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const gbp = n => "£" + (n >= 1e6 ? (n / 1e6).toFixed(2) + "m" : n >= 1e3 ? Math.round(n / 1e3) + "k" : n);
const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600); };
const STATIC_MAP = { "/api/state": "data/state.json", "/api/leadgen": "data/leadgen.json" };
const api = async (path, body) => {
  if (STATIC_MAP[path]) { const r = await fetch(STATIC_MAP[path], { cache: "no-store" }); return r.json(); }
  if (path === "/api/health") return { ok: true };
  if (path === "/api/drafts") return { drafts: [] };
  if (body) { try { toast("Demo build - changes are not saved."); } catch (e) {} return { ok: false, demo: true }; }
  return {};
};
const dueFmt = d => { if (!d) return ""; const dt = new Date(d); return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
const isOver = d => d && new Date(d) < new Date(new Date().toDateString());
const greeting = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };

let S = null; // state
let cashMode = "weekly";

async function load(force) {
  if (force) api("/api/refresh");
  S = await api("/api/state");
  render();
}

/* ---------- sidebar ---------- */
const NAV = [
  ["home", "Dashboard", "#/"],
  ["folder", "Projects", "#/projects"],
  ["radar", "Lead Engine", "#/leadgen"],
  ["inbox", "Enquiries", "#/enquiries"],
  ["users", "Team", "#/team"],
  ["bolt", "Automations", "#/automations"],
  ["house", "Client Portal", "#/portal/richmond"],
  ["pen", "Quote Builder", "#/quote"],
  ["chart", "Reports", "#/reports"],
  ["gear", "Settings", "#/settings"],
];
function sidebar() {
  const h = location.hash || "#/";
  $("#sidebar").innerHTML =
    `<a class="logo" href="#/">//</a>` +
    NAV.map(([n, tip, href]) => {
      const active = href === "#/" ? h === "#/" || h === "" : h.startsWith(href);
      return `<a class="nav-btn ${active ? "active" : ""}" href="${href}">${ic(n)}<span class="tip">${tip}</span></a>`;
    }).join("") +
    `<div class="side-spacer"></div>
     <a class="nav-btn" href="#/automations">${ic("phone")}<span class="tip">Support</span></a>
     <div class="side-avatar">BC</div>`;
}

/* ---------- charts ---------- */
function bars(values, color, { h = 150, labels = [], hover = v => v } = {}) {
  const max = Math.max(...values) * 1.15;
  const n = values.length, w = 100 / n;
  const rects = values.map((v, i) => {
    const bh = Math.max(3, (v / max) * (h - 22));
    const x = i * w + w * 0.22, bw = w * 0.56;
    return `<rect x="${x}%" y="${h - 14 - bh}" width="${bw}%" height="${bh}" rx="4" fill="${color}" opacity="${i === n - 1 ? 1 : 0.82}"><title>${hover(v, i)}</title></rect>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 100 ${h}" preserveAspectRatio="none" style="height:${h}px">${rects}</svg>` +
    (labels.length ? `<div class="chart-x">${labels.map(l => `<span>${l}</span>`).join("")}</div>` : "");
}
function dualBars(rows, h = 150) {
  const max = Math.max(...rows.flatMap(r => [r.won, r.target])) * 1.15;
  const n = rows.length, w = 100 / n;
  const rects = rows.map((r, i) => {
    const x = i * w;
    const bh1 = (r.target / max) * (h - 22), bh2 = (r.won / max) * (h - 22);
    return `<rect x="${x + w * 0.14}%" y="${h - 14 - bh1}" width="${w * 0.34}%" height="${bh1}" rx="3" fill="#bfdbfe"><title>${r.m} target: £${r.target}k</title></rect>
            <rect x="${x + w * 0.52}%" y="${h - 14 - bh2}" width="${w * 0.34}%" height="${bh2}" rx="3" fill="${i === n - 2 ? "var(--orange)" : "var(--blue)"}"><title>${r.m} won: £${r.won}k</title></rect>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 100 ${h}" preserveAspectRatio="none" style="height:${h}px">${rects}</svg>
    <div class="chart-x">${rows.map(r => `<span>${r.m}</span>`).join("")}</div>`;
}

/* ---------- views ---------- */
function vDashboard() {
  const f = S.finance, team = S.team;
  const onSite = S.projects.reduce((a, p) => a + (p.onSiteToday || 0), 0);
  const enqOpen = S.enquiries.filter(e => e.status !== "completed");
  const kpi = (lbl, val, foot) => `<div class="card kpi"><div class="lbl">${lbl}</div><div class="val">${val}</div><div class="foot">${foot}</div></div>`;
  const cashVals = cashMode === "weekly" ? f.cashWeekly : f.cashMonthly;
  const cashLabels = cashMode === "weekly" ? ["Sep", "", "Oct", "", "Nov", "", "Dec"] : ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  return `
  <div class="dash-head">
    <div>
      <div class="h1">${greeting()}, ${S.company.owner}</div>
      <div class="sub">Every project, every site team and every pound in one place. Updated live from site.</div>
    </div>
    <div class="row">
      <button class="btn btn-orange" onclick="toast('Team invites live in the full build — demo')">${ic("plus")} Add team member</button>
      <a class="btn btn-ghost" href="#/projects">View projects ${ic("arrow")}</a>
    </div>
  </div>
  <div class="kpis">
    ${kpi("Pipeline value", gbp(f.pipelineValue), `<span class="delta-up">▲ ${f.pipelineDelta}%</span> vs last quarter`)}
    ${kpi("Open enquiries", gbp(f.openEnquiriesValue), `${f.openEnquiriesCount} new · ${enqOpen.length} in Google Tasks`)}
    ${kpi("On site today", onSite, `across ${S.projects.length} live sites`)}
    ${kpi("Cash received", gbp(f.cashReceivedQTD), `<span class="delta-up">▲ ${f.cashDelta}%</span> this quarter`)}
  </div>
  <div class="dash-grid">
    <div class="card pad">
      <div class="between"><div class="h2">Site team</div><span class="pill pill-gray">${team.length}</span></div>
      <div class="team-grid">
        ${team.map(t => `<div class="team-card"><div class="avatar" style="background:${t.color}">${t.initials}</div><div><div class="nm">${esc(t.name)}</div><div class="rl">${esc(t.role)}</div></div></div>`).join("")}
      </div>
      <div class="foot-note" style="margin-top:14px">${onSite} operatives on site today · live from project records</div>
    </div>
    <div class="card pad">
      <div class="between">
        <div><div class="h2">Cash received</div></div>
        <div class="seg">
          <button class="${cashMode === "weekly" ? "on" : ""}" onclick="cashMode='weekly';render()">Weekly</button>
          <button class="${cashMode === "monthly" ? "on" : ""}" onclick="cashMode='monthly';render()">Monthly</button>
        </div>
      </div>
      <div class="row" style="margin-top:10px;gap:18px">
        <div class="big-metric">${gbp(f.cashReceivedQTD)}</div>
        <div><div style="font-weight:700">${gbp(f.cashThisWeek)}</div><div class="faint" style="font-size:11.5px">this week</div></div>
        <div><div class="delta-up">▲ ${f.cashDelta}%</div><div class="faint" style="font-size:11.5px">vs prev</div></div>
      </div>
      ${bars(cashVals, "var(--blue)", { labels: cashLabels, hover: v => `£${v}k` })}
    </div>
    <div class="card pad">
      <div class="between"><div class="h2">Won vs target</div><span class="pill pill-blue">Forecast</span></div>
      <div class="row" style="margin-top:10px;gap:18px">
        <div><div class="big-metric">${gbp(f.avgProjectValue)}</div><div class="faint" style="font-size:11.5px">average project value</div></div>
        <div><div class="delta-up">▲ ${f.avgProjectDelta}%</div><div class="faint" style="font-size:11.5px">vs last year</div></div>
      </div>
      ${dualBars(f.forecast)}
      <div class="row" style="gap:14px;margin-top:8px;font-size:11.5px;color:var(--faint)">
        <span class="row" style="gap:5px"><span class="dot" style="background:var(--blue)"></span> Won</span>
        <span class="row" style="gap:5px"><span class="dot" style="background:#bfdbfe"></span> Target</span>
        <span class="row" style="gap:5px"><span class="dot" style="background:var(--orange)"></span> Current month</span>
      </div>
    </div>
  </div>
  <div class="dash-grid2">
    <div class="card pad">
      <div class="between"><div class="h2">Coming up</div><a class="mut" style="font-size:12.5px" href="#/projects">Calendar →</a></div>
      <div style="margin-top:6px">
        ${S.schedule.map(s => {
          const kind = { meeting: ["calendar", "var(--blue-soft)", "var(--blue)"], milestone: ["flag", "var(--green-soft)", "var(--green)"], logistics: ["truck", "var(--amber-soft)", "var(--amber)"], sales: ["phone", "var(--purple-soft)", "var(--purple)"] }[s.kind] || ["clock", "#f1f5f9", "var(--mut)"];
          return `<div class="sched-item"><div class="sched-ic" style="background:${kind[1]};color:${kind[2]}">${ic(kind[0])}</div><div><div class="t">${esc(s.title)}</div><div class="w">${esc(s.when)}</div></div></div>`;
        }).join("")}
      </div>
    </div>
    <div class="card pad">
      <div class="between"><div class="h2">Active projects</div><a class="mut" style="font-size:12.5px" href="#/projects">All →</a></div>
      <div style="margin-top:6px">
        ${S.projects.map(p => `<div class="mini-proj" onclick="location.hash='#/project/${p.key}'">
          <div class="between"><span class="t">${esc(p.location)} — ${esc(p.name)}</span><span class="mut" style="font-size:12px">${p.complete}%</span></div>
          <div class="bar"><i style="width:${p.complete}%"></i></div>
        </div>`).join("")}
      </div>
    </div>
    <div class="card pad">
      <div class="between"><div class="h2">Latest enquiries</div><a class="mut" style="font-size:12.5px" href="#/enquiries">All →</a></div>
      <div style="margin-top:6px">
        ${enqOpen.slice(0, 3).map(e => `<div class="enq-mini"><div class="t">${esc(e.title)}</div><div class="s">${esc((e.notes || "").split("\n")[0])}</div></div>`).join("") || '<div class="empty">No open enquiries</div>'}
      </div>
    </div>
  </div>
  <div class="foot-note">Projects & enquiries live from Google Tasks · financials are demo figures · rebuilt from @mattxwebb's reel by PrismAI</div>`;
}

function vProjects() {
  return `
  <div class="between">
    <div><div class="h1">Projects</div><div class="sub">Every live job, synced with Google Tasks.</div></div>
    <button class="btn btn-orange" onclick="toast('New project = new Google Tasks list (full build)')">${ic("plus")} New project</button>
  </div>
  <div class="proj-grid">
    ${S.projects.map(p => `
    <div class="card proj-card" onclick="location.hash='#/project/${p.key}'">
      <div class="proj-hero" style="background:linear-gradient(120deg,${p.hero[0]},${p.hero[1]})">
        <div class="loc">${esc(p.location)}</div><div class="nm">${esc(p.name)}</div>
      </div>
      <div class="proj-body">
        <div class="between">
          <span class="pill ${p.status === "On Track" ? "pill-green" : "pill-red"}">${p.status === "On Track" ? "●" : "▲"} ${p.status}</span>
          <b>${gbp(p.value)}</b>
        </div>
        <div class="proj-meta"><span>${esc(p.client)}</span><span>${p.doneCount}/${p.taskCount} tasks</span></div>
        <div class="bar orange"><i style="width:${p.complete}%"></i></div>
        <div class="proj-meta"><span>${p.complete}% complete</span><span>Handover ${dueFmt(p.handover)}</span></div>
      </div>
    </div>`).join("")}
  </div>`;
}

function taskRow(p, t) {
  const done = t.status === "completed";
  return `<div class="task ${done ? "done" : ""}">
    <button class="cb" onclick="toggleTask('${p.key}','${t.id}',${done})">${ic("check")}</button>
    <div class="grow">
      <div class="tt">${esc(t.title)}</div>
      ${t.notes ? `<div class="nt">${esc(t.notes)}</div>` : ""}
    </div>
    ${t.due ? `<span class="due ${!done && isOver(t.due) ? "over" : ""}">${dueFmt(t.due)}</span>` : ""}
    <button class="del" onclick="delTask('${p.key}','${t.id}')" title="Delete">${ic("x")}</button>
  </div>`;
}

function vProject(key) {
  const p = S.projects.find(x => x.key === key);
  if (!p) return `<div class="empty">Project not found</div>`;
  const tasks = p.tasks || [];
  const phases = tasks.filter(t => t.title.startsWith("Phase")).sort((a, b) => a.title.localeCompare(b.title));
  const kids = tasks.filter(t => !t.title.startsWith("Phase"));
  const orphans = kids.filter(t => !phases.some(ph => ph.id === t.parent));
  const group = (ph) => {
    const items = kids.filter(t => t.parent === ph.id).sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));
    const done = items.filter(t => t.status === "completed").length;
    return `<div class="phase">
      <div class="phase-h">${ic("flag")} ${esc(ph.title)} <span class="cnt">${done}/${items.length}</span></div>
      ${items.map(t => taskRow(p, t)).join("")}
    </div>`;
  };
  return `
  <div class="crumb"><a href="#/projects">${ic("back")}</a> <a href="#/projects">Projects</a> <span>/</span> <span>${esc(p.location)}</span>
    <span class="grow"></span><span class="sync-badge"><span class="dot"></span> Google Tasks · synced ${S.tasksCachedSecondsAgo ?? 0}s ago</span>
    <button class="btn btn-ghost btn-sm" onclick="load(true);toast('Refreshing from Google Tasks…')">${ic("refresh")} Sync</button>
  </div>
  <div class="hero" style="background:linear-gradient(120deg,${p.hero[0]},${p.hero[1]})">
    <div>
      <div class="loc">${esc(p.location)} · ${esc(p.client)}</div>
      <h1>${esc(p.name)}</h1>
      <div class="cl">Started ${dueFmt(p.start)} · Handover ${dueFmt(p.handover)}</div>
    </div>
    <div class="row">
      <span class="pill ${p.status === "On Track" ? "pill-green" : "pill-red"}" style="background:${p.status === "On Track" ? "rgba(22,163,74,.18)" : "rgba(220,38,38,.2)"};color:${p.status === "On Track" ? "#86efac" : "#fca5a5"}">${p.status}</span>
      <button class="btn btn-dark" onclick="toast('Project editing lives in the full build — demo')">${ic("edit")} Edit project</button>
    </div>
  </div>
  <div class="detail-metrics">
    <div class="card dm"><div class="lbl">On site today</div><div class="val">${p.onSiteToday}</div><div class="foot">operatives</div></div>
    <div class="card dm"><div class="lbl">Complete</div><div class="val">${p.complete}%</div><div class="foot">${p.doneCount} of ${p.taskCount} tasks</div></div>
    <div class="card dm"><div class="lbl">Hours</div><div class="val">${p.hoursUsed}</div><div class="foot">of ${p.hoursBudget} hrs budget</div></div>
    <div class="card dm"><div class="lbl">Contract value</div><div class="val">${gbp(p.value)}</div><div class="foot">fixed price</div></div>
    <div class="card dm"><div class="lbl">Handover</div><div class="val">${dueFmt(p.handover)}</div><div class="foot">${p.status}</div></div>
  </div>
  <div class="detail-grid">
    <div class="card pad">
      <div class="between">
        <div class="h2">Site tasks</div>
        <span class="pill pill-blue">Live · Google Tasks</span>
      </div>
      <div class="sub" style="margin-bottom:4px">Tick a task here — it updates in Google Tasks instantly.</div>
      ${phases.map(group).join("")}
      ${orphans.length ? `<div class="phase"><div class="phase-h">Other</div>${orphans.map(t => taskRow(p, t)).join("")}</div>` : ""}
      <div class="add-task">
        <input id="newtask" placeholder="Add a task to this project…" onkeydown="if(event.key==='Enter')addTask('${p.key}')">
        <button class="btn btn-dark" onclick="addTask('${p.key}')">${ic("plus")} Add</button>
      </div>
    </div>
    <div>
      <div class="card pad">
        <div class="h2">About this job</div>
        <p class="mut" style="margin-top:8px;font-size:13px">${esc(p.description)}</p>
      </div>
      <div class="card pad" style="margin-top:14px">
        <div class="between"><div class="h2">Labour this week</div><span class="pill pill-gray">hrs/day</span></div>
        ${bars(p.labourWeek, "var(--orange)", { h: 120, labels: ["Mon", "Tues", "Wed", "Thu", "Fri"], hover: v => `${v} hrs` })}
      </div>
    </div>
  </div>`;
}

function vEnquiries() {
  const enq = S.enquiries || [];
  return `
  <div class="between">
    <div><div class="h1">Enquiries</div><div class="sub">Every lead the AI has touched — stored as Google Tasks.</div></div>
    <span class="sync-badge"><span class="dot"></span> Google Tasks · live</span>
  </div>
  <div class="agent-list" style="margin-top:20px">
    ${enq.map(e => {
      const done = e.status === "completed";
      const lines = (e.notes || "").split("\n");
      return `<div class="card enq-card">
        <button class="cb task-cb ${done ? "done" : ""}" style="width:19px;height:19px;border-radius:6px;border:1.8px solid ${done ? "var(--green)" : "#cbd5e1"};background:${done ? "var(--green)" : "#fff"};display:grid;place-items:center;color:#fff;flex:none;margin-top:2px" onclick="toggleEnq('${e.id}',${done})">${ic("check")}</button>
        <div class="grow">
          <div class="between"><span class="tt" style="${done ? "text-decoration:line-through;color:var(--faint)" : ""}">${esc(e.title)}</span>
          ${e.due ? `<span class="due" style="font-size:11px;font-weight:600;color:var(--mut);background:#f1f5f9;padding:2px 8px;border-radius:99px">${dueFmt(e.due)}</span>` : `<span class="pill pill-gray">closed</span>`}</div>
          <div class="enq-notes">${esc(e.notes || "")}</div>
        </div>
      </div>`;
    }).join("") || '<div class="card empty">No enquiries yet</div>'}
  </div>`;
}

function vTeam() {
  return `
  <div class="h1">Team</div><div class="sub">The people behind every site.</div>
  <div class="proj-grid" style="grid-template-columns:repeat(4,1fr)">
    ${S.team.map(t => `<div class="card pad" style="text-align:center">
      <div class="avatar" style="background:${t.color};width:56px;height:56px;font-size:17px;margin:6px auto 12px">${t.initials}</div>
      <div class="h2">${esc(t.name)}</div><div class="sub">${esc(t.role)}</div>
    </div>`).join("")}
  </div>`;
}

function vAutomations() {
  const agents = S.agents;
  const running = agents.filter(a => a.enabled).length;
  const totalTasks = S.projects.reduce((a, p) => a + p.taskCount, 0) + S.enquiries.length;
  return `
  <div class="between">
    <div><div class="h1">Automations</div><div class="sub">AI agents that handle the work for you — wired to your stack.</div></div>
    <button class="btn btn-ghost" onclick="load(true);toast('Refreshing…')">${ic("refresh")} Refresh</button>
  </div>
  <div class="auto-stats">
    <div class="card kpi"><div class="lbl">Agents running</div><div class="val">${running}</div><div class="foot">${agents.length - running} paused · toggle any agent</div></div>
    <div class="card kpi"><div class="lbl">Tasks in Google Tasks</div><div class="val">${totalTasks}</div><div class="foot"><span class="delta-up">live</span> across ${S.projects.length + 1} lists</div></div>
  </div>
  <div class="agent-list">
    ${agents.map(a => `
    <div class="card agent-card" onclick="location.hash='#/agent/${a.id}'">
      <div class="agent-ic">${ic(a.icon)}</div>
      <div class="grow">
        <div class="row" style="gap:9px;flex-wrap:wrap">
          <span class="nm">${esc(a.name)}</span>
          ${a.live ? `<span class="live-badge"><span class="dot"></span> Live</span>` : ""}
          ${!a.enabled ? `<span class="pill pill-gray">Paused</span>` : ""}
        </div>
        <div class="ds">${esc(a.desc)}</div>
        <div class="agent-stats">
          ${a.stats.map(s => `<div><div class="v">${s.v}</div><div class="l">${s.l}</div></div>`).join("")}
        </div>
      </div>
      <div class="agent-right">
        <button class="toggle ${a.enabled ? "on" : ""}" onclick="event.stopPropagation();toggleAgent('${a.id}',${!a.enabled})"></button>
        <span class="faint" style="font-size:11.5px">${esc(a.schedule)}</span>
        <span class="mut" style="font-size:12px">View workflow →</span>
      </div>
    </div>`).join("")}
  </div>
  <div class="foot-note">Lead Responder is wired to the live reply-handler cron (26 AgentMail inboxes). Weekly Client Update drafts from Google Tasks — sending stays approval-gated. Other agents are ready-to-activate. Demo performance figures.</div>`;
}

function vAgent(id) {
  const a = S.agents.find(x => x.id === id);
  if (!a) return `<div class="empty">Agent not found</div>`;
  const live = a.liveStatus;
  return `
  <div class="crumb"><a href="#/automations">${ic("back")}</a> <a href="#/automations">Automations</a> <span>/</span> <span>${esc(a.name)}</span></div>
  <div class="wf-head">
    <div class="agent-ic" style="width:52px;height:52px">${ic(a.icon)}</div>
    <div class="grow">
      <div class="row" style="gap:9px"><span class="h1" style="font-size:22px">${esc(a.name)}</span>
      ${a.live ? `<span class="live-badge"><span class="dot"></span> Live</span>` : ""}</div>
      <div class="sub">${esc(a.stepsLabel)} · ${esc(a.schedule)}</div>
    </div>
    <button class="toggle ${a.enabled ? "on" : ""}" onclick="toggleAgent('${a.id}',${!a.enabled})"></button>
    <button class="btn btn-dark" onclick="runTest('${a.id}')">${ic("play")} Run test</button>
  </div>
  <div class="card pad">
    <div class="h2">How it runs</div>
    <div class="wf-chain">
      ${a.workflow.map((w, i) => `
        ${i > 0 ? `<div class="wf-link">${ic("arrow")}</div>` : ""}
        <div class="wf-node">
          <span class="kind k-${w.kind.replace(" ", "-")}">${w.kind}</span>
          <div class="nic">${ic(w.icon)}</div>
          <div class="t">${esc(w.title)}</div>
          <div class="s">${esc(w.sub)}</div>
        </div>`).join("")}
    </div>
  </div>
  ${a.snapshots.length ? `<div class="snap-grid">${a.snapshots.map(s => `
    <div class="card pad"><div class="h2">${esc(s.title)}</div><div style="margin-top:8px">
      ${s.rows.map(r => `<div class="snap-row"><span class="mut">${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}
    </div></div>`).join("")}</div>` : ""}
  ${a.id === "weekly-client-update" ? '<div id="draft-box"></div>' : ""}
  ${live ? `<div class="live-panel">
    <div class="h">${ic("bolt")} Live wiring — Hermes cron</div>
    <div class="kv"><span>Cron job</span><span>${esc(live.name)}</span></div>
    <div class="kv"><span>Status</span><span style="color:${live.state === "active" ? "#86efac" : "#fca5a5"}">${esc(live.state)}</span></div>
    <div class="kv"><span>Schedule</span><span>${esc(live.schedule || "—")}</span></div>
    <div class="kv"><span>Last run</span><span>${esc(live.last_run || "—")}</span></div>
    ${S.live.sent_events != null ? `<div class="kv"><span>Outreach events processed</span><span>${S.live.sent_events}</span></div>` : ""}
    ${S.live.replies != null ? `<div class="kv"><span>Replies captured</span><span>${S.live.replies}</span></div>` : ""}
  </div>` : ""}
  <div class="card pad" style="margin-top:16px">
    <div class="between"><div class="h2">History</div><span class="pill ${a.enabled ? "pill-green" : "pill-gray"}">${a.enabled ? "Running" : "Paused"}</span></div>
    <div style="margin-top:6px">
      ${a.history.map(h => `<div class="hist-item"><span class="t">${esc(h.t)}</span><span>${esc(h.txt)}</span></div>`).join("")}
    </div>
    <div id="test-out"></div>
  </div>
  <div class="foot-note">${esc(a.liveLabel)}</div>`;
}

/* ---------- actions ---------- */
async function toggleTask(key, id, wasDone) {
  const r = await api("/api/task/update", { project: key, taskId: id, status: wasDone ? "needsAction" : "completed" });
  if (r.ok) { toast(wasDone ? "Task reopened in Google Tasks" : "Task completed in Google Tasks ✓"); await load(); }
  else toast("Google Tasks error: " + (r.error || "?").slice(0, 80));
}
async function toggleEnq(id, wasDone) {
  const r = await api("/api/task/update", { project: "enquiries", taskId: id, status: wasDone ? "needsAction" : "completed" });
  if (r.ok) { toast("Enquiry updated in Google Tasks ✓"); await load(); }
  else toast("Error: " + (r.error || "?").slice(0, 80));
}
async function addTask(key) {
  const inp = $("#newtask"); const title = inp.value.trim();
  if (!title) return;
  inp.value = "";
  toast("Adding to Google Tasks…");
  const r = await api("/api/task/create", { project: key, title });
  if (r.ok) { toast("Task added to Google Tasks ✓"); await load(); }
  else toast("Error: " + (r.error || "?").slice(0, 80));
}
async function delTask(key, id) {
  const r = await api("/api/task/delete", { project: key, taskId: id });
  if (r.ok) { toast("Deleted from Google Tasks"); await load(); }
  else toast("Error: " + (r.error || "?").slice(0, 80));
}
async function toggleAgent(id, enabled) {
  const r = await api("/api/agent/toggle", { id, enabled });
  if (r.ok) { toast(enabled ? "Agent enabled" : "Agent paused"); await load(); }
}
async function runTest(id) {
  toast("Running test…");
  const r = await api("/api/agent/test", { id });
  const el = $("#test-out");
  if (el) el.innerHTML = `<div class="test-out">${esc(r.output || JSON.stringify(r))}</div>`;
  toast(r.ok ? "Test run complete ✓" : "Test failed");
}

/* ---------- lead engine ---------- */
let LG = null, lgFilter = "all", lgBusy = false;
async function loadLG() { LG = await api("/api/leadgen"); }
const scorePill = s => s >= 80 ? "pill-green" : s >= 65 ? "pill-blue" : s >= 55 ? "pill-amber" : "pill-gray";
function vLeadGen() {
  if (!LG) return `<div class="skel" style="height:400px"></div>`;
  const leads = LG.leads || [];
  const runs = (LG.state && LG.state.runs) || [];
  const last = runs[runs.length - 1];
  const cfg = LG.config || {};
  const th = cfg.threshold || 55;
  const qualified = leads.filter(l => l.score >= th);
  const pushed = leads.filter(l => l.status === "pushed");
  let view = leads.filter(l => l.status !== "dismissed");
  if (lgFilter === "uk") view = view.filter(l => l.source === "planit");
  if (lgFilter === "us") view = view.filter(l => l.source === "nyc_dob");
  if (lgFilter === "qualified") view = view.filter(l => l.score >= th);
  if (lgFilter === "pushed") view = view.filter(l => l.status === "pushed");
  const srcCard = (key, s) => `
    <div class="card pad grow">
      <div class="between">
        <div class="row">${ic(key === "planit" ? "doc" : "card")}<div><div class="h2">${esc(s.label || key)}</div><div class="faint" style="font-size:12px">${esc(s.provider || "")}</div></div></div>
        <span class="pill pill-green"><span class="dot" style="background:var(--green)"></span> Live · $0</span>
      </div>
      <div class="sub" style="margin-top:8px">${key === "planit" ? `Areas: ${(s.areas || []).join(", ")} · last ${s.recent_days} days` : `All 5 boroughs · last ${s.days} days · building work only`}</div>
      <div class="row" style="margin-top:12px">
        <button class="btn btn-dark btn-sm" ${lgBusy ? "disabled" : ""} onclick="runScan('${key}')">${ic("radar")} Scan ${key === "planit" ? "UK" : "NYC"}</button>
        <span class="faint" style="font-size:12px">${leads.filter(l => l.source === key).length} leads in store</span>
      </div>
    </div>`;
  return `
  <div class="between">
    <div><div class="h1">Lead Engine</div><div class="sub">Public planning & permit data → scored leads → straight into the CRM. No keys, no ad spend.</div></div>
    <button class="btn btn-orange" ${lgBusy ? "disabled" : ""} onclick="runScan('all')">${ic("radar")} ${lgBusy ? "Scanning…" : "Run full scan"}</button>
  </div>
  <div class="kpis" style="margin-top:20px">
    <div class="card kpi"><div class="lbl">Leads in store</div><div class="val">${leads.length}</div><div class="foot">deduped across runs</div></div>
    <div class="card kpi"><div class="lbl">Qualified (≥${th})</div><div class="val">${qualified.length}</div><div class="foot">ready for outreach</div></div>
    <div class="card kpi"><div class="lbl">Pushed to CRM</div><div class="val">${pushed.length}</div><div class="foot">in Google Tasks</div></div>
    <div class="card kpi"><div class="lbl">Last scan</div><div class="val" style="font-size:19px">${last ? last.found + " found" : "—"}</div><div class="foot">${last ? last.ts.slice(0, 16).replace("T", " ") + " · " + last.new + " new" : "never run"}</div></div>
  </div>
  <div class="row" style="gap:14px;align-items:stretch">${srcCard("planit", (cfg.sources || {}).planit || {})}${srcCard("nyc_dob", (cfg.sources || {}).nyc_dob || {})}</div>
  <div class="card pad" style="margin-top:14px">
    <div class="between" style="flex-wrap:wrap">
      <div class="h2">Scanned leads</div>
      <div class="seg">
        ${[["all", "All"], ["uk", "UK planning"], ["us", "NYC permits"], ["qualified", "Qualified"], ["pushed", "In CRM"]].map(([k, l]) => `<button class="${lgFilter === k ? "on" : ""}" onclick="lgFilter='${k}';render()">${l}</button>`).join("")}
      </div>
    </div>
    <div style="margin-top:10px">
      ${view.slice(0, 60).map(l => `
      <div class="task" style="align-items:center">
        <span class="pill ${scorePill(l.score)}" style="flex:none;width:52px;justify-content:center;font-size:13px;font-weight:800">${l.score}</span>
        <div class="grow">
          <div class="tt">${esc(l.title)} ${l.status === "pushed" ? '<span class="pill pill-green" style="margin-left:6px">In CRM</span>' : ""}</div>
          <div class="nt">${esc((l.description || "").slice(0, 160))}${(l.description || "").length > 160 ? "…" : ""}</div>
          <div class="faint" style="font-size:11px;margin-top:3px">${l.source === "planit" ? "UK planning" : "NYC permit"} · ${esc(l.area || "")} · ${esc(l.date || "")} · ${esc(l.state || "")}${l.applicant ? " · owner: " + esc(l.applicant) : ""}</div>
        </div>
        <div class="row" style="flex:none">
          ${l.link ? `<a class="btn btn-ghost btn-sm" href="${esc(l.link)}" target="_blank" rel="noopener">${ic("external")}</a>` : ""}
          ${l.status !== "pushed" ? `<button class="btn btn-dark btn-sm" onclick="pushLead('${esc(l.id)}')">Push →</button>` : ""}
          ${l.status !== "pushed" ? `<button class="del" style="opacity:1" onclick="dismissLead('${esc(l.id)}')" title="Dismiss">${ic("x")}</button>` : ""}
        </div>
      </div>`).join("") || '<div class="empty">No leads match this filter — run a scan.</div>'}
    </div>
    ${view.length > 60 ? `<div class="foot-note">Showing top 60 of ${view.length} — sorted by score.</div>` : ""}
  </div>
  <div class="foot-note">Sources: UK PlanIt (planit.org.uk — 20.8M planning applications, 417 authorities) + NYC Open Data DOB NOW permits. Score = recency + job intent + size/value + approval status + contactability. Outreach stays approval-gated.</div>`;
}
async function runScan(src) {
  lgBusy = true; render(); toast("Scanning public data… (30–90s)");
  const r = await api("/api/leadgen/run", { source: src });
  lgBusy = false;
  await loadLG(); await load();
  if (r.ok) toast(`Scan done: ${r.run.found} found · ${r.run.new} new · ${r.run.pushed} pushed to CRM`);
  else toast("Scan error: " + (r.error || "?").slice(0, 80));
}
async function pushLead(id) {
  toast("Pushing to Google Tasks…");
  const r = await api("/api/leadgen/push", { id });
  if (r.ok) { toast("Lead added to Google Tasks ✓"); await loadLG(); render(); }
  else toast("Error: " + (r.errors || [r.error]).join("; ").slice(0, 90));
}
async function dismissLead(id) {
  await api("/api/leadgen/dismiss", { id });
  await loadLG(); render(); toast("Lead dismissed");
}

/* ---------- client portal ---------- */
let portalStars = 0;
function vPortal(key) {
  const p = S.projects.find(x => x.key === key) || S.projects[0];
  const tasks = (p.tasks || []).filter(t => !t.title.startsWith("Phase"));
  const done = tasks.filter(t => t.status === "completed");
  const handover = tasks.find(t => /handover/i.test(t.title));
  const signedOff = handover && handover.status === "completed";
  const paidPct = 60, outstanding = Math.round(p.value * (1 - paidPct / 100));
  const reviewDraft = `We used ${S.company.name} for our ${p.name.toLowerCase()} in ${p.location} and the experience was first class. The team kept the site tidy, communicated every step, and finished on schedule. The weekly updates made it easy to follow progress. Couldn't recommend them more highly.`;
  const photos = done.slice(0, 4).map((t, i) => ({ cap: t.title, date: dueFmt(t.completed || t.due), hue: [210, 28, 150, 260][i % 4] }));
  return `
  <div class="crumb"><span class="pill pill-blue">Client view</span> <span class="mut">What ${esc(p.client.split(" ")[0])} sees — shared securely from the CRM</span></div>
  <div class="hero" style="background:linear-gradient(120deg,${p.hero[0]},${p.hero[1]})">
    <div>
      <div class="loc">${esc(p.location)} · Your project</div>
      <h1>${esc(p.name)}</h1>
      <div class="cl">Hi ${esc(p.client.split(" ")[0])} — here's everything happening on your build.</div>
    </div>
    <span class="pill" style="background:rgba(22,163,74,.18);color:#86efac">${signedOff ? "Signed off ✓" : p.status}</span>
  </div>
  <div class="detail-metrics" style="grid-template-columns:repeat(4,1fr)">
    <div class="card dm"><div class="lbl">Progress</div><div class="val">${p.complete}%</div><div class="bar" style="margin-top:8px"><i style="width:${p.complete}%"></i></div></div>
    <div class="card dm"><div class="lbl">On site today</div><div class="val">${p.onSiteToday}</div><div class="foot">operatives</div></div>
    <div class="card dm"><div class="lbl">Handover</div><div class="val">${dueFmt(p.handover)}</div><div class="foot">${signedOff ? "completed" : "on schedule"}</div></div>
    <div class="card dm"><div class="lbl">Balance outstanding</div><div class="val">${gbp(outstanding)}</div><div class="foot">${gbp(p.value)} contract · ${paidPct}% paid</div></div>
  </div>
  <div class="detail-grid">
    <div>
      <div class="card pad">
        <div class="between"><div class="h2">Site photos</div><span class="pill pill-gray">Updated weekly</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
          ${photos.map(ph => `<div style="border-radius:12px;overflow:hidden;border:1px solid var(--line)">
            <div style="height:110px;background:linear-gradient(135deg,hsl(${ph.hue},45%,38%),hsl(${ph.hue + 30},50%,22%));display:grid;place-items:center;color:rgba(255,255,255,.85)">${ic("house", "ic-lg")}</div>
            <div style="padding:8px 10px"><div style="font-weight:650;font-size:12.5px">${esc(ph.cap)}</div><div class="faint" style="font-size:11px">${esc(ph.date)}</div></div>
          </div>`).join("") || '<div class="empty">Photos appear as milestones complete</div>'}
        </div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <div class="h2">What's been done</div>
        <div style="margin-top:8px">
          ${done.map(t => `<div class="hist-item"><span class="t">${dueFmt(t.completed || t.due)}</span><span>✅ ${esc(t.title)}</span></div>`).join("") || '<div class="empty">Nothing completed yet</div>'}
        </div>
        <div class="h2" style="margin-top:16px">Coming next</div>
        <div style="margin-top:8px">
          ${tasks.filter(t => t.status !== "completed").sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999")).slice(0, 4).map(t => `<div class="hist-item"><span class="t">${dueFmt(t.due)}</span><span>${esc(t.title)}</span></div>`).join("")}
        </div>
      </div>
    </div>
    <div>
      <div class="card pad">
        <div class="h2">Payments</div>
        <div class="snap-row"><span class="mut">Contract</span><b>${gbp(p.value)}</b></div>
        <div class="snap-row"><span class="mut">Paid to date</span><b>${gbp(Math.round(p.value * paidPct / 100))}</b></div>
        <div class="snap-row"><span class="mut">Outstanding</span><b style="color:var(--orange)">${gbp(outstanding)}</b></div>
        <button class="btn btn-orange" style="width:100%;justify-content:center;margin-top:12px" onclick="toast('Stripe payment link goes here in the live build')">${ic("card")} Pay balance</button>
      </div>
      <div class="card pad" style="margin-top:14px">
        <div class="h2">Sign-off</div>
        <p class="sub">Happy with the finished project? Sign it off here — it updates the CRM instantly.</p>
        ${signedOff
          ? `<div class="pill pill-green" style="margin-top:10px">✓ Project signed off — thank you!</div>`
          : `<button class="btn btn-dark" style="width:100%;justify-content:center;margin-top:12px" onclick="signOff('${p.key}')">${ic("check")} Approve & sign off</button>`}
      </div>
      <div class="card pad" style="margin-top:14px;background:linear-gradient(135deg,#fffbeb,#fff)">
        <div class="row">${ic("gift", "ic-md")}<div class="h2">Loyalty card</div></div>
        <div class="row" style="gap:6px;margin:12px 0">
          ${[1, 2, 3, 4, 5].map(i => `<div style="width:34px;height:34px;border-radius:50%;border:2px ${i === 1 ? "solid var(--orange)" : "dashed #cbd5e1"};display:grid;place-items:center;color:${i === 1 ? "var(--orange)" : "#cbd5e1"};font-size:13px;font-weight:800">${i === 1 ? "★" : i}</div>`).join("")}
        </div>
        <div class="sub">1 of 5 stamps — complete a project to earn <b>£500 off</b> your next build or a referral bonus.</div>
      </div>
      <div class="card pad" style="margin-top:14px">
        <div class="h2">Leave a review</div>
        <div class="row" style="gap:4px;margin:10px 0">
          ${[1, 2, 3, 4, 5].map(i => `<button style="font-size:24px;color:${i <= portalStars ? "var(--orange)" : "#cbd5e1"}" onclick="portalStars=${i};render()">★</button>`).join("")}
        </div>
        <textarea id="review-text" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:12.5px;min-height:130px;outline:none">${esc(reviewDraft)}</textarea>
        <button class="btn btn-dark" style="width:100%;justify-content:center;margin-top:10px" onclick="toast('Opens the Google review form in the live build — every job becomes a review')">${ic("star")} Post to Google</button>
      </div>
      <div class="card pad" style="margin-top:14px">
        <div class="h2">Documents</div>
        ${["Contract & schedule", "Planning drawings", "Building control certs", "Warranties"].map(d => `<div class="snap-row"><span class="mut row" style="gap:7px">${ic("doc", "ic-sm")} ${d}</span><button class="btn btn-ghost btn-sm" onclick="toast('Document download in the live build')">PDF</button></div>`).join("")}
      </div>
    </div>
  </div>`;
}
async function signOff(key) {
  const p = S.projects.find(x => x.key === key);
  const handover = (p.tasks || []).find(t => /handover/i.test(t.title) && !t.title.startsWith("Phase"));
  if (!handover) { toast("No handover task found"); return; }
  const r = await api("/api/task/update", { project: key, taskId: handover.id, status: "completed" });
  if (r.ok) { toast("Project signed off — CRM updated ✓"); await load(); }
  else toast("Error: " + (r.error || "?").slice(0, 80));
}

/* ---------- visual quote builder ---------- */
const Q = { type: "rear", width: 5, depth: 4, storeys: 1, finish: "standard", extras: {}, step: 1, name: "", email: "", postcode: "", done: false };
const QTYPES = {
  rear: { label: "Rear extension", rate: 2800, icon: "house" },
  side: { label: "Side return", rate: 2600, icon: "house" },
  loft: { label: "Loft conversion", rate: 2200, icon: "layers" },
  new: { label: "New build", rate: 2400, icon: "flag" },
};
const QFINISH = { standard: { label: "Standard", mult: 1.0, desc: "Quality spec, plastered & painted, standard fittings" }, premium: { label: "Premium", mult: 1.25, desc: "Upgraded glazing, premium finishes, designer kitchen" }, luxury: { label: "Luxury", mult: 1.55, desc: "Architectural glazing, bespoke joinery, stone & smart home" } };
const QEXTRAS = [
  ["lantern", "Roof lantern", 4500], ["ufh", "Underfloor heating", 3200], ["bifold", "Bifold doors", 6800],
  ["skylight", "Skylights ×2", 2400], ["kitchen", "Kitchen fit-out", 12000], ["landscaping", "Landscaping", 8500],
];
function qEstimate() {
  const t = QTYPES[Q.type];
  const area = Q.width * Q.depth * (Q.type === "loft" ? 1 : Q.storeys);
  const base = area * t.rate * (Q.storeys === 2 && Q.type !== "loft" ? 1.18 : 1) * QFINISH[Q.finish].mult;
  const extras = QEXTRAS.filter(([k]) => Q.extras[k]).reduce((a, [, , p]) => a + p, 0);
  const total = base + extras;
  return { area, base, extras, total, low: Math.round(total * 0.88 / 1000) * 1000, high: Math.round(total * 1.12 / 1000) * 1000 };
}
function qHouseSVG() {
  const extW = 30 + Q.width * 9, extD = 22 + Q.depth * 5;
  const two = Q.storeys === 2 && Q.type !== "loft";
  const extH = two ? 64 : 36;
  const isLoft = Q.type === "loft", isNew = Q.type === "new";
  const houseW = isNew ? 120 : 96, houseH = isNew ? 74 : 56;
  return `<svg viewBox="0 0 340 210" style="width:100%;max-width:420px">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset="1" stop-color="#eff6ff"/></linearGradient></defs>
    <rect width="340" height="210" rx="14" fill="url(#sky)"/>
    <rect x="0" y="168" width="340" height="42" fill="#d1fae5"/>
    <rect x="30" y="${168 - houseH}" width="${houseW}" height="${houseH}" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
    <polygon points="25,${168 - houseH} ${30 + houseW / 2},${168 - houseH - 26} ${35 + houseW},${168 - houseH}" fill="#475569"/>
    <rect x="${30 + houseW * 0.2}" y="${168 - houseH + 14}" width="16" height="16" fill="#bfdbfe" stroke="#64748b"/>
    <rect x="${30 + houseW * 0.6}" y="${168 - houseH + 14}" width="16" height="16" fill="#bfdbfe" stroke="#64748b"/>
    <rect x="${30 + houseW * 0.42}" y="${168 - 26}" width="15" height="26" fill="#64748b"/>
    ${isLoft ? `<rect x="${30 + houseW * 0.3}" y="${168 - houseH - 34}" width="34" height="24" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/><rect x="${30 + houseW * 0.3 + 6}" y="${168 - houseH - 28}" width="22" height="12" fill="#fed7aa"/>` : ""}
    ${!isLoft ? `<g>
      <rect x="${30 + houseW}" y="${168 - extH}" width="${extW}" height="${extH}" fill="#f97316" opacity="0.9" stroke="#c2410c" stroke-width="1.5"/>
      <rect x="${30 + houseW + 6}" y="${168 - extH + 8}" width="${extW - 12}" height="${extH - 16}" fill="#ffedd5" opacity="0.85"/>
      ${Q.extras.bifold ? `<line x1="${30 + houseW + extW / 3}" y1="${168 - extH + 8}" x2="${30 + houseW + extW / 3}" y2="${168 - 8}" stroke="#c2410c"/><line x1="${30 + houseW + 2 * extW / 3}" y1="${168 - extH + 8}" x2="${30 + houseW + 2 * extW / 3}" y2="${168 - 8}" stroke="#c2410c"/>` : ""}
      ${Q.extras.lantern ? `<rect x="${30 + houseW + extW * 0.3}" y="${168 - extH - 12}" width="${extW * 0.4}" height="12" fill="#bfdbfe" stroke="#64748b"/>` : ""}
      ${two ? `<line x1="${30 + houseW}" y1="${168 - extH / 2}" x2="${30 + houseW + extW}" y2="${168 - extH / 2}" stroke="#c2410c" stroke-dasharray="3 3"/>` : ""}
    </g>` : ""}
    ${Q.extras.skylight ? `<rect x="${30 + houseW * 0.15}" y="${168 - houseH - 16}" width="14" height="10" fill="#bfdbfe" stroke="#64748b" transform="rotate(-25 ${30 + houseW * 0.15} ${168 - houseH - 16})"/>` : ""}
    <text x="30" y="196" font-size="11" fill="#475569" font-family="sans-serif">${QTYPES[Q.type].label} · ${Q.width}m × ${Q.depth}m${!isLoft && two ? " · 2 storey" : ""} · ${QFINISH[Q.finish].label}</text>
  </svg>`;
}
function vQuote() {
  const e = qEstimate();
  const stepBtn = (n, l) => `<div class="row" style="gap:6px"><div style="width:24px;height:24px;border-radius:50%;background:${Q.step >= n ? "var(--orange)" : "#e2e8f0"};color:${Q.step >= n ? "#fff" : "var(--mut)"};display:grid;place-items:center;font-size:12px;font-weight:700">${n}</div><span style="font-size:12.5px;font-weight:${Q.step === n ? 700 : 500};color:${Q.step === n ? "var(--ink)" : "var(--faint)"}">${l}</span></div>`;
  if (Q.done) return `
  <div class="card pad" style="max-width:640px;margin:40px auto;text-align:center">
    <div style="width:56px;height:56px;border-radius:50%;background:var(--green-soft);color:var(--green);display:grid;place-items:center;margin:0 auto 14px">${ic("check")}</div>
    <div class="h1" style="font-size:22px">Quote request received</div>
    <p class="sub" style="margin:8px 0 16px">Your ${QTYPES[Q.type].label.toLowerCase()} estimate is <b>${gbp(e.low)}–${gbp(e.high)}</b>. We've saved your details and will be in touch within one working day with a full PDF quote.</p>
    <div class="card pad" style="text-align:left;background:#fafbfc">
      <div class="snap-row"><span class="mut">Project</span><b>${QTYPES[Q.type].label} · ${Q.width}×${Q.depth}m</b></div>
      <div class="snap-row"><span class="mut">Finish</span><b>${QFINISH[Q.finish].label}</b></div>
      <div class="snap-row"><span class="mut">Extras</span><b>${QEXTRAS.filter(([k]) => Q.extras[k]).map(([, l]) => l).join(", ") || "None"}</b></div>
      <div class="snap-row"><span class="mut">Contact</span><b>${esc(Q.name)} · ${esc(Q.postcode)}</b></div>
    </div>
    <div class="row" style="justify-content:center;margin-top:16px">
      <button class="btn btn-ghost" onclick="Q.done=false;Q.step=1;render()">Start another</button>
      <button class="btn btn-dark" onclick="window.print()">${ic("doc")} Print / save PDF</button>
    </div>
  </div>`;
  return `
  <div class="between">
    <div><div class="h1">Visual Quote Builder</div><div class="sub">The lead magnet from the reel — customers design their build, see the price live, and hand over their details for the PDF.</div></div>
    <span class="pill pill-blue">Embeddable on any website</span>
  </div>
  <div class="row" style="gap:22px;margin:16px 0">${stepBtn(1, "Project")}${stepBtn(2, "Size")}${stepBtn(3, "Finish & extras")}${stepBtn(4, "Details")}</div>
  <div class="detail-grid" style="grid-template-columns:1fr 360px">
    <div class="card pad">
      ${Q.step === 1 ? `
        <div class="h2">What are you building?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
          ${Object.entries(QTYPES).map(([k, t]) => `<button class="card pad" style="text-align:left;border:2px solid ${Q.type === k ? "var(--orange)" : "var(--line)"};cursor:pointer" onclick="Q.type='${k}';render()">
            <div class="row">${ic(t.icon)}<b>${t.label}</b></div>
            <div class="faint" style="font-size:12px;margin-top:4px">from £${t.rate.toLocaleString()}/m²</div>
          </button>`).join("")}
        </div>` : ""}
      ${Q.step === 2 ? `
        <div class="h2">How big?</div>
        <div style="margin-top:14px">
          <div class="between"><span class="mut">Width</span><b>${Q.width}m</b></div>
          <input type="range" min="3" max="8" step="0.5" value="${Q.width}" style="width:100%" oninput="Q.width=parseFloat(this.value);render()">
          <div class="between" style="margin-top:12px"><span class="mut">Depth</span><b>${Q.depth}m</b></div>
          <input type="range" min="3" max="6" step="0.5" value="${Q.depth}" style="width:100%" oninput="Q.depth=parseFloat(this.value);render()">
          ${Q.type !== "loft" ? `<div class="seg" style="margin-top:14px"><button class="${Q.storeys === 1 ? "on" : ""}" onclick="Q.storeys=1;render()">Single storey</button><button class="${Q.storeys === 2 ? "on" : ""}" onclick="Q.storeys=2;render()">Two storey</button></div>` : ""}
        </div>` : ""}
      ${Q.step === 3 ? `
        <div class="h2">Finish level</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
          ${Object.entries(QFINISH).map(([k, f]) => `<button class="card pad" style="text-align:left;border:2px solid ${Q.finish === k ? "var(--orange)" : "var(--line)"};cursor:pointer;padding:12px 14px" onclick="Q.finish='${k}';render()">
            <div class="between"><b>${f.label}</b><span class="mut" style="font-size:12px">×${f.mult}</span></div>
            <div class="faint" style="font-size:12px">${f.desc}</div>
          </button>`).join("")}
        </div>
        <div class="h2" style="margin-top:16px">Add extras <span class="faint" style="font-weight:400;font-size:12px">— one tap, instant upsell</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
          ${QEXTRAS.map(([k, l, p]) => `<button class="row" style="border:1.5px solid ${Q.extras[k] ? "var(--orange)" : "var(--line)"};border-radius:10px;padding:9px 12px;background:${Q.extras[k] ? "#fff7ed" : "#fff"};cursor:pointer" onclick="Q.extras['${k}']=!Q.extras['${k}'];render()">
            <span class="grow" style="font-size:12.5px;font-weight:600;text-align:left">${l}</span><span class="mut" style="font-size:12px">+${gbp(p)}</span>
          </button>`).join("")}
        </div>` : ""}
      ${Q.step === 4 ? `
        <div class="h2">Where do we send the PDF quote?</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">
          <input id="q-name" placeholder="Full name" value="${esc(Q.name)}" style="border:1px solid var(--line);border-radius:10px;padding:10px 13px;outline:none">
          <input id="q-email" placeholder="Email" value="${esc(Q.email)}" style="border:1px solid var(--line);border-radius:10px;padding:10px 13px;outline:none">
          <input id="q-postcode" placeholder="Project postcode" value="${esc(Q.postcode)}" style="border:1px solid var(--line);border-radius:10px;padding:10px 13px;outline:none">
        </div>` : ""}
      <div class="between" style="margin-top:20px">
        ${Q.step > 1 ? `<button class="btn btn-ghost" onclick="Q.step--;render()">← Back</button>` : "<span></span>"}
        ${Q.step < 4 ? `<button class="btn btn-orange" onclick="Q.step++;render()">Continue →</button>` : `<button class="btn btn-orange" onclick="submitQuote()">${ic("send")} Get my PDF quote</button>`}
      </div>
    </div>
    <div>
      <div class="card pad" style="text-align:center">${qHouseSVG()}</div>
      <div class="card pad" style="margin-top:14px">
        <div class="between"><div class="h2">Live estimate</div><span class="pill pill-amber">±12%</span></div>
        <div class="big-metric" style="margin:8px 0">${gbp(e.low)} – ${gbp(e.high)}</div>
        <div class="snap-row"><span class="mut">Area</span><b>${e.area} m²</b></div>
        <div class="snap-row"><span class="mut">Build</span><b>${gbp(Math.round(e.base))}</b></div>
        <div class="snap-row"><span class="mut">Extras</span><b>${gbp(e.extras)}</b></div>
        <div class="foot-note">Indicative only — final quote after site survey. Leads land straight in the CRM.</div>
      </div>
    </div>
  </div>`;
}
async function submitQuote() {
  Q.name = ($("#q-name") || {}).value || ""; Q.email = ($("#q-email") || {}).value || ""; Q.postcode = ($("#q-postcode") || {}).value || "";
  if (!Q.name || !Q.email) { toast("Name and email needed for the PDF quote"); return; }
  const e = qEstimate();
  const extras = QEXTRAS.filter(([k]) => Q.extras[k]).map(([, l, p]) => `${l} (+£${p.toLocaleString()})`).join(", ") || "none";
  const notes = `Visual quote builder lead.\nContact: ${Q.name} · ${Q.email} · ${Q.postcode}\nProject: ${QTYPES[Q.type].label}, ${Q.width}m × ${Q.depth}m, ${Q.storeys} storey, ${QFINISH[Q.finish].label} finish\nExtras: ${extras}\nEstimate: £${e.low.toLocaleString()}–£${e.high.toLocaleString()} (±12%)\nSource: website quote builder`;
  toast("Saving lead to Google Tasks…");
  const r = await api("/api/task/create", { project: "enquiries", title: `Quote: ${QTYPES[Q.type].label} ${Q.width}×${Q.depth}m — ${Q.postcode} · ${gbp(e.low)}-${gbp(e.high)}`, notes });
  if (r.ok) { Q.done = true; render(); toast("Lead captured in Google Tasks ✓"); }
  else toast("Error: " + (r.error || "?").slice(0, 80));
}

/* ---------- reports ---------- */
function vReports() {
  const f = S.finance;
  const runs = (LG && LG.state && LG.state.runs) || [];
  if (!LG) loadLG().then(render);
  return `
  <div class="h1">Reports</div><div class="sub">The numbers that matter — cash, pipeline and lead flow.</div>
  <div class="dash-grid" style="grid-template-columns:1fr 1fr;margin-top:20px">
    <div class="card pad">
      <div class="h2">Cash received</div>
      <div class="big-metric" style="margin:8px 0">${gbp(f.cashReceivedQTD)}</div>
      ${bars(f.cashMonthly, "var(--blue)", { labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], hover: v => `£${v}k` })}
    </div>
    <div class="card pad">
      <div class="h2">Won vs target</div>
      <div class="big-metric" style="margin:8px 0">${gbp(f.avgProjectValue)} <span class="faint" style="font-size:13px;font-weight:500">avg project</span></div>
      ${dualBars(f.forecast)}
    </div>
  </div>
  <div class="card pad" style="margin-top:14px">
    <div class="between"><div class="h2">Lead Engine — scan history</div><a class="btn btn-ghost btn-sm" href="#/leadgen">Open Lead Engine →</a></div>
    <div style="margin-top:8px">
      ${runs.slice(-8).reverse().map(r => `<div class="snap-row"><span class="mut">${r.ts.slice(0, 16).replace("T", " ")} · ${r.sources}</span><span><b>${r.found}</b> found · <b>${r.new}</b> new · <b>${r.qualified}</b> qualified · <b>${r.pushed}</b> pushed${r.errors && r.errors.length ? ` · <span style="color:var(--amber)">${r.errors.length} errors</span>` : ""}</span></div>`).join("") || '<div class="empty">No scans yet</div>'}
    </div>
  </div>`;
}

/* ---------- router ---------- */
function render() {
  if (!S) return;
  sidebar();
  const h = location.hash || "#/";
  let html;
  if (h.startsWith("#/project/")) html = vProject(h.split("/")[2]);
  else if (h.startsWith("#/agent/")) html = vAgent(h.split("/")[2]);
  else if (h.startsWith("#/portal/")) html = vPortal(h.split("/")[2]);
  else if (h === "#/leadgen") { if (!LG) loadLG().then(render); html = vLeadGen(); }
  else if (h === "#/quote") html = vQuote();
  else if (h === "#/projects") html = vProjects();
  else if (h === "#/enquiries") html = vEnquiries();
  else if (h === "#/team") html = vTeam();
  else if (h === "#/reports") html = vReports();
  else if (h === "#/automations" || h === "#/settings") html = vAutomations();
  else html = vDashboard();
  $("#main").innerHTML = html;
  if (h === "#/agent/weekly-client-update") {
    api("/api/drafts").then(d => {
      const box = $("#draft-box");
      if (box && d.drafts && d.drafts.length) {
        box.innerHTML = `<div class="card pad" style="margin-top:16px"><div class="between"><div class="h2">Latest drafts</div><span class="pill pill-amber">Awaiting PM approval</span></div>
          ${d.drafts.slice(0, 3).map(x => `<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:650;font-size:13px">${esc(x.file)}</summary><pre style="white-space:pre-wrap;font-size:12px;color:var(--mut);margin-top:8px;font-family:inherit">${esc(x.content)}</pre></details>`).join("")}
          <div class="foot-note">Generated from Google Tasks · sending requires one-tap approval (gated).</div></div>`;
      }
    });
  }
}
/* routing + bootstrap moved to shell2.js */

setInterval(() => { if (!document.hidden) load(); }, 90000);