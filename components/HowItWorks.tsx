"use client";

import { CSSProperties } from "react";

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles: Record<string, CSSProperties> = {
  section: { padding: "60px 0", fontFamily: "'Inter', system-ui, sans-serif" },
  container: { maxWidth: 900, margin: "0 auto", textAlign: "center", padding: "0 16px" },
  sectionLabel: { fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FF9900", marginBottom: 8 },
  sectionTitle: { fontSize: 32, fontWeight: 700, color: "#111", marginBottom: 12 },
  sectionDesc: { fontSize: 15, color: "#6b7280", margin: "0 auto", maxWidth: 480 },

  // Steps row — relative so the connector line can be absolutely positioned
  stepsWrapper: { position: "relative", margin: "40px 0 0", padding: "0 16px" },
  // Line centered on 64px circles → top = 32. Starts/ends at circle centers.
  stepsConnector: {
    position: "absolute",
    top: 32,
    left: "calc(12.5% + 32px)",
    right: "calc(12.5% + 32px)",
    height: 3,
    background: "#FF9900",
    zIndex: 0,
  },
  steps: { display: "flex", gap: 0, justifyContent: "space-between", position: "relative", zIndex: 1 },
  step: { flex: "1 1 0", textAlign: "center", padding: "0 8px" },
  stepNum: {
    width: 64, height: 64, borderRadius: "50%",
    background: "#FF9900", color: "#1a1200",
    fontWeight: 700, fontSize: 22,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 14px",
    position: "relative", zIndex: 2,
    boxShadow: "0 0 0 5px #fff",
  },
  stepH: { fontSize: 14, fontWeight: 600, color: "#111", margin: "0 0 6px" },
  stepP: { fontSize: 12, color: "#6b7280", margin: 0 },

  wrap: { padding: "1.5rem 0 2rem" },

  setupVisual: { maxWidth: 900, margin: "0 auto", background: "#0f172a", borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 20px 60px rgba(0,0,0,0.35)", overflow: "hidden" },
  setupBar: { background: "#131921", borderRadius: "14px 14px 0 0", padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "none", borderLeft: "1px solid rgba(255,153,0,0.2)", borderRight: "1px solid rgba(255,153,0,0.2)", borderTop: "1px solid rgba(255,153,0,0.2)" },
  setupLeft: { display: "flex", alignItems: "center", gap: 12 },
  setupTitleText: { fontSize: 13, fontWeight: 700, color: "#fff" },
  setupLive: { display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(255,255,255,0.6)" },
  liveDot: { display: "inline-block", width: 6, height: 6, background: "#22c55e", borderRadius: "50%" },
  setupRight: { fontSize: 12, color: "rgba(255,255,255,0.6)" },
  setupBody: { background: "#fff", borderLeft: "1px solid #e5e5e5", borderRight: "1px solid #e5e5e5", borderBottom: "1px solid #e5e5e5", borderRadius: "0 0 14px 14px", padding: 20 },

  timeline: { display: "flex", flexDirection: "column", gap: 0, maxWidth: 820, margin: "0 auto", padding: "20px 18px 10px" },
  tlStep: { display: "grid", gridTemplateColumns: "48px 1fr", gap: 0, position: "relative", padding: "16px 0" },
  tlSpine: { display: "flex", flexDirection: "column", alignItems: "center" },
  tlNode: { width: 36, height: 36, borderRadius: "50%", border: "2px solid #FF9900", background: "#FF9900", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#1a1200", flexShrink: 0, zIndex: 1 },
  tlNodeLast: { background: "#1D9E75", borderColor: "#1D9E75", color: "white" },
  tlLine: { width: 2, flex: 1, background: "#FF9900", minHeight: 12 },
  tlContent: { padding: "0 0 20px 14px", maxWidth: 720 },
  tlHeader: { display: "flex", alignItems: "center", gap: 8, minHeight: 36 },
  tlTitle: { fontSize: 14, fontWeight: 600, color: "#111" },
  tlBody: { marginTop: 10 },

  screen: { background: "#ffffff", border: "0.5px solid #e5e5e5", borderRadius: 12, overflow: "hidden", maxWidth: 640, margin: "0 auto", transform: "scale(0.98)", transformOrigin: "top center" },
  screenBar: { background: "#faf9f7", borderBottom: "0.5px solid #e5e5e5", padding: "7px 12px", display: "flex", alignItems: "center", gap: 6 },
  screenDot: { width: 7, height: 7, borderRadius: "50%" },
  screenTitle: { fontSize: 11, color: "#6b7280", marginLeft: 4 },
  screenBody: { padding: 14 },

  field: { flex: 1, background: "#faf9f7", border: "0.5px solid #e5e5e5", borderRadius: 8, padding: "7px 10px" },
  fieldLabel: { fontSize: 9, color: "#6b7280", marginBottom: 3 },
  fieldVal: { fontSize: 11, fontWeight: 600, color: "#111" },

  mktChip: { flex: 1, border: "0.5px solid #e5e5e5", borderRadius: 8, padding: "8px 6px", textAlign: "center" as const, background: "#faf9f7" },
  mktStatus: { fontSize: 9, marginTop: 3, display: "inline-block", padding: "1px 6px", borderRadius: 10 },
  msLinked: { background: "#E1F5EE", color: "#085041" },
  msPending: { background: "#FAEEDA", color: "#633806" },

  alertItem: { display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: "#faf9f7", borderRadius: 8, border: "0.5px solid #e5e5e5" },
  aIcon: { width: 20, height: 20, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0 },
  aToggle: { width: 26, height: 14, borderRadius: 7, background: "#1D9E75", flexShrink: 0, position: "relative" as const },

  lm: { background: "#faf9f7", borderRadius: 8, padding: "8px 10px", border: "0.5px solid #e5e5e5" },
  feedItem: { display: "flex", alignItems: "center", gap: 7, fontSize: 11, color: "#111", padding: "5px 8px", borderRadius: 8, border: "0.5px solid #e5e5e5" },
};

// ─── Screen content components ────────────────────────────────────────────────

function ScreenStep0() {
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <div style={styles.field}><div style={styles.fieldLabel}>Business name</div><div style={styles.fieldVal}>Ravi Kumar Traders</div></div>
        <div style={styles.field}><div style={styles.fieldLabel}>PAN</div><div style={styles.fieldVal}>AABCU9603R</div></div>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <div style={styles.field}><div style={styles.fieldLabel}>GSTIN</div><div style={styles.fieldVal}>29AABCU9603R1ZX</div></div>
        <div style={styles.field}><div style={styles.fieldLabel}>WhatsApp</div><div style={styles.fieldVal}>+91 98765 43210</div></div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
        <div style={{ background: "#FF9900", color: "#1a1200", fontSize: 11, fontWeight: 500, padding: "6px 16px", borderRadius: 8 }}>Save seller</div>
      </div>
    </div>
  );
}

function ScreenStep1() {
  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <div style={styles.mktChip}>
          <svg width="72" height="22" viewBox="0 0 72 22" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: 4 }}>
            <text x="0" y="16" fontFamily="Arial,sans-serif" fontSize="15" fontWeight="700" fill="#FF9900">amazon</text>
            <path d="M4 19 Q18 24 32 19" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M30 17 L33 19 L30 21" fill="#FF9900" />
          </svg>
          <div><span style={{ ...styles.mktStatus, ...styles.msLinked }}>OAuth linked</span></div>
          <div style={{ fontSize: 9, color: "#6b7280", marginTop: 4 }}>2 accounts</div>
        </div>
        <div style={styles.mktChip}>
          <svg width="60" height="22" viewBox="0 0 60 22" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: 4 }}>
            <text x="0" y="16" fontFamily="Arial,sans-serif" fontSize="14" fontWeight="800" fill="#2874F0">Flipkart</text>
          </svg>
          <div><span style={{ ...styles.mktStatus, ...styles.msLinked }}>OAuth linked</span></div>
          <div style={{ fontSize: 9, color: "#6b7280", marginTop: 4 }}>1 account</div>
        </div>
        <div style={styles.mktChip}>
          <svg width="58" height="22" viewBox="0 0 58 22" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: 4 }}>
            <text x="0" y="16" fontFamily="Arial,sans-serif" fontSize="14" fontWeight="700" fill="#E91E8C">meesho</text>
          </svg>
          <div><span style={{ ...styles.mktStatus, ...styles.msPending }}>Not connected</span></div>
          <div style={{ fontSize: 9, color: "#FF9900", marginTop: 4 }}>Connect →</div>
        </div>
      </div>
      <div style={{ fontSize: 10, color: "#6b7280", padding: "7px 10px", background: "#faf9f7", borderRadius: 8 }}>
        No passwords stored · Revoke access anytime
      </div>
    </div>
  );
}

function ScreenStep2() {
  const alerts = [
    { icon: "!", iconBg: "#FFF3E0", iconColor: "#854F0B", text: "Low inventory", sub: "Email + WhatsApp · Daily" },
    { icon: "↩", iconBg: "#E6F1FB", iconColor: "#0C447C", text: "Return filed", sub: "WhatsApp · Instant" },
    { icon: "₹", iconBg: "#E1F5EE", iconColor: "#085041", text: "Payment settled", sub: "Email · Instant" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {alerts.map((a) => (
        <div key={a.text} style={styles.alertItem}>
          <div style={{ ...styles.aIcon, background: a.iconBg, color: a.iconColor }}>{a.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#111" }}>{a.text}</div>
            <div style={{ fontSize: 9, color: "#6b7280" }}>{a.sub}</div>
          </div>
          <div style={styles.aToggle} />
        </div>
      ))}
    </div>
  );
}

function ScreenStep3() {
  const metrics = [
    { label: "Orders today", val: "142", delta: "↑ 18%", deltaColor: "#1D9E75" },
    { label: "Settlements", val: "₹24.5k", delta: "↑ 6%", deltaColor: "#1D9E75" },
    { label: "Pending returns", val: "3", delta: "review", deltaColor: "#FF9900" },
  ];
  const feed = [
    { dot: "#FF9900", text: "SKU #A7231 — stock below 10 units", time: "2m ago" },
    { dot: "#378ADD", text: "Return #R-88412 filed · Flipkart", time: "14m ago" },
    { dot: "#1D9E75", text: "₹24,500 settlement received", time: "1h ago" },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
        {metrics.map((m) => (
          <div key={m.label} style={styles.lm}>
            <div style={{ fontSize: 9, color: "#6b7280" }}>{m.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#111", marginTop: 2 }}>{m.val}</div>
            <div style={{ fontSize: 9, color: m.deltaColor, marginTop: 1 }}>{m.delta}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 10, fontWeight: 500, color: "#6b7280", marginBottom: 6 }}>Recent alerts</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {feed.map((f, i) => (
          <div key={i} style={styles.feedItem}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: f.dot, flexShrink: 0 }} />
            {f.text}
            <span style={{ fontSize: 9, color: "#6b7280", marginLeft: "auto" }}>{f.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Step definitions ─────────────────────────────────────────────────────────

type StepDef = {
  title: string;
  screenTitle: string;
  titleExtra?: React.ReactNode;
  ScreenContent: () => JSX.Element;
};

const STEPS: StepDef[] = [
  { title: "Add your sellers", screenTitle: "New seller — onboarding", ScreenContent: ScreenStep0 },
  { title: "Connect marketplaces", screenTitle: "Marketplace connections — Ravi Kumar Traders", ScreenContent: ScreenStep1 },
  { title: "Configure alerts", screenTitle: "Alert preferences", ScreenContent: ScreenStep2 },
  {
    title: "You're live — stay ahead",
    screenTitle: "Command center · live",
    titleExtra: (
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1D9E75" }} />
        <span style={{ fontSize: 9, color: "#085041" }}>Live</span>
      </div>
    ),
    ScreenContent: ScreenStep3,
  },
];

const STEP_CARDS = [
  { num: "1", h: "Add Your Sellers", p: "Onboard sellers with their business details — GSTIN, PAN, contact info." },
  { num: "2", h: "Connect Marketplaces", p: "Link Amazon, Flipkart, or Meesho via secure OAuth. Multiple accounts per seller." },
  { num: "3", h: "Configure Alerts", p: "Choose notification types, set frequency, add email/WhatsApp recipients." },
  { num: "4", h: "Stay Ahead", p: "Receive detailed reports automatically. Monitor everything from one dashboard." },
];

// ─── ScreenWindow ─────────────────────────────────────────────────────────────

function ScreenWindow({ step }: { step: StepDef }) {
  const { ScreenContent } = step;
  return (
    <div style={styles.screen}>
      <div style={styles.screenBar}>
        <div style={{ ...styles.screenDot, background: "#E24B4A" }} />
        <div style={{ ...styles.screenDot, background: "#EF9F27" }} />
        <div style={{ ...styles.screenDot, background: "#639922" }} />
        <span style={styles.screenTitle}>{step.screenTitle}</span>
        {step.titleExtra}
      </div>
      <div style={styles.screenBody}>
        <ScreenContent />
      </div>
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function HowItWorks() {
  return (
    <section style={styles.section} id="how-it-works">
      <div style={styles.container}>
        <div style={styles.sectionLabel}>How It Works</div>
        <div style={styles.sectionTitle}>Live in under 5 minutes</div>
        <p style={styles.sectionDesc}>No coding. No complex setup. Connect and start receiving alerts immediately.</p>

        {/* Step cards with connecting orange line */}
        <div style={styles.stepsWrapper}>
          {/* Horizontal connector line — sits behind circles */}
          <div style={styles.stepsConnector} />

          <div style={styles.steps}>
            {STEP_CARDS.map((s) => (
              <div key={s.num} style={styles.step}>
                <div style={styles.stepNum}>{s.num}</div>
                <h3 style={styles.stepH}>{s.h}</h3>
                <p style={styles.stepP}>{s.p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Setup visual — all steps always visible, no interactivity */}
        <div style={styles.wrap}>
          <div style={styles.setupVisual}>
            <div style={styles.setupBar}>
              <div style={styles.setupLeft}>
                <div style={styles.setupTitleText}>Setup progress</div>
                <div style={styles.setupLive}>
                  <span style={styles.liveDot} />
                  Live
                </div>
              </div>
              <div style={styles.setupRight}>Live in ~5 min</div>
            </div>

            <div style={styles.setupBody}>
              <div style={styles.timeline}>
                {STEPS.map((step, i) => {
                  const isLast = i === STEPS.length - 1;
                  return (
                    <div key={i} style={styles.tlStep}>
                      <div style={styles.tlSpine}>
                        <div style={{ ...styles.tlNode, ...(isLast ? styles.tlNodeLast : {}) }}>
                          {isLast ? "✓" : i + 1}
                        </div>
                        {!isLast && <div style={styles.tlLine} />}
                      </div>
                      <div style={styles.tlContent}>
                        <div style={styles.tlHeader}>
                          <span style={styles.tlTitle}>{step.title}</span>
                        </div>
                        <div style={styles.tlBody}>
                          <ScreenWindow step={step} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}