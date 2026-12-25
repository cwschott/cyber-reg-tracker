import { useState } from "react";
import DATA from './data/tracker-data.json';

// ─────────────────────────────────────────────────────────────
// GLOBAL CYBER REGULATION TRACKER
// All content lives in data/tracker-data.json
// ─────────────────────────────────────────────────────────────



// ── Design tokens ────────────────────────────────────────────
const T = {
  paper: "#F7F8F6",
  panel: "#FFFFFF",
  ink: "#1A2433",
  inkSoft: "#5B6472",
  hairline: "#DCE0DC",
  inForce: "#1E6E52",
  enacted: "#2B5DA8",
  proposed: "#B07C10",
  none: "#9AA0A8",
  pending: "#8A5F06",
  pendingBg: "#FBF3DF",
};

const STAGES = ["none", "proposed", "enacted", "in_force"];
const STAGE_LABEL = { none: "None", proposed: "Proposed", enacted: "Enacted", in_force: "In force", sectoral: "Sectoral", broad: "Broad", ratified: "Ratified", signed: "Signed", not_signed: "Not signed" };
const STAGE_COLOR = { none: T.none, proposed: T.proposed, enacted: T.enacted, in_force: T.inForce, sectoral: T.proposed, broad: T.inForce, ratified: T.inForce, signed: T.proposed, not_signed: T.none };

// ── Signature element: legislative pipeline pips ─────────────
function Pipeline({ status }) {
  const idx = STAGES.indexOf(status);
  return (
    <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }} aria-label={`Status: ${STAGE_LABEL[status]}`}>
      {STAGES.map((s, i) => (
        <span key={s} style={{
          width: i === idx ? 14 : 7, height: 7, borderRadius: 4,
          background: i <= idx && idx > 0 ? STAGE_COLOR[status] : "#E4E7E3",
          border: i === idx && idx === 0 ? `1.5px solid ${T.none}` : "none",
          transition: "width .15s ease",
        }} />
      ))}
    </span>
  );
}

function Badge({ status }) {
  const c = STAGE_COLOR[status] || T.none;
  return (
    <span style={{
      fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, letterSpacing: ".06em",
      textTransform: "uppercase", color: c, border: `1px solid ${c}`,
      padding: "2px 7px", borderRadius: 3, whiteSpace: "nowrap", justifySelf: "start", lineHeight: 1.5,
    }}>{STAGE_LABEL[status]}</span>
  );
}

function PendingTag({ text }) {
  return (
    <div style={{
      display: "inline-flex", gap: 6, alignItems: "baseline", background: T.pendingBg,
      border: `1px solid ${T.pending}`, borderRadius: 3, padding: "4px 8px", marginTop: 6,
    }}>
      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fontWeight: 600, letterSpacing: ".08em", color: T.pending }}>PENDING</span>
      <span style={{ fontSize: 12.5, color: T.ink }}>{text}</span>
    </div>
  );
}

// ── Detail section for expanded rows ─────────────────────────
function Detail({ label, status, children, pending, sources = [] }) {
  return (
    <div style={{ borderTop: `1px solid ${T.hairline}`, padding: "14px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: T.inkSoft }}>{label}</span>
        {status && <Badge status={status} />}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.55, color: T.ink, marginTop: 8 }}>{children}</div>
      {pending && <PendingTag text={pending} />}
      {sources.length > 0 && (
        <div style={{ marginTop: 8, display: "flex", gap: "4px 16px", flexWrap: "wrap" }}>
          {sources.map((src) => (
            <a key={src.url} href={src.url} target="_blank" rel="noreferrer" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: T.enacted, textDecoration: "none", borderBottom: `1px dotted ${T.enacted}` }}>
              {src.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CyberRegTracker() {
  const [expanded, setExpanded] = useState(null);
  const [region, setRegion] = useState("All");

  const regions = ["All", ...new Set(DATA.countries.map((c) => c.region))];
  const rows = DATA.countries.filter((c) => region === "All" || c.region === region);
  const pendingCount = DATA.countries.reduce((n, c) =>
    n + ["breachNotification", "ransomwarePaymentPolicy", "dataLocalization"].filter((k) => c[k].pending).length, 0);

  return (
    <div style={{ minHeight: "100vh", background: T.paper, color: T.ink, textAlign: "left", fontFamily: "'Libre Franklin', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;600&display=swap');
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
        .row-btn:focus-visible { outline: 2px solid ${T.enacted}; outline-offset: -2px; }
        .row-btn:hover { background: #FDFDFC; }
        .matrix-row { display: grid; grid-template-columns: minmax(150px, 1.4fr) 1fr 1fr 0.9fr 0.9fr; gap: 8px; }
        @media (max-width: 640px) {
          .matrix-row { grid-template-columns: 1.3fr 1fr 1fr; }
          .matrix-row > :nth-child(n + 4) { display: none; }
        }
      `}</style>

      {/* ── Header ── */}
      <header style={{ maxWidth: 980, margin: "0 auto", padding: "48px 24px 28px" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: ".14em", color: T.inkSoft, textTransform: "uppercase" }}>
          v{DATA.meta.version} · Updated {DATA.meta.lastUpdated} · Not legal advice
        </div>
        <h1 style={{ fontWeight: 900, fontSize: "clamp(30px, 5.5vw, 52px)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: "12px 0 10px" }}>
          Global Cyber<br />Regulation Tracker
        </h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: T.inkSoft, maxWidth: 560, margin: 0 }}>
          Breach notification, ransomware payment policy, data localization, and treaty status —
          tracked as legislative <em>stages</em>, not yes/no answers, with sources for every entry.
        </p>

        {/* Stage legend */}
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 22 }}>
          {STAGES.map((s) => (
            <span key={s} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
              <Pipeline status={s} />
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: T.inkSoft }}>{STAGE_LABEL[s]}</span>
            </span>
          ))}
        </div>
      </header>

      {/* ── Controls ── */}
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px 14px", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        {regions.map((r) => (
          <button key={r} onClick={() => setRegion(r)} className="row-btn" style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, padding: "6px 12px",
            borderRadius: 3, cursor: "pointer",
            border: `1px solid ${region === r ? T.ink : T.hairline}`,
            background: region === r ? T.ink : "transparent",
            color: region === r ? T.paper : T.inkSoft,
          }}>{r}</button>
        ))}
        <span style={{ marginLeft: "auto", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: T.pending }}>
          {pendingCount} entries with pending changes
        </span>
      </div>

      {/* ── Matrix ── */}
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ background: T.panel, border: `1px solid ${T.hairline}`, borderRadius: 6, overflow: "hidden" }}>
          {/* Column headers */}
          <div className="matrix-row" style={{
            padding: "12px 18px", borderBottom: `1px solid ${T.hairline}`, background: "#FCFCFB",
          }}>
            {["Country", "Breach notification", "Ransomware payments", "Data localization", "Budapest Conv."].map((h) => (
              <span key={h} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", color: T.inkSoft }}>{h}</span>
            ))}
          </div>

          {rows.map((c) => {
            const open = expanded === c.iso3;
            const hasPending = c.breachNotification.pending || c.ransomwarePaymentPolicy.pending || c.dataLocalization.pending;
            return (
              <div key={c.iso3} style={{ borderBottom: `1px solid ${T.hairline}` }}>
                <button
                  className="row-btn matrix-row"
                  onClick={() => setExpanded(open ? null : c.iso3)}
                  aria-expanded={open}
                  style={{
                    alignItems: "center", width: "100%", padding: "16px 18px",
                    background: "transparent", border: "none", cursor: "pointer", textAlign: "left",
                    fontFamily: "inherit", color: "inherit",
                  }}
                >
                  <span>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{c.country}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.inkSoft, marginLeft: 8 }}>{c.iso3}</span>
                    {hasPending && <span title="Has pending changes" style={{ marginLeft: 8, color: T.pending, fontSize: 12 }}>⚑</span>}
                  </span>
                  <Pipeline status={c.breachNotification.status} />
                  <Pipeline status={c.ransomwarePaymentPolicy.status} />
                  <Badge status={c.dataLocalization.status} />
                  <Badge status={c.budapestConvention.status} />
                </button>

                {open && (
                  <div style={{ padding: "4px 18px 20px", background: "#FCFCFB" }}>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.inkSoft, padding: "6px 0 10px" }}>
                      Last verified {c.lastVerified} · National agency:{" "}
                      <a href={c.nationalCyberAgency.sources[0].url} target="_blank" rel="noreferrer" style={{ color: T.enacted }}>{c.nationalCyberAgency.name}</a>{" "}
                      (est. {c.nationalCyberAgency.established})
                    </div>
                    <Detail label="Breach notification" status={c.breachNotification.status} pending={c.breachNotification.pending} sources={c.breachNotification.sources}>
                      <strong>{c.breachNotification.law}</strong><br />
                      Deadline: {c.breachNotification.deadline} · Regulator: {c.breachNotification.regulator}<br />
                      {c.breachNotification.summary}
                    </Detail>
                    <Detail label="Ransomware payment policy" status={c.ransomwarePaymentPolicy.status} pending={c.ransomwarePaymentPolicy.pending} sources={c.ransomwarePaymentPolicy.sources}>
                      <strong>{c.ransomwarePaymentPolicy.scope}</strong><br />
                      {c.ransomwarePaymentPolicy.summary}
                    </Detail>
                    <Detail label="Data localization" status={c.dataLocalization.status} pending={c.dataLocalization.pending} sources={c.dataLocalization.sources}>
                      {c.dataLocalization.summary}
                    </Detail>
                    <Detail label="Budapest Convention" status={c.budapestConvention.status} sources={c.budapestConvention.sources}>
                      {c.budapestConvention.status === "ratified"
                        ? `Ratified/acceded ${c.budapestConvention.year}.`
                        : "Not a signatory."}
                    </Detail>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: T.inkSoft, marginTop: 16, lineHeight: 1.6 }}>
          Methodology: entries cite laws, regulators and government pages wherever possible. Amber ⚑ flags mark changes
          that are announced or passed but not yet in force. Informational only — not legal advice.
        </p>
      </main>
    </div>
  );
}
