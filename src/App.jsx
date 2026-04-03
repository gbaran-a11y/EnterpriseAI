import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// ── Design System ──────────────────────────────────────────────
const C = {
  bg:   "#F8FAFC",
  s1:   "#FFFFFF",
  s2:   "#F1F5F9",
  s3:   "#E8F0F8",
  bd:   "#E2E8F0",
  bdS:  "#CBD5E1",
  cyan: "#009E8A",
  cDim: "#007A6E",
  or:   "#E85A00",
  gr:   "#0F9E62",
  re:   "#DC2626",
  go:   "#C97A00",
  pu:   "#6D28D9",
  pk:   "#BE185D",
  t1:   "#0F172A",
  t2:   "#475569",
  t3:   "#94A3B8",
};

const deptColors = [C.cyan,"#7C5CFC","#2563EB",C.or,"#DB2777",C.go];
const depts = ["Sales","Marketing","Finance","Tech Support","Pro Services","GTM"];

// ── Data ───────────────────────────────────────────────────────
const appRows = [
  { app:"Gemini App", active:1676, high:168,  med:1332, low:176,  pct:69.6 },
  { app:"Gmail",      active:826,  high:86,   med:246,  low:494,  pct:34.3 },
  { app:"Docs",       active:343,  high:33,   med:111,  low:199,  pct:14.2 },
  { app:"Slides",     active:330,  high:34,   med:102,  low:194,  pct:13.7 },
  { app:"Sheets",     active:236,  high:18,   med:54,   low:164,  pct:9.8  },
  { app:"Drive",      active:149,  high:0,    med:21,   low:128,  pct:6.2  },
  { app:"Vids",       active:10,   high:1,    med:2,    low:7,    pct:0.4  },
];
const tierData = [
  { name:"Power (20+ days)",     v:201,  c:C.pu },
  { name:"Regular (10-19 days)", v:612,  c:C.cyan },
  { name:"Occasional (1-9)",     v:1131, c:C.go },
  { name:"Never",                v:465,  c:C.t3 },
];
const stages = [
  { id:"triage",      label:"Triage",      days:2,  c:C.cyan, q:2, bot:false, desc:"IT review" },
  { id:"governance",  label:"Governance",  days:5,  c:C.pu,   q:4, bot:false, desc:"AI TAG review" },
  { id:"finance",     label:"Finance",     days:3,  c:C.go,   q:2, bot:false, desc:"Budget" },
  { id:"compliance",  label:"Compliance",  days:7,  c:C.or,   q:6, bot:true,  desc:"Data privacy" },
  { id:"legal",       label:"Legal",       days:5,  c:C.pk,   q:1, bot:false, desc:"Contract" },
  { id:"procurement", label:"Procurement", days:10, c:C.gr,   q:0, bot:false, desc:"Vendor + PO" },
];
const reqs = [
  { id:"RITM0027853", dept:"Human Resources",   desc:"AI Personality Assessment", stg:"compliance", pct:50, st:"in_progress" },
  { id:"RITM0027764", dept:"Digital Solutions",  desc:"Evaluate OpenAI",           stg:"compliance", pct:50, st:"in_progress" },
  { id:"RITM0027486", dept:"Digital Solutions",  desc:"Onboard New Model",         stg:"compliance", pct:50, st:"in_progress" },
  { id:"RITM0027482", dept:"SRE / DevOps",       desc:"SSO Integration",           stg:"legal",      pct:67, st:"in_progress" },
  { id:"RITM0027088", dept:"Design",             desc:"AI Design Tool",            stg:"governance", pct:17, st:"requested"   },
  { id:"RITM0027058", dept:"Product Operations", desc:"AI Design Tool Training",   stg:"governance", pct:17, st:"rejected"    },
  { id:"RITM0027047", dept:"Finance",            desc:"Gappify AI",                stg:"governance", pct:17, st:"no_longer"   },
  { id:"RITM0027032", dept:"Digital Solutions",  desc:"AI Review: Workflow",       stg:"compliance", pct:50, st:"in_progress" },
  { id:"RITM0027014", dept:"Engineering",        desc:"POC with Atlassian",        stg:"governance", pct:17, st:"requested"   },
  { id:"RITM0026982", dept:"Communications",     desc:"Review Workshop AI",        stg:"compliance", pct:33, st:"in_progress" },
];
const ws = [
  { lbl:"PIPELINE",              lc:C.cyan, phases:[
    ["GitHub repo + SKILL.md standard","Build → Test → Prod path defined","CI/CD scaffolding deployed"],
    ["First 4 agents in production","Agent inventory populated","Kill switches tested"],
    ["12+ agents across all 6 depts","Layer 3 Bedrock plan finalized","Year 2 pipeline scoped"],
  ]},
  { lbl:"GOVERNANCE",            lc:C.gr,   phases:[
    ["Class 1-4 + PII guardrails","Security & Legal sign-off criteria","Shadow AI amnesty opens"],
    ["SIEM integration Class 3+","Shadow AI amnesty closed","ServiceNow under 10 days"],
    ["Full 90-day agent audit","Compliance evidence package","Client AI readiness assessed"],
  ]},
  { lbl:"OBSERVABILITY",         lc:C.go,   phases:[
    ["Monitoring architecture scoped","Cost tracking designed","Drift detection spec"],
    ["Monitoring + cost tracking live","Drift detection active","CEO dashboard v1"],
    ["ROI report: cost vs value","Full program health view","Layer 3 observability"],
  ]},
  { lbl:"ENTERPRISE\nENABLEMENT",lc:C.or,   phases:[
    ["Claude live — all 6 business units","Coworker power users live","AI onboarding mandatory"],
    ["Dept AI champions active","Top 2 use cases per dept","Skills library populated"],
    ["AI Enablement Mgr in seat","All 6 depts with agents","Year 2 roadmap to board"],
  ]},
];
const roadPhases = [
  { lbl:"Build Foundation",  c:C.cyan },
  { lbl:"Ship First Agents", c:C.or   },
  { lbl:"Measure & Scale",   c:C.pu   },
];
const stMap = {
  in_progress:{ c:C.cyan, lbl:"In Progress" },
  requested:  { c:C.go,   lbl:"Requested"   },
  rejected:   { c:C.re,   lbl:"Rejected"    },
  no_longer:  { c:C.t3,   lbl:"No Longer"   },
};

// ── Use Case Data ──────────────────────────────────────────────
const deptPlaybook = [
  {
    name:"Sales",         color:C.cyan,     layer:"Layer 1 + 2", tool:"Claude + Coworker",
    agent:"RFP & Proposal Agent",
    desc:"Drafts proposals from approved content library. Pulls CRM data, formats per template, routes for approval automatically.",
    cases:["50% faster proposal cycle — same headcount, 3× volume capacity","Competitive intel summaries generated before every call","Prospect research auto-generated per account at scale"],
    proves:"Revenue impact is measurable from Week 1.",
  },
  {
    name:"Marketing",     color:C.pu,       layer:"Layer 1 + 2", tool:"Claude + Coworker",
    agent:"Content & Campaign Agent",
    desc:"Generates campaign briefs, copy variants, and performance narratives from brand guidelines and analytics data.",
    cases:["Campaign content produced in hours — not days","Market research synthesized into actionable briefs","Performance reports auto-narrated from GA and HubSpot data"],
    proves:"Content velocity is the easiest adoption metric to demonstrate.",
  },
  {
    name:"Finance",       color:"#2563EB",  layer:"Layer 1",     tool:"Claude",
    agent:"Financial Narrative Agent",
    desc:"Produces management commentary, variance analysis, and CFO-ready reports from spreadsheet and ERP inputs.",
    cases:["Monthly reports drafted in hours not weeks","Budget variance explained with CFO-ready commentary","Vendor contracts reviewed for key terms and risks at scale"],
    proves:"Low-risk, high-credibility CFO proof point.",
  },
  {
    name:"Tech Support",  color:C.or,       layer:"Layer 1 + 2", tool:"Claude + Coworker",
    agent:"Ticket Triage & Response Agent",
    desc:"Classifies, prioritizes, and drafts first responses. Auto-generates KB articles from every resolved ticket.",
    cases:["20%+ reduction in average handle time — measurable Week 1","Knowledge base grows automatically from every resolution","L2/L3 escalation briefings auto-generated — zero context loss"],
    proves:"Most trackable ROI in the business.",
  },
  {
    name:"Pro Services",  color:C.pk,       layer:"Layer 1 + 2", tool:"Claude + Coworker",
    agent:"Engagement Delivery Agent",
    desc:"Drafts assessment reports, client communications, and SOWs from engagement notes and approved templates.",
    cases:["30%+ reduction in deliverable cycle time per engagement","Engagement managers handle 30% more clients — same headcount","Client comms always on time, always on brand"],
    proves:"Billable utilization improves — directly tied to revenue.",
  },
  {
    name:"GTM / Strategy",color:C.go,       layer:"Layer 1",     tool:"Claude",
    agent:"GTM & Exec Briefing Agent",
    desc:"Assembles GTM plans, board updates, and pipeline reviews from CRM data and strategy inputs.",
    cases:["Board and exec decks drafted 60% faster","Pipeline reviews and forecast commentary auto-generated from CRM","GTM playbooks assembled from ICP definitions and market signals"],
    proves:"CEO-visible output from day one — builds executive confidence fast.",
  },
];

const pipelineUCs = [
  { name:"RFP & Proposal Agent",          dept:"Sales",          status:"in_build",  priority:"High",   layer:"Layer 2" },
  { name:"Ticket Triage & Response",       dept:"Tech Support",   status:"in_build",  priority:"High",   layer:"Layer 2" },
  { name:"Financial Narrative Agent",      dept:"Finance",        status:"in_build",  priority:"High",   layer:"Layer 1" },
  { name:"Engagement Delivery Agent",      dept:"Pro Services",   status:"in_build",  priority:"High",   layer:"Layer 2" },
  { name:"Content & Campaign Agent",       dept:"Marketing",      status:"in_review", priority:"High",   layer:"Layer 2" },
  { name:"GTM & Exec Briefing Agent",      dept:"GTM / Strategy", status:"in_review", priority:"Medium", layer:"Layer 1" },
  { name:"Competitive Intel Summaries",    dept:"Sales",          status:"in_review", priority:"Medium", layer:"Layer 2" },
  { name:"Compliance Gap Analysis",        dept:"Pro Services",   status:"in_review", priority:"High",   layer:"Layer 2" },
  { name:"Knowledge Base Auto-Builder",    dept:"Tech Support",   status:"in_review", priority:"Medium", layer:"Layer 2" },
  { name:"Budget Variance Narrator",       dept:"Finance",        status:"in_review", priority:"Medium", layer:"Layer 1" },
  { name:"Prospect Research Agent",        dept:"Sales",          status:"submitted", priority:"Medium", layer:"Layer 2" },
  { name:"Campaign Performance Narrator",  dept:"Marketing",      status:"submitted", priority:"Medium", layer:"Layer 1" },
  { name:"SOW Generator",                  dept:"Pro Services",   status:"submitted", priority:"Low",    layer:"Layer 2" },
  { name:"Forecast Narration Agent",       dept:"GTM / Strategy", status:"submitted", priority:"Medium", layer:"Layer 1" },
  { name:"Escalation Briefing Agent",      dept:"Tech Support",   status:"submitted", priority:"Low",    layer:"Layer 2" },
  { name:"Vendor Contract Reviewer",       dept:"Finance",        status:"submitted", priority:"Low",    layer:"Layer 1" },
  { name:"Onboarding Content Generator",   dept:"Marketing",      status:"submitted", priority:"Low",    layer:"Layer 1" },
];

// ── Global Styles & Fonts ──────────────────────────────────────
function GlobalStyles() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Syne:wght@500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #F8FAFC; color: #0F172A; }
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: #F1F5F9; }
      ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }
      ::-webkit-scrollbar-thumb:hover { background: #94A3B8; }
      @keyframes fadeUp {
        from { opacity:0; transform:translateY(12px); }
        to   { opacity:1; transform:translateY(0);    }
      }
      @keyframes pulseRing {
        0%   { box-shadow: 0 0 0 0 rgba(255,102,51,.5); }
        70%  { box-shadow: 0 0 0 14px rgba(255,102,51,0); }
        100% { box-shadow: 0 0 0 0 rgba(255,102,51,0); }
      }
      @keyframes shimmer {
        0%   { background-position: -400px 0; }
        100% { background-position: 400px 0; }
      }
      .fade-up { animation: fadeUp .35s cubic-bezier(.16,1,.3,1) both; }
      .pulse   { animation: pulseRing 2.2s ease-out infinite; }
      .tab-btn { transition: all .2s; }
      .tab-btn:hover { background: rgba(0,158,138,.08) !important; color: #007A6E !important; }
      .card-hover { transition: transform .2s, box-shadow .2s; }
      .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,.10) !important; }
      .row-hover:hover { background: rgba(0,158,138,.04) !important; }
      .platform-card { transition: all .2s; }
      .platform-card:hover { transform: translateY(-3px); border-color: rgba(0,158,138,.4) !important; }
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
}

// ── Shared Components ──────────────────────────────────────────
const serif = "'DM Serif Display', Georgia, serif";
const mono  = "'DM Mono', 'Courier New', monospace";
const sans  = "'Syne', system-ui, sans-serif";

function Card({ children, style={}, accent, className="" }) {
  return (
    <div className={className} style={{
      background: C.s1,
      border: `1px solid ${C.bd}`,
      borderRadius: 18,
      padding: 28,
      ...(accent ? { borderTop: `3px solid ${accent}` } : {}),
      ...style,
    }}>
      {children}
    </div>
  );
}

function Label({ children, color=C.t3 }) {
  return (
    <div style={{ fontFamily:mono, fontSize:11, letterSpacing:"2px", textTransform:"uppercase", color, marginBottom:10 }}>
      {children}
    </div>
  );
}

function Tag({ children, color }) {
  return (
    <span style={{
      background: `${color}18`, color,
      border: `1px solid ${color}35`,
      borderRadius: 6, padding:"3px 10px",
      fontFamily:mono, fontSize:11, letterSpacing:".5px",
      whiteSpace:"nowrap",
    }}>
      {children}
    </span>
  );
}

function BigKpi({ label, value, sub, color=C.cyan, style={} }) {
  return (
    <div style={{
      background: C.s1,
      border: `1px solid ${C.bd}`,
      borderTop: `4px solid ${color}`,
      borderRadius: 18,
      padding: "28px 24px",
      flex:1, minWidth:130,
      ...style,
    }}>
      <div style={{ fontFamily:mono, fontSize:11, letterSpacing:"2px", color:C.t3, marginBottom:10 }}>{label}</div>
      <div style={{ fontFamily:mono, fontSize:44, fontWeight:500, color, lineHeight:1, marginBottom:8 }}>{value}</div>
      {sub && <div style={{ fontFamily:sans, fontSize:14, color:C.t2 }}>{sub}</div>}
    </div>
  );
}

function Alert({ type="error", title, body }) {
  const cfg = {
    error:   { c:C.re, bg:"rgba(242,54,69,.08)",  bd:"rgba(242,54,69,.25)",  lbl:"ACTION NEEDED" },
    warning: { c:C.go, bg:"rgba(247,166,0,.08)",  bd:"rgba(247,166,0,.25)",  lbl:"OPPORTUNITY"   },
    info:    { c:C.cyan,bg:"rgba(0,212,184,.08)", bd:"rgba(0,212,184,.25)", lbl:"NOTE"          },
  };
  const { c,bg,bd,lbl } = cfg[type];
  return (
    <div style={{ background:bg, border:`1px solid ${bd}`, borderRadius:14, padding:"18px 20px" }}>
      <div style={{ fontFamily:mono, fontSize:10, letterSpacing:"2px", color:c, marginBottom:6 }}>{lbl}</div>
      <div style={{ fontFamily:sans, fontSize:16, fontWeight:600, color:C.t1, marginBottom:6 }}>{title}</div>
      <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6 }}>{body}</div>
    </div>
  );
}

// ── Tab: Situation ─────────────────────────────────────────────
function Situation() {
  const working = [
    { t:"Tools Purchased & Piloted",  b:"Claude and Coworker validated. Layer 1 live across all business units." },
    { t:"AI Factory Active",           b:"60+ use cases collected. AI TAG and ServiceNow intake governing biweekly." },
    { t:"Architecture Defined",        b:"Three-layer model clear. Layer 3 AWS Bedrock scoped. R&D AI leader in place." },
    { t:"Governance Foundation",       b:"Agent classification, SKILL.md standard, and intake process all live." },
  ];
  const opps = [
    { t:"Build the Deployment Pipeline", b:"Define Build → Test → Production path and CI/CD scaffolding so agents stop living on laptops." },
    { t:"Instrument Observability",       b:"Cost tracking per team, drift detection, and monitoring required before any agent ships." },
    { t:"Formalize Governance Framework", b:"PII guardrails and audit logs needed to unlock Security and Legal sign-off." },
    { t:"Sequence the 60+ Use Cases",     b:"AI Factory has the ideas. Agree which agents ship first and in what order." },
  ];
  return (
    <div className="fade-up">
      {/* Status strip */}
      <div style={{ display:"flex", gap:12, marginBottom:40, flexWrap:"wrap" }}>
        {[
          { v:"6",   l:"Tools Deployed",        c:C.cyan },
          { v:"60+", l:"Use Cases in Pipeline",  c:C.go   },
          { v:"0",   l:"Agents in Production",   c:C.re   },
          { v:"81%", l:"Gemini Adoption Rate",   c:C.pu   },
        ].map((s,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, background:C.s1, border:`1px solid ${C.bd}`, borderRadius:12, padding:"12px 20px" }}>
            <span style={{ fontFamily:mono, fontSize:22, fontWeight:500, color:s.c }}>{s.v}</span>
            <span style={{ fontFamily:sans, fontSize:14, color:C.t2 }}>{s.l}</span>
          </div>
        ))}
      </div>

      {/* Headline */}
      <h1 style={{ fontFamily:serif, fontSize:42, fontWeight:400, color:C.t1, lineHeight:1.15, marginBottom:12 }}>
        Active prototypes.<br/>
        <em style={{ color:C.cyan }}>No path to production.</em>
      </h1>
      <p style={{ fontFamily:sans, fontSize:17, color:C.t2, marginBottom:40, maxWidth:640 }}>
        We have the tools, the use cases, and the talent. What we need is the infrastructure to ship.
      </p>

      {/* Two columns */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <div style={{ width:4, height:22, background:C.gr, borderRadius:2 }}/>
            <span style={{ fontFamily:mono, fontSize:12, letterSpacing:"2px", color:C.gr }}>WHAT IS WORKING</span>
          </div>
          {working.map((x,i)=>(
            <div key={i} className="card-hover" style={{ background:C.s1, border:`1px solid ${C.bd}`, borderLeft:`4px solid ${C.gr}`, borderRadius:14, padding:"18px 20px", marginBottom:12, boxShadow:"0 1px 4px rgba(0,0,0,.05)" }}>
              <div style={{ fontFamily:sans, fontWeight:700, fontSize:16, color:C.t1, marginBottom:6, wordBreak:"break-word" }}>{x.t}</div>
              <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6, wordBreak:"break-word" }}>{x.b}</div>
            </div>
          ))}
        </div>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <div style={{ width:4, height:22, background:C.cyan, borderRadius:2 }}/>
            <span style={{ fontFamily:mono, fontSize:12, letterSpacing:"2px", color:C.cyan }}>NEXT STEPS & OPPORTUNITIES</span>
          </div>
          {opps.map((x,i)=>(
            <div key={i} className="card-hover" style={{ background:C.s1, border:`1px solid ${C.bd}`, borderLeft:`4px solid ${C.cyan}`, borderRadius:14, padding:"18px 20px", marginBottom:12, boxShadow:"0 1px 4px rgba(0,0,0,.05)" }}>
              <div style={{ fontFamily:sans, fontWeight:700, fontSize:16, color:C.t1, marginBottom:6, wordBreak:"break-word" }}>{x.t}</div>
              <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6, wordBreak:"break-word" }}>{x.b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Tab: Roadmap ───────────────────────────────────────────────
function Roadmap() {
  return (
    <div className="fade-up">
      <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:8 }}>
        Four Pillars. Zero Agents Stuck on Laptops.
      </h2>
      <p style={{ fontFamily:sans, fontSize:16, color:C.t2, marginBottom:32 }}>
        Work streams organized by phase — from foundation through scaled delivery.
      </p>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", minWidth:700 }}>
          <thead>
            <tr>
              <th style={{ width:156, background:C.s2, padding:"14px 18px", textAlign:"left", border:`1px solid ${C.bd}`, borderRadius:"14px 0 0 0" }} />
              {roadPhases.map((p,i) => (
                <th key={i} style={{ background:p.c, padding:"14px 20px", textAlign:"left", border:`1px solid ${C.bd}`, ...(i===roadPhases.length-1?{borderRadius:"0 14px 0 0"}:{}) }}>
                  <span style={{ fontFamily:serif, fontSize:15, color:"#fff", fontWeight:700, whiteSpace:"nowrap" }}>{p.lbl}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ws.map((lane,li) => (
              <tr key={li}>
                <td style={{ background:C.s2, border:`1px solid ${C.bd}`, padding:"18px 16px", verticalAlign:"middle", ...(li===ws.length-1?{borderRadius:"0 0 0 14px"}:{}) }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:3, height:46, background:lane.lc, borderRadius:2, flexShrink:0 }}/>
                    <span style={{ fontFamily:mono, fontSize:10, fontWeight:500, color:lane.lc, letterSpacing:"1.5px", whiteSpace:"pre-line", lineHeight:1.5 }}>{lane.lbl}</span>
                  </div>
                </td>
                {lane.phases.map((items,pi) => (
                  <td key={pi} style={{ background:`${roadPhases[pi].c}0C`, border:`1px solid ${C.bd}`, padding:"16px 18px", verticalAlign:"top", ...(li===ws.length-1&&pi===roadPhases.length-1?{borderRadius:"0 0 14px 0"}:{}) }}>
                    {items.map((item,ii) => (
                      <div key={ii} style={{ display:"flex", gap:10, marginBottom:10, alignItems:"flex-start" }}>
                        <div style={{ width:6, height:6, borderRadius:"50%", background:roadPhases[pi].c, marginTop:6, flexShrink:0 }}/>
                        <span style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5, wordBreak:"break-word" }}>{item}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Tab: Adoption ──────────────────────────────────────────────
function Adoption() {
  const barData = appRows.map(r => ({ name:r.app.replace(" App",""), users:r.active }));
  return (
    <div className="fade-up">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:32, flexWrap:"wrap", gap:16 }}>
        <div>
          <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:6 }}>Enterprise AI Tool Adoption</h2>
          <p style={{ fontFamily:sans, fontSize:15, color:C.t2 }}>28-day rolling window · Google Gemini · March 11, 2026</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {["Google Gemini","Zoom AI Companion"].map((t,i)=>(
            <button key={t} style={{ padding:"10px 20px", borderRadius:10, border:i===0?`1px solid ${C.cyan}`:`1px solid ${C.bd}`, background:i===0?`${C.cyan}18`:"transparent", color:i===0?C.cyan:C.t2, fontFamily:sans, fontSize:14, fontWeight:i===0?600:400, cursor:"pointer" }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:28 }}>
        <Alert type="error"   title="465 users (19%) have never used Gemini" body="Wasted licenses. Target with department quick-start guides. 90-day goal: 90% adoption." />
        <Alert type="warning" title="6 users hitting daily limits"           body="May need upgraded licensing. Strong Coworker Power User candidates. Monitor 201 power users." />
      </div>

      {/* KPIs */}
      <div style={{ display:"flex", gap:14, marginBottom:28, flexWrap:"wrap" }}>
        <BigKpi lbl="TOTAL PROVISIONED"     value="2,409" sub="licensed users"          color={C.t3}  />
        <BigKpi lbl="ACTIVE USERS"          value="1,944" sub="81% adoption rate"        color={C.cyan}/>
        <BigKpi lbl="POWER USERS 20+ DAYS"  value="201"   sub="8.3% of total"            color={C.pu}  />
        <BigKpi lbl="MULTI-APP USERS"       value="435"   sub="3+ Workspace apps"        color={C.go}  />
        <BigKpi lbl="AVG ACTIVE DAYS"       value="9"     sub="per user / 28-day window" color={C.or}  />
        <BigKpi lbl="HIT DAILY LIMIT"       value="6"     sub="may need higher tier"     color={C.re}  />
      </div>

      {/* Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <Label>USAGE BY WORKSPACE APP</Label>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} layout="vertical" margin={{ left:0, right:24, top:4, bottom:4 }}>
              <XAxis type="number" tick={{ fill:C.t3, fontSize:13, fontFamily:mono }} axisLine={false} tickLine={false}/>
              <YAxis type="category" dataKey="name" tick={{ fill:C.t2, fontSize:14, fontFamily:sans }} width={80} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{ background:C.s2, border:`1px solid ${C.bd}`, color:C.t1, fontSize:14, borderRadius:10, fontFamily:sans }} formatter={v=>[v.toLocaleString()+" users"]}/>
              <Bar dataKey="users" fill={C.cyan} radius={[0,6,6,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <Label>ENGAGEMENT TIERS</Label>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={tierData} cx="50%" cy="50%" innerRadius={52} outerRadius={85} dataKey="v" paddingAngle={3}>
                {tierData.map((e,i)=><Cell key={i} fill={e.c}/>)}
              </Pie>
              <Tooltip contentStyle={{ background:C.s2, border:`1px solid ${C.bd}`, color:C.t1, fontSize:13, borderRadius:10, fontFamily:sans }} formatter={(v,n)=>[v.toLocaleString()+" users",n]}/>
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:8 }}>
            {tierData.map((t,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10, fontFamily:sans, fontSize:14 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:t.c, flexShrink:0 }}/>
                <span style={{ flex:1, color:C.t2 }}>{t.name}</span>
                <span style={{ color:C.t1, fontFamily:mono, fontWeight:500 }}>{t.v.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <Label>APP ADOPTION DETAIL</Label>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ borderBottom:`1px solid ${C.bd}` }}>
              {["Application","Active","High","Medium","Low","Adoption %"].map(h=>(
                <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontFamily:mono, fontSize:11, letterSpacing:"1.5px", color:C.t3, fontWeight:400 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {appRows.map((r,i)=>(
              <tr key={i} className="row-hover" style={{ borderBottom:`1px solid ${C.bd}` }}>
                <td style={{ padding:"14px 12px", fontFamily:sans, fontSize:15, color:C.t1, fontWeight:i===0?700:400 }}>{r.app}</td>
                <td style={{ padding:"14px 12px", fontFamily:mono, fontSize:15, color:C.t1 }}>{r.active.toLocaleString()}</td>
                <td style={{ padding:"14px 12px" }}><span style={{ background:`${C.cyan}18`, color:C.cyan, borderRadius:6, padding:"3px 10px", fontFamily:mono, fontSize:13 }}>{r.high}</span></td>
                <td style={{ padding:"14px 12px" }}><span style={{ background:"rgba(37,99,235,.12)", color:"#1D4ED8", borderRadius:6, padding:"3px 10px", fontFamily:mono, fontSize:13 }}>{r.med}</span></td>
                <td style={{ padding:"14px 12px" }}><span style={{ background:`${C.go}18`, color:C.go, borderRadius:6, padding:"3px 10px", fontFamily:mono, fontSize:13 }}>{r.low}</span></td>
                <td style={{ padding:"14px 12px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:72, height:6, background:C.s3, borderRadius:3 }}>
                      <div style={{ height:"100%", background:C.cyan, borderRadius:3, width:`${r.pct}%` }}/>
                    </div>
                    <span style={{ fontFamily:mono, fontSize:14, color:C.t1, minWidth:42 }}>{r.pct}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ── Tab: Intake ────────────────────────────────────────────────
function Intake() {
  const [hov, setHov] = useState(null);
  const total = stages.reduce((s,x)=>s+x.days,0);
  return (
    <div className="fade-up">
      {/* Hero */}
      <div style={{ display:"flex", alignItems:"flex-end", gap:28, marginBottom:48, flexWrap:"wrap" }}>
        <div>
          <div style={{ fontFamily:mono, fontSize:100, fontWeight:500, color:C.re, lineHeight:1 }}>{total}</div>
          <div style={{ fontFamily:sans, fontSize:18, color:C.t2, marginTop:4 }}>average business days · request to approval</div>
        </div>
        <div style={{ padding:"20px 28px", background:C.s1, border:`1px solid ${C.bd}`, borderRadius:16, marginBottom:4 }}>
          <div style={{ fontFamily:mono, fontSize:40, fontWeight:500, color:C.go, lineHeight:1 }}>{Math.round(total/5)}</div>
          <div style={{ fontFamily:sans, fontSize:14, color:C.t2, marginTop:4 }}>weeks end-to-end</div>
        </div>
        <div style={{ flex:1, minWidth:260, padding:"18px 22px", background:"rgba(242,54,69,.07)", border:"1px solid rgba(242,54,69,.3)", borderRadius:14 }}>
          <div style={{ fontFamily:sans, fontWeight:700, fontSize:16, color:C.t1, marginBottom:6 }}>Why Shadow AI happens</div>
          <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6 }}>Every week of delay creates pressure to bypass the process. The current bottleneck is <strong style={{ color:C.or }}>Compliance</strong> — 6 of 10 active requests are stalled there.</div>
        </div>
      </div>

      {/* Pipeline */}
      <Card style={{ marginBottom:24, padding:"28px 24px" }}>
        <Label>PROCESS PIPELINE — ESTIMATED TIME PER STAGE</Label>
        <div style={{ overflowX:"auto" }}>
          <div style={{ display:"flex", minWidth:640, position:"relative", paddingTop:8 }}>
            {/* connector */}
            <div style={{ position:"absolute", top:44, left:"calc(8.33%)", right:"calc(8.33%)", height:2, background:`linear-gradient(90deg, ${C.cDim}, ${C.bd})`, zIndex:0 }}/>
            {stages.map((st,i)=>(
              <div key={st.id} style={{ flex:1, textAlign:"center", padding:"0 6px", position:"relative", zIndex:1 }}
                onMouseEnter={()=>setHov(st.id)} onMouseLeave={()=>setHov(null)}>
                {/* Time above */}
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontFamily:mono, fontSize:32, fontWeight:500, color:st.c, lineHeight:1 }}>{st.days}</div>
                  <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"1px", marginTop:2 }}>DAYS</div>
                </div>
                {/* Circle */}
                <div className={st.bot?"pulse":""} style={{
                  width:60, height:60, borderRadius:"50%",
                  background: hov===st.id ? st.c : C.s2,
                  border:`2px solid ${st.c}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  margin:"0 auto", cursor:"pointer", transition:"all .2s",
                  position:"relative",
                }}>
                  {st.bot && <div style={{ position:"absolute", top:-5, right:-5, width:17, height:17, borderRadius:"50%", background:C.re, border:`2px solid ${C.bg}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ fontSize:9, color:"#fff", fontWeight:700 }}>!</span>
                  </div>}
                  <span style={{ fontFamily:mono, fontSize:16, fontWeight:500, color:hov===st.id?C.bg:st.c }}>{i+1}</span>
                </div>
                {/* Queue */}
                <div style={{ marginTop:10, height:22 }}>
                  {st.q>0 && <span style={{ background:st.c, color:C.bg, borderRadius:20, padding:"3px 10px", fontFamily:mono, fontSize:10, fontWeight:700 }}>{st.q} queued</span>}
                </div>
                <div style={{ fontFamily:sans, fontSize:13, fontWeight:600, color:C.t1, marginTop:6 }}>{st.label}</div>
                <div style={{ fontFamily:sans, fontSize:12, color:C.t3, marginTop:3 }}>{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Distribution bar */}
        <div style={{ marginTop:28 }}>
          <Label>TIME DISTRIBUTION</Label>
          <div style={{ display:"flex", height:32, borderRadius:10, overflow:"hidden", gap:2 }}>
            {stages.map(st=>(
              <div key={st.id} style={{ flex:st.days, background:st.c, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", cursor:"default" }} title={`${st.label}: ${st.days}d`}>
                <span style={{ fontFamily:mono, fontSize:12, fontWeight:500, color:C.bg }}>{st.days}d</span>
                {st.bot && <div style={{ position:"absolute", inset:0, border:`2px solid ${C.re}`, pointerEvents:"none" }}/>}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:16, marginTop:10, flexWrap:"wrap" }}>
            {stages.map(st=>(
              <div key={st.id} style={{ display:"flex", alignItems:"center", gap:6, fontFamily:sans, fontSize:13, color:C.t2 }}>
                <div style={{ width:10, height:10, borderRadius:3, background:st.c }}/>
                {st.label} {st.bot && <span style={{ color:C.re, fontSize:11 }}>⚠ bottleneck</span>}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Queue table */}
      <Card>
        <Label>CURRENT REQUESTS — PROJECT INITIATION QUEUE</Label>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", minWidth:580 }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${C.bd}` }}>
                {["Request #","Department","Description","Stage","Progress","Status"].map(h=>(
                  <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontFamily:mono, fontSize:11, letterSpacing:"1.5px", color:C.t3, fontWeight:400, whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reqs.map((r,i)=>{
                const stg=stages.find(s=>s.id===r.stg);
                const sta=stMap[r.st];
                return (
                  <tr key={i} className="row-hover" style={{ borderBottom:`1px solid ${C.bd}` }}>
                    <td style={{ padding:"14px 12px" }}><span style={{ fontFamily:mono, fontSize:13, color:C.cyan }}>{r.id}</span></td>
                    <td style={{ padding:"14px 12px", fontFamily:sans, fontSize:14, color:C.t1 }}>{r.dept}</td>
                    <td style={{ padding:"14px 12px", fontFamily:sans, fontSize:14, color:C.t2, wordBreak:"break-word", minWidth:120 }}>{r.desc}</td>
                    <td style={{ padding:"14px 12px" }}>{stg&&<Tag color={stg.c}>{stg.label}</Tag>}</td>
                    <td style={{ padding:"14px 12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ width:64, height:6, background:C.s3, borderRadius:3 }}>
                          <div style={{ height:"100%", background:r.st==="rejected"?C.re:C.cyan, borderRadius:3, width:`${r.pct}%` }}/>
                        </div>
                        <span style={{ fontFamily:mono, fontSize:13, color:C.t2 }}>{r.pct}%</span>
                      </div>
                    </td>
                    <td style={{ padding:"14px 12px" }}>{sta&&<Tag color={sta.c}>{sta.lbl}</Tag>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── Tab: AI Lab & Skills ───────────────────────────────────────
function Lab() {
  const [view, setView] = useState("platforms");
  const platforms = [
    {
      name:"GitHub", icon:"🐙", color:C.cyan, tag:"PRIMARY — SINGLE SOURCE OF TRUTH",
      role:"All code-based AI assets live here. Agents, prompts, skills, MCP tools, templates. Already your governed deployment layer — extend it, don't duplicate it.",
      owns:["Class 1–4 agents with SKILL.md required","Prompt library — versioned markdown files","Coworker skill templates","MCP connector configs","Agent scaffold templates + SKILL.md","CI/CD — nothing ships without a PR review"],
      avoid:"Don't put human-readable docs here. That's Confluence's job. GitHub is code and configs.",
    },
    {
      name:"Confluence", icon:"📚", color:C.pu, tag:"DOCUMENTATION & DISCOVERABILITY",
      role:"Everything that needs to be found by a non-developer. Use case library, how-to guides, approved prompt patterns, onboarding paths by role.",
      owns:["AI program home + use case catalog","Approved prompt library — searchable by dept","Department playbooks per role","How-to guides: Coworker, Claude, Gemini","Onboarding paths: dev / power user / general"],
      avoid:"Don't version-control assets in Confluence. It's a reader, not a registry. Always source from GitHub.",
    },
    {
      name:"Docker", icon:"🐳", color:C.go, tag:"RUNTIME — ELIMINATE LAPTOP DEPLOYMENTS",
      role:"Standardized containers for every agent class. If it runs in Docker locally, it runs identically in test and production. Your internal registry is the governance gate.",
      owns:["Base agent container images per class","Dev / test / prod environment parity","Internal registry — only approved images ship","Isolated sandbox for experimentation","Layer 2 + 3 agent runtime packaging"],
      avoid:"Don't skip containerization for 'quick' agents. One uncontainerized agent in prod becomes the new standard.",
    },
    {
      name:"Google Drive", icon:"📁", color:C.or, tag:"BUSINESS USER SKILLS LIBRARY",
      role:"Approved Coworker skills published per department. Business users access here. AI TAG reviews before publishing. Not for code — for skills and templates anyone can pick up.",
      owns:["Approved Coworker skills by department","Skill staging area — pending review queue","Retired skills archive","Prompt templates for general users"],
      avoid:"Don't let this become ungoverned. Every file here needs a closed ServiceNow ticket.",
    },
  ];
  const lifecycle = [
    { n:"1", lbl:"Experiment",  where:"GitHub /sandbox + Docker dev",      c:C.t3,   desc:"Build freely. Nothing here deploys." },
    { n:"2", lbl:"Submit",      where:"ServiceNow intake",                  c:C.cyan, desc:"Classifies asset, assigns review." },
    { n:"3", lbl:"Review",      where:"AI TAG — GitHub PR + SKILL.md",     c:C.pu,   desc:"Security, compliance, data." },
    { n:"4", lbl:"Approve",     where:"Merge to /agents or /skills",       c:C.go,   desc:"Tagged with owner + expiry date." },
    { n:"5", lbl:"Publish",     where:"Docker registry + Confluence + Drive",c:C.or,  desc:"Deployed. Docs auto-linked." },
    { n:"6", lbl:"Monitor",     where:"SIEM + quarterly TAG audit",        c:C.re,   desc:"Kill switch tested. Owner alerted." },
  ];
  const repoLines = [
    { p:"ai-lab/",                      t:"repo", c:C.cyan, d:"Main AI assets repository" },
    { p:"  /prompts/",                  t:"dir",  c:C.cyan, d:"Versioned approved prompt library" },
    { p:"  /agents/",                   t:"dir",  c:C.cyan, d:"Class 1-4 agents — SKILL.md required" },
    { p:"    /class-1-assistive/",      t:"sub",  c:C.gr,   d:"" },
    { p:"    /class-2-transactional/",  t:"sub",  c:C.go,   d:"" },
    { p:"    /class-3-integrated/",     t:"sub",  c:C.or,   d:"" },
    { p:"    /class-4-autonomous/",     t:"sub",  c:C.re,   d:"" },
    { p:"  /skills/",                   t:"dir",  c:C.cyan, d:"Coworker skill templates" },
    { p:"  /tools/",                    t:"dir",  c:C.cyan, d:"MCP connectors and integrations" },
    { p:"  /sandbox/",                  t:"dir",  c:C.t3,   d:"WIP — never deploys to production" },
    { p:"  /templates/",                t:"dir",  c:C.pu,   d:"SKILL.md, agent scaffold, deploy guide" },
    { p:"  /.github/workflows/",        t:"dir",  c:C.go,   d:"CI/CD gates — SKILL.md check, security scan" },
    { p:"ai-prompts/",                  t:"repo", c:C.pu,   d:"Public prompt library — embedded in Confluence" },
    { p:"ai-mcp-tools/",                t:"repo", c:C.or,   d:"MCP connectors — Salesforce, ServiceNow, GW" },
  ];
  return (
    <div className="fade-up">
      <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:8 }}>AI Lab & Skills Repository</h2>
      <p style={{ fontFamily:sans, fontSize:16, color:C.t2, marginBottom:28, maxWidth:680 }}>
        You don't need a new tool. GitHub + Confluence + Docker + Google Drive covers every layer. Here's how to structure them so nothing is duplicated and governance is automatic.
      </p>
      <div style={{ display:"flex", gap:8, marginBottom:28 }}>
        {[["platforms","Platform Roles"],["structure","Repo Structure"],["lifecycle","Asset Lifecycle"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setView(id)} style={{ padding:"10px 20px", borderRadius:10, border:`1px solid ${view===id?C.cyan:C.bd}`, background:view===id?`${C.cyan}14`:"transparent", color:view===id?C.cyan:C.t2, fontFamily:sans, fontSize:14, fontWeight:view===id?600:400, cursor:"pointer", transition:"all .2s" }}>
            {lbl}
          </button>
        ))}
      </div>
      {view==="platforms" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
          {platforms.map((p,i)=>(
            <div key={i} className="platform-card card-hover" style={{ background:C.s1, border:`1px solid ${C.bd}`, borderTop:`4px solid ${p.color}`, borderRadius:18, padding:28 }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:14, marginBottom:14 }}>
                <span style={{ fontSize:28 }}>{p.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:serif, fontSize:20, color:C.t1, marginBottom:4 }}>{p.name}</div>
                  <Tag color={p.color}>{p.tag}</Tag>
                </div>
              </div>
              <p style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.65, marginBottom:16 }}>{p.role}</p>
              <Label color={p.color}>WHAT LIVES HERE</Label>
              {p.owns.map((item,j)=>(
                <div key={j} style={{ display:"flex", gap:8, marginBottom:6, alignItems:"flex-start" }}>
                  <span style={{ color:p.color, fontSize:14, flexShrink:0, marginTop:1 }}>›</span>
                  <span style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5 }}>{item}</span>
                </div>
              ))}
              <div style={{ marginTop:14, padding:"10px 14px", background:"rgba(242,54,69,.07)", borderRadius:10, borderLeft:`3px solid ${C.re}` }}>
                <span style={{ fontFamily:sans, fontSize:13, color:"#FDA4AF" }}>⚠ {p.avoid}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {view==="structure" && (
        <Card>
          <Label>GITHUB REPOSITORY STRUCTURE</Label>
          <div style={{ background:C.s2, borderRadius:12, padding:"20px 24px", fontFamily:mono, fontSize:14 }}>
            {repoLines.map((line,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"baseline", gap:16, padding:"5px 0", borderBottom:line.t==="repo"&&i>0?`1px solid ${C.bd}`:"none", marginTop:line.t==="repo"&&i>0?12:0 }}>
                <span style={{ color:line.c, fontWeight:line.t==="repo"?"700":"400", fontSize:line.t==="repo"?15:13 }}>{line.p}</span>
                {line.d && <span style={{ color:C.t3, fontSize:12 }}>← {line.d}</span>}
              </div>
            ))}
          </div>
          <div style={{ marginTop:20, padding:"16px 20px", background:`${C.cyan}0C`, border:`1px solid ${C.cyan}25`, borderRadius:12 }}>
            <div style={{ fontFamily:sans, fontWeight:700, fontSize:15, color:C.cyan, marginBottom:8 }}>GitHub Actions enforce governance automatically</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {["SKILL.md present and complete — blocks PR merge","Security scan on every agent before deploy","ServiceNow ticket # validated in SKILL.md","Agent class auto-detected and routed to correct review track"].map((r,i)=>(
                <div key={i} style={{ display:"flex", gap:8, fontFamily:sans, fontSize:14, color:C.t2 }}>
                  <span style={{ color:C.cyan }}>✓</span>{r}
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}
      {view==="lifecycle" && (
        <div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:20 }}>
            {lifecycle.map((step,i)=>(
              <div key={i} style={{ background:C.s1, border:`1px solid ${C.bd}`, borderTop:`3px solid ${step.c}`, borderRadius:16, padding:"20px 22px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:step.c, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <span style={{ fontFamily:mono, fontSize:14, fontWeight:700, color:C.bg }}>{step.n}</span>
                  </div>
                  <span style={{ fontFamily:sans, fontWeight:700, fontSize:16, color:C.t1 }}>{step.lbl}</span>
                </div>
                <div style={{ fontFamily:mono, fontSize:12, color:step.c, marginBottom:8 }}>{step.where}</div>
                <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5 }}>{step.desc}</div>
              </div>
            ))}
          </div>
          <Alert type="info" title="The rule: nothing in /agents or /skills without a closed ServiceNow ticket." body="The /sandbox folder is the only space where people can build without intake. It is explicitly excluded from the production deployment pipeline by GitHub Actions — no exceptions." />
        </div>
      )}
    </div>
  );
}

// ── Tab: Data Governance ───────────────────────────────────────
function DataGov() {
  const [view, setView] = useState("decision");
  const tiers = [
    { tier:"Tier 1 — Public",        color:C.gr,  badge:"AI CAN USE FREELY",           ex:["Published docs","Marketing content","Open-source feeds","Press releases"],    control:"No restrictions. Logging optional.",         rule:"Full access — any AI tool, any use case." },
    { tier:"Tier 2 — Internal",       color:C.cyan,badge:"AI CAN USE — LOGGED",          ex:["Internal wikis","Employee comms","Operational data","Anonymized telemetry"], control:"All AI access logged. No external sharing.",  rule:"Claude, Coworker, Gemini with logging. No client-facing use." },
    { tier:"Tier 3 — Confidential",   color:C.go,  badge:"AI TAG APPROVAL REQUIRED",    ex:["Financial data","HR records","Pre-release info","Strategic plans"],           control:"AI TAG approval. Full audit trail. PII scan.", rule:"Case-by-case. Class 1–2 only. No agentic writes." },
    { tier:"Tier 4 — Restricted",     color:C.re,  badge:"NO AI WITHOUT SECURITY SIGN-OFF",ex:["Client threat data","Vulnerability assessments","Client environments","PII / PHI"], control:"Security architecture review. Legal + CISO. Client contract review.", rule:"ZERO AI access without formal security architecture approval and client consent." },
  ];
  const questions = [
    { q:"Do you have Databricks today?", y:"Use Unity Catalog as the governed AI data access layer — built-in lineage, access controls, audit trail, column masking. This is the right architecture.", n:"Use Google BigQuery (natural fit as Google shop) with column-level security and Dataplex for cataloging. Authorized Views mean agents never see raw tables." },
    { q:"Is there an existing enterprise data catalog?", y:"Map your AI data tiers to that catalog. Don't build a parallel system. Extend what you have.", n:"Start with a simple classification schema in BigQuery or Databricks before connecting any AI agent to any data." },
    { q:"Do your use cases actually need live data?", y:"Define the specific tables/schemas per use case. Minimum access principle — no broad grants. Start with Tier 2 read-only.", n:"Most AI productivity use cases — drafting, summarizing, analyzing text — need zero data connections. Ship those first, prove ROI, then add data carefully." },
    { q:"Do your client contracts allow AI use of their data?", y:"Document the specific allowances. Build a per-client data permission model before any Tier 4 connection.", n:"Tier 4 is completely off-limits until contracts are updated or clients explicitly consent in writing." },
  ];
  return (
    <div className="fade-up">
      <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:8 }}>Data Governance for Enterprise AI</h2>
      <p style={{ fontFamily:sans, fontSize:16, color:C.t2, marginBottom:28 }}>
        The question isn't Databricks or source systems. The answer is: neither — directly. Build a governed data layer first.
      </p>
      <div style={{ display:"flex", gap:8, marginBottom:28 }}>
        {[["decision","Decision Framework"],["tiers","Data Classification"],["questions","Key Questions"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setView(id)} style={{ padding:"10px 20px", borderRadius:10, border:`1px solid ${view===id?C.cyan:C.bd}`, background:view===id?`${C.cyan}14`:"transparent", color:view===id?C.cyan:C.t2, fontFamily:sans, fontSize:14, fontWeight:view===id?600:400, cursor:"pointer", transition:"all .2s" }}>
            {lbl}
          </button>
        ))}
      </div>
      {view==="decision" && (
        <div>
          <Alert type="error" title="Do not connect AI directly to source systems." body="Direct source system connections = production DB risk, no audit trail, no data classification enforcement, no lineage tracking. This applies to Databricks too — it should not be a direct AI passthrough without a governed schema layer on top." />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginTop:20, marginBottom:20 }}>
            <Card accent={C.cyan}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                <span style={{ fontSize:24 }}>🧱</span>
                <div>
                  <div style={{ fontFamily:sans, fontWeight:700, fontSize:17, color:C.cyan }}>If you have Databricks</div>
                  <div style={{ fontFamily:sans, fontSize:13, color:C.t2 }}>Recommended path</div>
                </div>
              </div>
              {["Use Unity Catalog as the governed AI data access layer","Create AI-specific schemas — approved, classified datasets only","All agents query through Unity Catalog views, never raw tables","Built-in lineage, column masking, row-level security, and audit","Tag columns with PII/classification — enforced at query time","Delta Sharing for cross-system data without direct DB connections"].map((item,i)=>(
                <div key={i} style={{ display:"flex", gap:10, marginBottom:8 }}>
                  <span style={{ color:C.cyan, fontSize:14, flexShrink:0 }}>✓</span>
                  <span style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5 }}>{item}</span>
                </div>
              ))}
            </Card>
            <Card accent={C.pu}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                <span style={{ fontSize:24 }}>☁️</span>
                <div>
                  <div style={{ fontFamily:sans, fontWeight:700, fontSize:17, color:C.pu }}>If you don't have Databricks</div>
                  <div style={{ fontFamily:sans, fontSize:13, color:C.t2 }}>Google shop — use this stack</div>
                </div>
              </div>
              {["Google BigQuery as the AI data layer — natural fit","Column-level security and row-level policies built in","Dataplex for data catalog and classification management","BigQuery Authorized Views — agents query views, not base tables","Data Catalog tags map to your Tier 1–4 classification","Cloud DLP integration for automatic PII detection + masking"].map((item,i)=>(
                <div key={i} style={{ display:"flex", gap:10, marginBottom:8 }}>
                  <span style={{ color:C.pu, fontSize:14, flexShrink:0 }}>✓</span>
                  <span style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5 }}>{item}</span>
                </div>
              ))}
            </Card>
          </div>
          <Card>
            <Label color={C.go}>CYBERSECURITY COMPANY — SPECIFIC GUIDANCE</Label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
              {[
                { lbl:"Client Threat Data", status:"Tier 4 — Restricted", desc:"Never connect to AI without explicit client consent and security architecture sign-off. Highest liability surface.", c:C.re },
                { lbl:"Proprietary Security Intel", status:"Tier 3 → Competitive Moat", desc:"Your unique security data is the differentiator for Layer 3 agents. Fine-tuning on this is a Year 2 opportunity — handle carefully.", c:C.go },
                { lbl:"Internal Operational Data", status:"Tier 2 — Log and Use", desc:"Ticket data, pipeline metrics, internal docs — safe for AI with logging. High-value for all 6 business unit use cases.", c:C.cyan },
              ].map((item,i)=>(
                <div key={i} style={{ background:C.s2, borderRadius:14, padding:20, borderTop:`3px solid ${item.c}` }}>
                  <div style={{ fontFamily:sans, fontWeight:700, fontSize:15, color:C.t1, marginBottom:6 }}>{item.lbl}</div>
                  <div style={{ fontFamily:mono, fontSize:11, color:item.c, letterSpacing:"0.5px", marginBottom:8 }}>{item.status}</div>
                  <div style={{ fontFamily:sans, fontSize:13, color:C.t2, lineHeight:1.55 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
      {view==="tiers" && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {tiers.map((t,i)=>(
            <Card key={i} style={{ borderLeft:`5px solid ${t.color}`, paddingLeft:24 }}>
              <div style={{ display:"grid", gridTemplateColumns:"220px 1fr 1fr 1fr", gap:24, alignItems:"start" }}>
                <div>
                  <div style={{ fontFamily:serif, fontSize:18, color:t.color, marginBottom:8 }}>{t.tier}</div>
                  <Tag color={t.color}>{t.badge}</Tag>
                </div>
                <div>
                  <Label color={C.t3}>EXAMPLES</Label>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {t.ex.map((e,j)=><Tag key={j} color={t.color}>{e}</Tag>)}
                  </div>
                </div>
                <div>
                  <Label color={C.t3}>CONTROLS</Label>
                  <p style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6 }}>{t.control}</p>
                </div>
                <div>
                  <Label color={C.t3}>AI USAGE RULE</Label>
                  <p style={{ fontFamily:sans, fontSize:14, color:i===3?C.re:C.t1, fontWeight:i===3?700:400, lineHeight:1.6 }}>{t.rule}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {view==="questions" && (
        <div>
          {questions.map((q,i)=>(
            <Card key={i} style={{ marginBottom:14 }}>
              <div style={{ fontFamily:sans, fontWeight:700, fontSize:17, color:C.t1, marginBottom:16 }}>
                <span style={{ fontFamily:serif, color:C.cyan, marginRight:10 }}>Q{i+1}</span>{q.q}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div style={{ background:`${C.gr}0C`, border:`1px solid ${C.gr}28`, borderRadius:12, padding:"16px 18px" }}>
                  <div style={{ fontFamily:mono, fontSize:10, color:C.gr, letterSpacing:"2px", marginBottom:8 }}>IF YES</div>
                  <p style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.65 }}>{q.y}</p>
                </div>
                <div style={{ background:`${C.or}0C`, border:`1px solid ${C.or}28`, borderRadius:12, padding:"16px 18px" }}>
                  <div style={{ fontFamily:mono, fontSize:10, color:C.or, letterSpacing:"2px", marginBottom:8 }}>IF NO</div>
                  <p style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.65 }}>{q.n}</p>
                </div>
              </div>
            </Card>
          ))}
          <Card style={{ borderLeft:`5px solid ${C.cyan}` }}>
            <div style={{ fontFamily:mono, fontSize:11, color:C.cyan, letterSpacing:"2px", marginBottom:10 }}>BOTTOM LINE</div>
            <div style={{ fontFamily:sans, fontWeight:700, fontSize:17, color:C.t1, marginBottom:8 }}>Start with zero data connections. Ship the productivity use cases first.</div>
            <p style={{ fontFamily:sans, fontSize:15, color:C.t2, lineHeight:1.7 }}>
              80% of your highest-value AI use cases — drafting proposals, summarizing reports, generating documentation, triage and response — require no live data connections. They work on documents and text. Ship those first, prove the ROI, then introduce data connections one tier at a time starting with Tier 2 internal data through a governed BigQuery or Databricks schema. Never connect Tier 4 client data without a formal security architecture review and updated client contracts.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}

// ── Ecosystem Data ─────────────────────────────────────────────
const catCfg = {
  gov:   { iconBg:"#FEE2E2", iconC:"#991B1B", accent:"#E24B4A" },
  ent:   { iconBg:"#D1FAE5", iconC:"#065F46", accent:"#1D9E75" },
  rnd:   { iconBg:"#DBEAFE", iconC:"#1E40AF", accent:"#378ADD" },
  learn: { iconBg:"#FEF3C7", iconC:"#92400E", accent:"#EF9F27" },
  comm:  { iconBg:"#EDE9FE", iconC:"#5B21B6", accent:"#7F77DD" },
};
const ecoCards = [
  { id:"estaff",    cat:"gov",   icon:"eS", title:"eStaff — AI strategy and direction",    sub:"Executive leadership · Owns overall AI direction",     desc:"The top of the AI strategy. Both Enterprise and R&D/Engineering tracks report here for strategic alignment, investment decisions, and cross-organizational prioritization. Reviews AI roadmaps, ROI, and approves major funding.",                                                                                                                                                                                                              tags:["Strategy","Direction","Investment","ROI"] },
  { id:"govboard",  cat:"gov",   icon:"GB", title:"AI Governance Board",                   sub:"Policy & risk management",                              desc:"Creates, improves, and sunsets AI policy based on legal and regulatory changes. Owns responsible AI frameworks, compliance, data privacy, and model risk oversight. Provides guidance on unapproved AI tool requests.",                                                                                                                                                                                                                        tags:["Policy","Compliance","Risk","Legal"] },
  { id:"tigteam",   cat:"gov",   icon:"TT", title:"AI Tiger Team",                         sub:"AI subject matter experts",                             desc:"SMEs who discuss areas needing consideration, decisions, or direction — processes, tool enablement, and forward-looking decisions. Operates in parallel with the Governance Board; feeds issues to the Board when needed and vice versa.",                                                                                                                                                                                                  tags:["SMEs","Decisions","Tools","Direction"] },
  { id:"factory",   cat:"ent",   icon:"AF", title:"AI Factories",                          sub:"Enterprise business AI Champions",                      desc:"Cross-functional teams of business AI champions who identify use cases and drive AI adoption. 15 active factories across GTM (Virtual SE, Prospecting, Customer Prep, Sales Progression, Sales Mgmt, Marketing, ProServe, Tech Support) and Enterprise (Legal, Finance, HR, InfoSec, Digital Solutions, Product, Engineering Productivity). Each factory has a Sponsor, Leader, and dedicated Process, Data, and Digital Solutions specialists.", tags:["Business process","Use cases","GTM","Enterprise functions"] },
  { id:"rndchamp",  cat:"rnd",   icon:"RC", title:"R&D AI Champions",                      sub:"Engineering-focused AI productivity",                   desc:"A network across R&D and adjacent orgs, nominated by managers and group leaders. Champions bridge the R&D AI Productivity programme and their teams — the go-to person for AI questions, ideas, and problems in engineering. Focus: coding productivity tools, testing, development workflows, and engineering-specific AI adoption. Led by Ilya Venger, VP AI Technology.",                                                                    tags:["R&D","Dev tools","Code & test","Engineering productivity"] },
  { id:"ewg",       cat:"learn", icon:"EW", title:"AI Enablement Working Group",           sub:"L&D + Corp Comms · Both tracks",                       desc:"Led by Learning & Development and Corporate Communications. Coordinates enablement, training, and education on AI for the entire company — both Enterprise and R&D. Meeting and Slack channel. The central hub for getting everyone up to speed.",                                                                                                                                                                                          tags:["L&D","Corp Comms","Training","Company-wide"] },
  { id:"showntell", cat:"learn", icon:"ST", title:"Enterprise AI Show & Tell",             sub:"Business stakeholder demos",                            desc:"Business stakeholders demo how they're using AI in their functional areas. A hands-on peer-learning forum for sharing wins, techniques, and lessons learned across Enterprise.",                                                                                                                                                                                                                                                         tags:["Demos","Peer learning","Enterprise"] },
  { id:"newsbytes", cat:"learn", icon:"NB", title:"Enterprise AI Newsbytes",               sub:"Curated AI news feed",                                  desc:"Curated AI news and trends for business stakeholders. Subscribe to stay current without having to go looking for it.",                                                                                                                                                                                                                                                                                                            tags:["News","Self-serve"] },
  { id:"prodai",    cat:"rnd",   icon:"PA", title:"Product AI Community Meeting",          sub:"R&D AI stories & use cases",                           desc:"R&D and product teams share AI stories, use cases, and practical applications within engineering. The R&D counterpart to Enterprise Show & Tell — engineers and product builders demonstrating how AI improves their workflows and outputs.",                                                                                                                                                                                              tags:["R&D","Product","Use cases","Demos"] },
  { id:"genai",     cat:"comm",  icon:"QA", title:"General AI Usage & Questions",          sub:"Slack · Open to everyone",                             desc:"Open Slack channel where anyone in the company can ask AI questions — tools, techniques, policies, best practices. The front door for anyone getting started with AI.",                                                                                                                                                                                                                                                               tags:["Open","Q&A","All employees"] },
  { id:"engslack",  cat:"rnd",   icon:"ES", title:"AI Engineering Slack",                  sub:"Slack · Engineers",                                    desc:"Engineers collaborate on AI in development and coding — AI-assisted dev tools, prompt engineering for code, model integration, testing, and engineering best practices.",                                                                                                                                                                                                                                                              tags:["Engineers","Dev tools","Coding"] },
  { id:"newsbytes2",cat:"comm",  icon:"NB", title:"Enterprise AI Newsbytes (Slack)",       sub:"Slack · Curated AI news",                              desc:"Curated AI news and trends delivered to a Slack channel for business stakeholders who want to stay current on AI developments.",                                                                                                                                                                                                                                                                                                 tags:["News","Self-serve","Enterprise"] },
  { id:"champions", cat:"rnd",   icon:"AC", title:"#ai-champions",                        sub:"Slack · R&D Champions",                                desc:"The dedicated Slack channel for the R&D AI Champions network to connect, share ideas, and collaborate on AI productivity initiatives across engineering teams.",                                                                                                                                                                                                                                                                    tags:["R&D","Champions","Collaboration"] },
];

// ── EcoCard ────────────────────────────────────────────────────
function EcoCard({ id, cat, icon, title, sub, desc, tags, collapsed, onToggle }) {
  const cfg = catCfg[cat] || catCfg.gov;
  return (
    <div onClick={() => onToggle(id)} style={{
      background:C.s1, border:`1px solid ${collapsed?C.bd:C.bdS}`,
      borderRadius:14, padding:"12px 14px", cursor:"pointer",
      position:"relative", overflow:"hidden", transition:"all .2s",
    }}>
      <div style={{ position:"absolute", top:0, left:14, right:14, height:2, background:cfg.accent, borderRadius:"0 0 2px 2px" }}/>
      <div style={{ display:"flex", alignItems:"center", gap:10, paddingTop:4 }}>
        <div style={{ width:30, height:30, borderRadius:8, background:cfg.iconBg, color:cfg.iconC, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, flexShrink:0, fontFamily:mono, letterSpacing:".5px" }}>
          {icon}
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontFamily:sans, fontSize:15, fontWeight:600, color:C.t1, lineHeight:1.4, wordBreak:"break-word" }}>{title}</div>
          <div style={{ fontFamily:sans, fontSize:13, color:C.t3, marginTop:3, wordBreak:"break-word" }}>{sub}</div>
        </div>
        <div style={{ flexShrink:0, transition:"transform .2s", transform:collapsed?"rotate(-90deg)":"rotate(0deg)" }}>
          <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke={C.t3} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
      {!collapsed && (
        <div>
          <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.6, marginTop:12, wordBreak:"break-word" }}>{desc}</div>
          {tags && tags.length > 0 && (
            <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginTop:10 }}>
              {tags.map(tag => (
                <span key={tag} style={{ fontFamily:sans, fontSize:11, padding:"3px 9px", borderRadius:8, background:C.s2, color:C.t2, border:`1px solid ${C.bd}` }}>{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Tab: Ecosystem ─────────────────────────────────────────────
function Ecosystem() {
  const allIds = ecoCards.map(c => c.id);
  const [states, setStates] = useState({});
  const isC = id => !!states[id];
  const toggle = id => setStates(prev => ({ ...prev, [id]: !prev[id] }));
  const someExpanded = allIds.some(id => !isC(id));
  const handleToggleAll = () => {
    const next = {};
    allIds.forEach(id => (next[id] = someExpanded));
    setStates(next);
  };
  const ec = id => {
    const c = ecoCards.find(x => x.id === id);
    return c ? <EcoCard key={id} {...c} collapsed={isC(id)} onToggle={toggle}/> : null;
  };

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:16 }}>
        <div>
          <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:6 }}>AI Ecosystem</h2>
          <p style={{ fontFamily:sans, fontSize:15, color:C.t2, maxWidth:600 }}>How AI is organized across the company — from executive strategy down to daily collaboration.</p>
        </div>
        <button onClick={handleToggleAll} style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 18px", borderRadius:10, border:`1px solid ${C.bd}`, background:C.s1, color:C.t2, fontFamily:sans, fontSize:14, cursor:"pointer", transition:"all .2s", flexShrink:0, marginTop:4 }}>
          <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ transition:"transform .25s", transform:someExpanded?"rotate(0deg)":"rotate(180deg)" }}>
            <polyline points="6 9 12 15 18 9"/>
          </svg>
          {someExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* Legend */}
      <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:28 }}>
        {[["#E24B4A","Governance"],["#1D9E75","Enterprise"],["#378ADD","R&D / Engineering"],["#EF9F27","Learning"],["#7F77DD","Community"]].map(([c,l])=>(
          <div key={l} style={{ display:"flex", alignItems:"center", gap:7, fontFamily:sans, fontSize:14, color:C.t2 }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:c, flexShrink:0 }}/>
            {l}
          </div>
        ))}
      </div>

      {/* 1 — Strategic Oversight */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", marginBottom:10 }}>STRATEGIC OVERSIGHT</div>
        {ec("estaff")}
      </div>

      {/* 2 — Governance */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", marginBottom:10 }}>GOVERNANCE & DECISIONS — CROSS-CUTTING</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {ec("govboard")}
          {ec("tigteam")}
        </div>
      </div>

      {/* Divider */}
      <div style={{ display:"flex", alignItems:"center", gap:12, margin:"22px 0" }}>
        <div style={{ flex:1, height:1, background:C.bd }}/>
        <span style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", whiteSpace:"nowrap" }}>TWO PARALLEL TRACKS</span>
        <div style={{ flex:1, height:1, background:C.bd }}/>
      </div>

      {/* 3 — Execution */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", marginBottom:10 }}>EXECUTION & DELIVERY</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <div>
            <div style={{ fontFamily:sans, fontSize:13, fontWeight:600, padding:"7px 14px", borderRadius:9, textAlign:"center", background:"#D1FAE5", color:"#065F46", marginBottom:10, border:"1px solid #A7F3D0" }}>Enterprise — business stakeholders</div>
            {ec("factory")}
          </div>
          <div>
            <div style={{ fontFamily:sans, fontSize:13, fontWeight:600, padding:"7px 14px", borderRadius:9, textAlign:"center", background:"#DBEAFE", color:"#1E40AF", marginBottom:10, border:"1px solid #BFDBFE" }}>R&D / Engineering</div>
            {ec("rndchamp")}
          </div>
        </div>
      </div>

      {/* 4 — Learning */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", marginBottom:10 }}>LEARNING & ENABLEMENT</div>
        <div style={{ marginBottom:10 }}>{ec("ewg")}</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {ec("showntell")}
            {ec("newsbytes")}
          </div>
          <div>{ec("prodai")}</div>
        </div>
      </div>

      {/* 5 — Community */}
      <div style={{ marginBottom:16 }}>
        <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"2px", marginBottom:10 }}>COMMUNITY & COLLABORATION</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {ec("genai")}
          {ec("engslack")}
          {ec("newsbytes2")}
          {ec("champions")}
        </div>
      </div>

      {/* Footer note */}
      <div style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.7, padding:"18px 22px", background:C.s2, borderRadius:14, border:`1px solid ${C.bd}` }}>
        <strong style={{ fontWeight:600, color:C.t1 }}>How to read this map: </strong>
        Groups at the top (eStaff, Governance Board, Tiger Team) span both tracks and set strategy, policy, and direction. Below the divider, Enterprise and R&D operate as parallel lanes — each with their own execution bodies, learning forums, and collaboration channels. The Enablement Working Group bridges both sides. If you're new to AI, start with the community channels at the bottom, get involved in your lane's execution group, and the governance and strategy layers will naturally become visible as you contribute.
      </div>
    </div>
  );
}

// ── Tab: Use Cases ─────────────────────────────────────────────
function UseCases() {
  const [view, setView] = useState("playbook");
  const [statusFilter, setStatusFilter] = useState("all");

  const pipelineStages = [
    { key:"in_production", lbl:"In Production", c:C.gr,   count:0,   sub:"Agents live and monitored"    },
    { key:"in_build",      lbl:"In Build",       c:C.cyan, count:4,   sub:"Being developed now"          },
    { key:"in_review",     lbl:"In Review",      c:C.go,   count:10,  sub:"Under AI TAG review"          },
    { key:"submitted",     lbl:"Submitted",      c:C.pu,   count:46,  sub:"In AI Factory pipeline"       },
  ];

  const ucStatusCfg = {
    in_production:{ c:C.gr,   lbl:"In Production" },
    in_build:     { c:C.cyan, lbl:"In Build"       },
    in_review:    { c:C.go,   lbl:"In Review"      },
    submitted:    { c:C.pu,   lbl:"Submitted"      },
  };

  const priorityColor = { High:C.re, Medium:C.go, Low:C.t3 };

  const filteredUCs = statusFilter === "all"
    ? pipelineUCs
    : pipelineUCs.filter(u => u.status === statusFilter);

  return (
    <div className="fade-up">
      <h2 style={{ fontFamily:serif, fontSize:36, fontWeight:400, color:C.t1, marginBottom:8 }}>
        First Agents to Ship
      </h2>
      <p style={{ fontFamily:sans, fontSize:16, color:C.t2, marginBottom:28, maxWidth:700 }}>
        One high-impact use case per department — what ships, what it does, and what it proves to the business.
      </p>

      {/* View toggle */}
      <div style={{ display:"flex", gap:8, marginBottom:36 }}>
        {[["playbook","Department Playbook"],["pipeline","Use Case Pipeline"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setView(id)} style={{
            padding:"10px 22px", borderRadius:10,
            border:`1px solid ${view===id?C.cyan:C.bd}`,
            background:view===id?`${C.cyan}14`:"transparent",
            color:view===id?C.cyan:C.t2,
            fontFamily:sans, fontSize:14, fontWeight:view===id?600:400,
            cursor:"pointer", transition:"all .2s",
          }}>{lbl}</button>
        ))}
      </div>

      {/* ── Playbook View ── */}
      {view === "playbook" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20 }}>
          {deptPlaybook.map((d,i) => (
            <div key={i} className="card-hover" style={{
              background:C.s1,
              border:`1px solid ${C.bd}`,
              borderTop:`4px solid ${d.color}`,
              borderRadius:18,
              overflow:"hidden",
              display:"flex",
              flexDirection:"column",
            }}>
              {/* Dept header band */}
              <div style={{ background:C.s2, padding:"18px 22px", borderBottom:`1px solid ${C.bd}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <span style={{ fontFamily:serif, fontSize:20, color:d.color }}>{d.name}</span>
                  <Tag color={d.color}>{d.layer}</Tag>
                </div>
                <div style={{ fontFamily:mono, fontSize:10, color:C.t3, letterSpacing:"1.5px" }}>{d.tool}</div>
              </div>

              {/* Agent + use cases */}
              <div style={{ padding:"22px 22px 0", flex:1 }}>
                <Label>FIRST AGENT TO SHIP</Label>
                <div style={{ fontFamily:serif, fontSize:18, color:C.t1, marginBottom:8, lineHeight:1.3, wordBreak:"break-word" }}>{d.agent}</div>
                <div style={{ fontFamily:sans, fontSize:13, color:C.t2, lineHeight:1.65, marginBottom:18, wordBreak:"break-word" }}>{d.desc}</div>
                {d.cases.map((c,j) => (
                  <div key={j} style={{ display:"flex", gap:10, marginBottom:9, alignItems:"flex-start" }}>
                    <div style={{ width:6, height:6, borderRadius:"50%", background:d.color, marginTop:7, flexShrink:0 }}/>
                    <span style={{ fontFamily:sans, fontSize:14, color:C.t2, lineHeight:1.5 }}>{c}</span>
                  </div>
                ))}
              </div>

              {/* Proves bar — anchored to bottom */}
              <div style={{ margin:"18px 22px 22px", padding:"12px 16px", background:`${d.color}0E`, border:`1px solid ${d.color}28`, borderRadius:12 }}>
                <span style={{ fontFamily:sans, fontSize:13, color:d.color, fontStyle:"italic" }}>↳ {d.proves}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Pipeline View ── */}
      {view === "pipeline" && (
        <div>
          {/* Stage KPI cards */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:36 }}>
            {pipelineStages.map((st,i) => (
              <div key={i} style={{
                background:C.s1, border:`1px solid ${C.bd}`,
                borderTop:`4px solid ${st.c}`, borderRadius:18,
                padding:"26px 22px", textAlign:"center",
              }}>
                <div style={{ fontFamily:mono, fontSize:56, fontWeight:500, color:st.c, lineHeight:1 }}>{st.count}</div>
                <div style={{ fontFamily:sans, fontSize:16, fontWeight:700, color:C.t1, margin:"10px 0 4px" }}>{st.lbl}</div>
                <div style={{ fontFamily:sans, fontSize:13, color:C.t3 }}>{st.sub}</div>
              </div>
            ))}
          </div>

          {/* Filter pills */}
          <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
            <span style={{ fontFamily:sans, fontSize:14, color:C.t2, display:"flex", alignItems:"center", marginRight:4 }}>Filter:</span>
            {[
              ["all","All Use Cases",  C.t2],
              ["in_build","In Build",  C.cyan],
              ["in_review","In Review",C.go],
              ["submitted","Submitted",C.pu],
            ].map(([id,lbl,c])=>(
              <button key={id} onClick={()=>setStatusFilter(id)} style={{
                padding:"7px 16px", borderRadius:8,
                border:`1px solid ${statusFilter===id?c:C.bd}`,
                background:statusFilter===id?`${c}14`:"transparent",
                color:statusFilter===id?c:C.t2,
                fontFamily:sans, fontSize:13, cursor:"pointer", transition:"all .2s",
              }}>{lbl}</button>
            ))}
          </div>

          {/* Table */}
          <Card>
            <Label>USE CASE PIPELINE — {statusFilter === "all" ? `ALL (${pipelineUCs.length})` : statusFilter.replace(/_/g," ").toUpperCase()}</Label>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ borderBottom:`1px solid ${C.bd}` }}>
                  {["Use Case","Department","Priority","Layer","Status"].map(h=>(
                    <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontFamily:mono, fontSize:11, letterSpacing:"1.5px", color:C.t3, fontWeight:400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUCs.map((uc,i)=>{
                  const sta = ucStatusCfg[uc.status];
                  const dpt = deptPlaybook.find(d=>d.name===uc.dept);
                  return (
                    <tr key={i} className="row-hover" style={{ borderBottom:`1px solid ${C.bd}` }}>
                      <td style={{ padding:"14px 12px", fontFamily:sans, fontSize:15, color:C.t1, fontWeight:500, wordBreak:"break-word", minWidth:160 }}>{uc.name}</td>
                      <td style={{ padding:"14px 12px" }}>
                        <span style={{ fontFamily:sans, fontSize:14, color:dpt?.color||C.t2, fontWeight:500 }}>{uc.dept}</span>
                      </td>
                      <td style={{ padding:"14px 12px" }}>
                        <Tag color={priorityColor[uc.priority]||C.t3}>{uc.priority}</Tag>
                      </td>
                      <td style={{ padding:"14px 12px" }}>
                        <Tag color={C.t3}>{uc.layer}</Tag>
                      </td>
                      <td style={{ padding:"14px 12px" }}>
                        {sta && <Tag color={sta.c}>{sta.lbl}</Tag>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────
const TABS = [
  { id:"ecosystem", lbl:"AI Ecosystem",      icon:"◈" },
  { id:"situation", lbl:"Situation",         icon:"◎" },
  { id:"roadmap",   lbl:"Activation Roadmap", icon:"⬡" },
  { id:"usecases",  lbl:"Use Cases",          icon:"◆" },
  { id:"adoption",  lbl:"Adoption Metrics",   icon:"▲" },
  { id:"intake",    lbl:"AI Intake Process", icon:"⬟" },
  { id:"lab",       lbl:"AI Lab & Skills",   icon:"⬢" },
  { id:"data",      lbl:"Data Governance",   icon:"◈" },
];

export default function App() {
  const [tab, setTab] = useState("ecosystem");
  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.t1, fontFamily:sans }}>
      <GlobalStyles/>

      {/* Header */}
      <header style={{ background:C.s1, borderBottom:`1px solid ${C.bd}`, padding:"0 36px", boxShadow:"0 1px 3px rgba(0,0,0,.06)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:16, height:68 }}>
          <div style={{ width:4, height:40, background:`linear-gradient(180deg,${C.cyan},${C.cDim})`, borderRadius:3, flexShrink:0 }}/>
          <div>
            <div style={{ fontFamily:mono, fontSize:10, color:C.cDim, letterSpacing:"3px", marginBottom:3 }}>CIO · ENTERPRISE AI · Q1 2026</div>
            <h1 style={{ fontFamily:sans, fontSize:20, fontWeight:700, color:C.t1, letterSpacing:"-.3px", whiteSpace:"nowrap" }}>Enterprise AI Activation &amp; Delivery</h1>
          </div>
        </div>
      </header>

      {/* Tab Nav */}
      <nav style={{ background:C.s1, borderBottom:`1px solid ${C.bd}`, padding:"0 20px", display:"flex", gap:0, overflowX:"auto", WebkitOverflowScrolling:"touch" }}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} className="tab-btn" style={{
            padding:"16px 16px", border:"none",
            background: tab===t.id ? `${C.cyan}10` : "transparent",
            color: tab===t.id ? C.cyan : C.t2,
            borderBottom: `3px solid ${tab===t.id ? C.cyan : "transparent"}`,
            cursor:"pointer", fontSize:13, fontWeight:tab===t.id?700:500,
            fontFamily:sans, letterSpacing:"-.1px",
            whiteSpace:"nowrap", flexShrink:0,
            display:"flex", alignItems:"center", gap:6,
          }}>
            <span style={{ fontSize:11, opacity:.6 }}>{t.icon}</span>
            {t.lbl}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{ padding:"36px 32px", maxWidth:1280, margin:"0 auto", overflowX:"hidden" }}>
        {tab==="ecosystem"  && <Ecosystem  key="ecosystem"  />}
        {tab==="situation"  && <Situation/>}
        {tab==="roadmap"   && <Roadmap   key="roadmap"   />}
        {tab==="usecases"  && <UseCases  key="usecases"  />}
        {tab==="adoption"  && <Adoption  key="adoption"  />}
        {tab==="intake"    && <Intake   key="intake"   />}
        {tab==="lab"       && <Lab      key="lab"      />}
        {tab==="data"      && <DataGov  key="data"     />}
      </main>
    </div>
  );
}