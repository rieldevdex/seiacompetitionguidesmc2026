import { useState } from "react";

const palette = {
  bg: "#0a0a0f",
  card: "#111118",
  border: "#1e1e2e",
  accent1: "#7c3aed",
  accent2: "#06b6d4",
  accent3: "#f59e0b",
  text: "#e2e8f0",
  muted: "#64748b",
  green: "#10b981",
  red: "#ef4444",
};

const styles = {
  app: {
    background: palette.bg,
    minHeight: "100vh",
    color: palette.text,
    fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
    padding: "0",
  },
  header: {
    background: `linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0f1e 100%)`,
    borderBottom: `1px solid ${palette.border}`,
    padding: "2rem 2.5rem 1.5rem",
    position: "relative",
    overflow: "hidden",
  },
  headerGlow: {
    position: "absolute",
    top: "-60px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "600px",
    height: "200px",
    background: `radial-gradient(ellipse, rgba(124,58,237,0.3) 0%, transparent 70%)`,
    pointerEvents: "none",
  },
  badge: {
    display: "inline-block",
    background: `rgba(124,58,237,0.2)`,
    border: `1px solid ${palette.accent1}`,
    borderRadius: "4px",
    padding: "2px 10px",
    fontSize: "0.65rem",
    letterSpacing: "0.15em",
    color: palette.accent1,
    marginBottom: "0.75rem",
    textTransform: "uppercase",
  },
  title: {
    fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
    fontWeight: "800",
    letterSpacing: "-0.02em",
    fontFamily: "'IBM Plex Sans', sans-serif",
    lineHeight: 1.1,
    marginBottom: "0.5rem",
  },
  subtitle: {
    color: palette.muted,
    fontSize: "0.8rem",
    letterSpacing: "0.05em",
  },
  nav: {
    display: "flex",
    gap: "0",
    padding: "0 2.5rem",
    background: palette.card,
    borderBottom: `1px solid ${palette.border}`,
    overflowX: "auto",
  },
  navBtn: (active, color) => ({
    padding: "1rem 1.5rem",
    background: "transparent",
    border: "none",
    borderBottom: active ? `2px solid ${color}` : "2px solid transparent",
    color: active ? color : palette.muted,
    cursor: "pointer",
    fontSize: "0.75rem",
    fontFamily: "'IBM Plex Mono', monospace",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontWeight: active ? "700" : "400",
    whiteSpace: "nowrap",
    transition: "all 0.2s",
  }),
  content: {
    padding: "2rem 2.5rem",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.25rem",
    marginBottom: "1.5rem",
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  card: (accent) => ({
    background: palette.card,
    border: `1px solid ${palette.border}`,
    borderRadius: "8px",
    padding: "1.5rem",
    borderLeft: `3px solid ${accent || palette.border}`,
  }),
  cardTitle: {
    fontSize: "0.7rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: palette.muted,
    marginBottom: "0.75rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  h2: {
    fontSize: "1.1rem",
    fontWeight: "700",
    fontFamily: "'IBM Plex Sans', sans-serif",
    marginBottom: "1rem",
    color: palette.text,
  },
  h3: {
    fontSize: "0.95rem",
    fontWeight: "600",
    fontFamily: "'IBM Plex Sans', sans-serif",
    marginBottom: "0.5rem",
    color: palette.text,
  },
  tag: (color) => ({
    display: "inline-block",
    background: `${color}20`,
    border: `1px solid ${color}50`,
    borderRadius: "3px",
    padding: "1px 8px",
    fontSize: "0.65rem",
    color: color,
    marginRight: "0.4rem",
    marginBottom: "0.3rem",
    fontWeight: "600",
    letterSpacing: "0.05em",
  }),
  formula: {
    background: "#0d1117",
    border: `1px solid ${palette.border}`,
    borderRadius: "6px",
    padding: "0.75rem 1rem",
    fontSize: "0.8rem",
    color: palette.accent2,
    marginBottom: "0.75rem",
    fontFamily: "'IBM Plex Mono', monospace",
    lineHeight: 1.6,
  },
  tip: {
    background: `rgba(16,185,129,0.08)`,
    border: `1px solid rgba(16,185,129,0.25)`,
    borderRadius: "6px",
    padding: "0.75rem 1rem",
    fontSize: "0.78rem",
    color: "#6ee7b7",
    marginTop: "0.75rem",
    lineHeight: 1.6,
  },
  warn: {
    background: `rgba(245,158,11,0.08)`,
    border: `1px solid rgba(245,158,11,0.25)`,
    borderRadius: "6px",
    padding: "0.75rem 1rem",
    fontSize: "0.78rem",
    color: "#fcd34d",
    marginTop: "0.75rem",
    lineHeight: 1.6,
  },
  p: {
    fontSize: "0.82rem",
    lineHeight: 1.7,
    color: "#94a3b8",
    marginBottom: "0.6rem",
  },
  li: {
    fontSize: "0.8rem",
    lineHeight: 1.7,
    color: "#94a3b8",
    marginBottom: "0.3rem",
    paddingLeft: "0.5rem",
  },
  scoreRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.6rem 0",
    borderBottom: `1px solid ${palette.border}`,
    fontSize: "0.78rem",
  },
  pill: (color) => ({
    background: `${color}25`,
    border: `1px solid ${color}`,
    borderRadius: "12px",
    padding: "2px 10px",
    fontSize: "0.65rem",
    color: color,
    fontWeight: "700",
  }),
};

// ── TABS ─────────────────────────────────────────────────────────────────────
const tabs = [
  { id: "overview", label: "📋 Overview", color: palette.accent1 },
  { id: "hospitality", label: "🏨 Hospitality", color: "#f472b6" },
  { id: "finance", label: "💰 Finance", color: palette.green },
  { id: "marketing", label: "📣 Marketing", color: palette.accent3 },
  { id: "frameworks", label: "🔧 Frameworks", color: palette.accent2 },
  { id: "scoring", label: "🏆 Scoring", color: palette.accent1 },
];

// ── OVERVIEW TAB ─────────────────────────────────────────────────────────────
function OverviewTab() {
  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={styles.h2}>Vietnam-SEIA Nationals 2026 — Quick Reference</div>
        <p style={styles.p}>
          3 clusters: <strong style={{ color: "#f472b6" }}>Hospitality</strong>, <strong style={{ color: palette.green }}>Finance</strong>, <strong style={{ color: palette.accent3 }}>Marketing</strong>. Use this guide to nail all 10 instruments across each cluster.
        </p>
      </div>

      <div style={styles.grid3}>
        {[
          { label: "Hospitality", icon: "🏨", color: "#f472b6", desc: "Brand image, trends, ethics, service personalisation, revamping structure" },
          { label: "Finance", icon: "💰", color: palette.green, desc: "Accountancy, balance sheets, capital allocation, liquidity ratios, leakages" },
          { label: "Marketing", icon: "📣", color: palette.accent3, desc: "4Ps, market segmentation, R-S-L-T-M-M-I-C model, inbound vs. outbound" },
        ].map(c => (
          <div key={c.label} style={styles.card(c.color)}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{c.icon}</div>
            <div style={{ ...styles.h3, color: c.color }}>{c.label}</div>
            <p style={styles.p}>{c.desc}</p>
          </div>
        ))}
      </div>

      <div style={styles.grid2}>
        <div style={styles.card(palette.accent1)}>
          <div style={styles.cardTitle}>⚡ Key Frameworks to Know</div>
          {["SWOT", "PEST(EL)", "SISI", "Porter's 5 Forces", "4P / 4C / 4E", "R-S-L-T-M-M-I-C", "DCMN Model"].map(f => (
            <span key={f} style={styles.tag(palette.accent1)}>{f}</span>
          ))}
          <div style={styles.tip}>💡 Systems thinking + evidence of creativity score up to 10pts each — weave frameworks together, don't use them in isolation!</div>
        </div>

        <div style={styles.card(palette.accent2)}>
          <div style={styles.cardTitle}>🧠 10 Principles of Economics (Key for Evaluation)</div>
          {[
            ["1", "People face Trade-offs"],
            ["2", "Cost = Opportunity Cost"],
            ["3", "Rational people think at the margin"],
            ["4", "People respond to incentives"],
            ["5", "Trades can make everyone better off"],
            ["6", "Markets are usually a good way to organise economic activity"],
            ["7", "Governments can sometimes improve market outcomes"],
            ["8", "A country's standard of living depends on its ability to produce goods and services"],
            ["9", "Prices rise when the government prints too much money"],
            ["10", "Short-run: Inflation ↔ Unemployment trade-off"],
          ].map(([n, t]) => (
            <div key={n} style={{ ...styles.scoreRow, borderColor: "#1e2a3a" }}>
              <span style={{ color: palette.accent2, fontWeight: "700", minWidth: "24px" }}>#{n}</span>
              <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>{t}</span>
            </div>
          ))}
          <div style={styles.tip}>Use principles 1, 2, 3, 4, 10 (bolded in your notes) as evaluation anchors!</div>
        </div>
      </div>

      <div style={styles.card(palette.accent3)}>
        <div style={styles.cardTitle}>🎯 Competition Mindset</div>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {[
            ["Avoid", "Pitching for personal gain — judges notice self-interest"],
            ["Do", "Convey ideas clearly — your coach is impressed by this"],
            ["Do", "Networking while there — future colleagues!"],
            ["Avoid", "Worrying about Spring's judge bias — Nats will be stricter & fairer"],
            ["Do", "Aim for high performance but treat it as experience if needed"],
          ].map(([type, tip], i) => (
            <div key={i} style={{
              background: type === "Do" ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
              border: `1px solid ${type === "Do" ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
              borderRadius: "6px",
              padding: "0.6rem 1rem",
              fontSize: "0.75rem",
              flex: "1 1 200px",
            }}>
              <span style={{ color: type === "Do" ? palette.green : palette.red, fontWeight: "700" }}>{type}: </span>
              <span style={{ color: "#94a3b8" }}>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── HOSPITALITY TAB ──────────────────────────────────────────────────────────
function HospitalityTab() {
  return (
    <div>
      <div style={styles.h2}>🏨 Hospitality Cluster</div>
      <div style={styles.grid2}>
        <div style={styles.card("#f472b6")}>
          <div style={styles.cardTitle}>🎯 Core Focus Areas</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Nature & structure of hospitality industry",
              "Brand image reinforcement strategies",
              "Ethical operations & emphasis on personalisation",
              "Technology adoption & business revamp",
              "Trend analysis from case studies",
              "Annual performance interpretation",
            ].map((item, i) => (
              <li key={i} style={{ ...styles.li, display: "flex", gap: "0.5rem" }}>
                <span style={{ color: "#f472b6" }}>→</span> {item}
              </li>
            ))}
          </ul>
        </div>

        <div style={styles.card("#e879f9")}>
          <div style={styles.cardTitle}>💡 Brand Image Framework</div>
          <div style={styles.h3}>How to bolster brand image:</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Consistent service quality standards",
              "Personalization at every guest touchpoint",
              "Ethical operations (fair labour, sustainability)",
              "Technology: AI concierge, app-based check-in",
              "Community partnerships & CSR programs",
              "Staff training & empowerment",
            ].map((item, i) => (
              <li key={i} style={{ ...styles.li, display: "flex", gap: "0.5rem" }}>
                <span style={{ color: "#e879f9" }}>✦</span> {item}
              </li>
            ))}
          </ul>
          <div style={styles.tip}>📌 Always link brand decisions back to long-term financial impact (Instrument 3 asks this explicitly)</div>
        </div>
      </div>

      <div style={styles.card("#f472b6")}>
        <div style={styles.cardTitle}>🔄 The Very Long Run vs Long Run — Hospitality Context</div>
        <div style={styles.grid3}>
          {[
            { label: "Short Run", desc: "1 factor variable (e.g. labour). Quick fixes: hire more staff, adjust pricing.", color: palette.red },
            { label: "Long Run", desc: "All factors of production variable. E.g. open new hotel branches, restructure departments.", color: palette.accent3 },
            { label: "Very Long Run", desc: "All factors variable + technology/structural change. E.g. AI integration, full digital transformation.", color: palette.green },
          ].map(r => (
            <div key={r.label} style={{ padding: "1rem", background: `${r.color}10`, borderRadius: "6px", border: `1px solid ${r.color}30` }}>
              <div style={{ color: r.color, fontWeight: "700", fontSize: "0.8rem", marginBottom: "0.5rem" }}>{r.label}</div>
              <p style={{ ...styles.p, marginBottom: 0 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.card("#f472b6")}>
          <div style={styles.cardTitle}>⚙️ Instrument 4 — Intrinsic Functions</div>
          <div style={styles.h3}>Ethics, Personalisation, Emphasis</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Ethics → Staff welfare, fair pricing, sustainability pledge",
              "Personalisation → Loyalty programs, preference data, VIP tiers",
              "Emphasis → USP clarity, consistent messaging, visual identity",
              "Revampation → Redesign service flow, update SOPs",
            ].map((item, i) => (
              <li key={i} style={{ ...styles.li, display: "flex", gap: "0.5rem" }}>
                <span style={{ color: "#f472b6" }}>◆</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div style={styles.card("#e879f9")}>
          <div style={styles.cardTitle}>💻 Instrument 5 — Technology & Implementation</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Smart room tech (IoT, automation)",
              "CRM systems for guest personalisation",
              "Mobile check-in / contactless payments",
              "AI-driven demand forecasting for pricing",
              "Sustainability tech (energy management)",
              "Persuade mgmt with ROI projections",
            ].map((item, i) => (
              <li key={i} style={{ ...styles.li, display: "flex", gap: "0.5rem" }}>
                <span style={{ color: "#e879f9" }}>→</span> {item}
              </li>
            ))}
          </ul>
          <div style={styles.warn}>⚠️ Always show cost-benefit when recommending tech — judges will ask how you justify the capital injection</div>
        </div>
      </div>
    </div>
  );
}

// ── FINANCE TAB ──────────────────────────────────────────────────────────────
function FinanceTab() {
  const [showFormulas, setShowFormulas] = useState(true);
  return (
    <div>
      <div style={styles.h2}>💰 Finance Cluster</div>
      <p style={styles.p}>Focus: Accountancy, capital allocation, liquidity management, leakages & injections.</p>

      <div style={styles.card(palette.green)}>
        <div style={styles.cardTitle}>📊 Balance Sheet Quick Reference</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          {[
            { label: "Assets", color: palette.green, items: ["Cash / Cash Equivalents", "Account Receivables", "Inventory", "Prepaid Expenses", "Machinery", "Long-term Investments", "Fixed Assets (Tangible/Intangible)"] },
            { label: "Liabilities", color: palette.red, items: ["Long-term Debt", "Interest Payables", "Account Payables", "Dividends Payables", "Bonds", "Deferred Tax Liability"] },
            { label: "Equity", color: palette.accent2, items: ["Retained Earnings", "Equity", "Premiums"] },
          ].map(col => (
            <div key={col.label}>
              <div style={{ color: col.color, fontWeight: "700", fontSize: "0.8rem", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>{col.label}</div>
              {col.items.map((item, i) => (
                <div key={i} style={{ fontSize: "0.72rem", color: "#94a3b8", padding: "3px 0", borderBottom: "1px solid #1a1a2a" }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={styles.formula}>Assets = Liabilities + (Owner's) Equity</div>
      </div>

      <div style={{ marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={styles.h2}>Core Formulas</div>
        <button onClick={() => setShowFormulas(!showFormulas)} style={{ background: `${palette.green}20`, border: `1px solid ${palette.green}`, borderRadius: "4px", padding: "4px 12px", color: palette.green, cursor: "pointer", fontSize: "0.72rem" }}>
          {showFormulas ? "Collapse" : "Expand"} ▾
        </button>
      </div>

      {showFormulas && (
        <div style={styles.grid2}>
          {[
            {
              title: "AR Turnover Ratio",
              formula: "Net Credit Sales / Average AR\nAverage AR = (Beginning AR + Ending AR) / 2",
              meaning: "Higher ratio = faster collection of unpaid receivables. Better cash flow.",
              color: palette.green,
            },
            {
              title: "Days Sales Outstanding (DSO)",
              formula: "(Average AR / Net Credit Sales) × 365\nOR: 365 / AR Turnover",
              meaning: "Lower DSO = faster collections = better liquidity. Inversely linked to AR Ratio.",
              color: palette.accent2,
            },
            {
              title: "Current Ratio",
              formula: "Current Assets / Current Liabilities",
              meaning: "Measures ability to pay short-term debts. >1 is healthy.",
              color: palette.accent1,
            },
            {
              title: "Acid Test (Quick) Ratio",
              formula: "(Current Assets − Inventory) / Current Liabilities",
              meaning: "Stricter liquidity measure — excludes illiquid inventory.",
              color: palette.accent3,
            },
            {
              title: "Cash Conversion Cycle (CCC)",
              formula: "CCC = DSO + DIO − DPO\nDSO: Days Sales Outstanding\nDIO: Days Inventory Outstanding\nDPO: Days Payables Outstanding",
              meaning: "How fast can the business convert inventory into cash? Lower CCC = more efficient.",
              color: palette.green,
            },
            {
              title: "OCF Ratio",
              formula: "Operating Cash Flow / Current Liabilities",
              meaning: "Ability to pay current liabilities from core business operations (not financing).",
              color: "#f472b6",
            },
          ].map(f => (
            <div key={f.title} style={styles.card(f.color)}>
              <div style={{ color: f.color, fontWeight: "700", fontSize: "0.8rem", marginBottom: "0.5rem" }}>{f.title}</div>
              <div style={styles.formula}>{f.formula}</div>
              <p style={{ ...styles.p, marginBottom: 0, fontSize: "0.75rem" }}>→ {f.meaning}</p>
            </div>
          ))}
        </div>
      )}

      <div style={styles.grid2}>
        <div style={styles.card(palette.green)}>
          <div style={styles.cardTitle}>📋 Budget Types</div>
          {[
            ["Incremental", "Last year's actuals ± percentage"],
            ["Activity-Based", "Top-down: inputs needed to hit output targets"],
            ["Value Proposition", "Justify every spend: Is this budget effective?"],
            ["Zero-Based", "Every expense must be re-justified from scratch"],
            ["Imposed", "Top-down executives set targets, managers follow"],
            ["Negotiative", "Hybrid top-down + bottom-up shared responsibility"],
            ["Participative", "Bottom-up: employees recommend targets upward"],
          ].map(([name, def]) => (
            <div key={name} style={styles.scoreRow}>
              <span style={{ color: palette.green, fontWeight: "700", minWidth: "140px", fontSize: "0.75rem" }}>{name}</span>
              <span style={{ color: "#64748b", fontSize: "0.72rem" }}>{def}</span>
            </div>
          ))}
        </div>
        <div style={styles.card("#10b98150")}>
          <div style={styles.cardTitle}>💡 Capital Allocation Tips</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {[
              "Identify injections (investments, exports, govt spending) vs leakages (savings, imports, tax)",
              "Show judges you understand how reallocation affects liquidity",
              "Zero-Based Budgeting is your secret weapon — justify every line",
              "Tie budget decisions to AR Ratio / DSO improvements",
              "Persuade management using OCF Ratio to show operational health",
              "CCC improvement = competitive advantage narrative",
            ].map((item, i) => (
              <li key={i} style={{ ...styles.li, display: "flex", gap: "0.5rem", marginBottom: "0.6rem" }}>
                <span style={{ color: palette.green, minWidth: "16px" }}>✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ── MARKETING TAB ─────────────────────────────────────────────────────────────
function MarketingTab() {
  return (
    <div>
      <div style={styles.h2}>📣 Marketing Cluster</div>
      <p style={styles.p}>Goal: Data-driven strategies targeting the right audience through the right channels, aligned with business objectives.</p>

      <div style={styles.card(palette.accent3)}>
        <div style={styles.cardTitle}>🗺️ R-S-L-T-M-M-I-C Strategy Model</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
          {[
            ["R", "Research", "Demographics, tastes, offerings, skillsets"],
            ["S", "Segmentation", "Which consumer group? (Income, age, psychographic)"],
            ["L", "Positioning", "Where do we stand in the market?"],
            ["T", "Targeting", "Define your exact target group"],
            ["M", "Marketing Mix", "Apply the 4Ps strategically"],
            ["M", "Implementation", "How will you execute the plan?"],
            ["I", "Control", "Risk mitigation & loss prevention"],
            ["C", "Control (Check)", "Feedback loops & KPI tracking"],
          ].map(([letter, name, desc], i) => (
            <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", flex: "1 1 220px", background: `rgba(245,158,11,0.06)`, border: `1px solid rgba(245,158,11,0.2)`, borderRadius: "6px", padding: "0.75rem" }}>
              <div style={{ background: palette.accent3, color: "#000", fontWeight: "800", width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", flexShrink: 0 }}>{letter}</div>
              <div>
                <div style={{ color: palette.accent3, fontWeight: "700", fontSize: "0.78rem" }}>{name}</div>
                <div style={{ color: "#64748b", fontSize: "0.7rem" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.card(palette.accent3)}>
          <div style={styles.cardTitle}>🎯 4P ↔ 4C ↔ 4E Model</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem" }}>
            <thead>
              <tr>
                {["4P (Business)", "4C (Customer)", "4E (Experience)"].map(h => (
                  <th key={h} style={{ textAlign: "left", color: palette.accent3, padding: "4px 6px", borderBottom: `1px solid ${palette.border}`, fontSize: "0.65rem", letterSpacing: "0.08em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Price", "Customer Cost", "Exchange"],
                ["Product", "Customer Solution", "Experience"],
                ["Promotion", "Communication", "Evangelism"],
                ["Place", "Convenience", "Every Place"],
              ].map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ padding: "6px", color: j === 0 ? "#f59e0b" : "#94a3b8", borderBottom: `1px solid #1a1a2a` }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={styles.card("#fbbf24")}>
          <div style={styles.cardTitle}>❓ 5W 1H + RTA Framework</div>
          <div style={{ marginBottom: "0.75rem" }}>
            {["Who", "What", "Why", "When", "Where", "How"].map(w => (
              <span key={w} style={styles.tag(palette.accent3)}>{w}</span>
            ))}
          </div>
          <div style={styles.h3}>Reason-To Framework:</div>
          {[
            ["RTA", "Reason to Attend", "Why should consumers be interested?"],
            ["RTB", "Reason to Buy", "Why should consumers pay for it?"],
            ["RTB₂", "Reason to Believe", "Why should consumers trust our ads?"],
            ["RTS", "Reason to Share", "Why will consumers tell others?"],
            ["RTR", "Reason to Return", "Why will consumers come back?"],
          ].map(([code, name, q]) => (
            <div key={code} style={{ ...styles.scoreRow, flexDirection: "column", alignItems: "flex-start", gap: "2px" }}>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <span style={styles.tag(palette.accent3)}>{code}</span>
                <span style={{ color: palette.text, fontWeight: "600", fontSize: "0.78rem" }}>{name}</span>
              </div>
              <span style={{ color: "#64748b", fontSize: "0.72rem", paddingLeft: "4px" }}>{q}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.grid2}>
        <div style={styles.card("#ef444420")}>
          <div style={styles.cardTitle}>🚫 Interruption (Outbound) Marketing</div>
          {["Search Spam", "Paid/Rented Email Lists", "TV / Radio / Print Ads", "Pop-ups & Pop-unders", "Contextual Ads (Cookies)", "Interstitial Pages", "Banner & Display Ads", "Paid App Reviews", "Video Ads"].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", color: "#94a3b8", padding: "3px 0" }}>
              <span style={{ color: palette.red }}>✗</span> {item}
            </div>
          ))}
        </div>
        <div style={styles.card(`${palette.green}30`)}>
          <div style={styles.cardTitle}>✅ Inbound Marketing (Preferred)</div>
          {["SEO & PPG", "Opt-in Email Lists", "Supporting / Sponsoring Events", "PR & Press Relations", "Influencer Outreach", "Reviews & Blogs", "Evangelism / Word of Mouth", "Content Creation", "Organic App Store Visibility", "Community Building"].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", color: "#94a3b8", padding: "3px 0" }}>
              <span style={{ color: palette.green }}>✓</span> {item}
            </div>
          ))}
        </div>
      </div>

      <div style={styles.tip}>
        🎯 Marketing cluster tip: Judges assess effectiveness of market analysis, creativity, and alignment with business objectives. Tie every marketing decision back to measurable outcomes (Marginal Propensity to Consume, market share targets, conversion rates).
      </div>
    </div>
  );
}

// ── FRAMEWORKS TAB ─────────────────────────────────────────────────────────────
function FrameworksTab() {
  const [active, setActive] = useState("swot");
  const frameworks = {
    swot: {
      label: "SWOT",
      color: palette.accent1,
      content: [
        { letter: "S", name: "Strengths", color: palette.green, desc: "Existential strengths the business has achieved. Internal, positive factors." },
        { letter: "W", name: "Weaknesses", color: palette.red, desc: "Structural deficits. Internal, negative factors holding the business back." },
        { letter: "O", name: "Opportunities", color: palette.accent2, desc: "External trends or solutions with potential positive outcomes. Market gaps." },
        { letter: "T", name: "Threats", color: palette.accent3, desc: "External risks imposed on the business. Competitive, regulatory, economic threats." },
      ],
    },
    pestel: {
      label: "PEST(EL)",
      color: palette.accent2,
      content: [
        { letter: "P", name: "Political", color: "#a78bfa", desc: "Political issues, regulations, government policy, trade restrictions." },
        { letter: "E", name: "Economic", color: palette.green, desc: "Elasticity, MPC, Interest Rates, Taxation, Inflation, Quotas, Exchange Rates." },
        { letter: "S", name: "Social", color: "#f472b6", desc: "Tastes, fashion, cultural changes, demographics, consumer attitudes." },
        { letter: "T", name: "Technological", color: palette.accent2, desc: "Machinery, automation, digital infrastructure, AI/tech adoption. (Very long run trigger)" },
        { letter: "E", name: "Environmental", color: palette.green, desc: "Production's environmental impact, sustainability, eco-regulations." },
        { letter: "L", name: "Legal", color: palette.accent3, desc: "Employment law, consumer rights, IP, health & safety compliance." },
      ],
    },
    sisi: {
      label: "SISI",
      color: "#f472b6",
      content: [
        { letter: "S", name: "Situation", color: palette.accent2, desc: "Identify the situation from the business's standpoint. What events are impacting them?" },
        { letter: "I", name: "Issue", color: palette.red, desc: "How do the situations create new issues the business must address?" },
        { letter: "S", name: "Strategy", color: palette.accent1, desc: "What strategies counteract the issues? How does your strategy undermine them?" },
        { letter: "I", name: "Impact", color: palette.green, desc: "What impacts do your solutions generate? Short-term vs long-term outcomes." },
      ],
    },
    porter: {
      label: "Porter's 5",
      color: palette.accent3,
      content: [
        { letter: "B↑S", name: "Bargaining Power of Suppliers", color: "#fb923c", desc: "Number of suppliers, uniqueness of product, switching costs, forward integration, industry nature." },
        { letter: "B↑B", name: "Bargaining Power of Buyers", color: "#fbbf24", desc: "Number of buyers, price elasticity, consumer information. Aim for high MPC & Marginal Utility." },
        { letter: "NE", name: "Threat of New Entrants", color: palette.red, desc: "Economies of scale, product differentiation, control over distribution channels." },
        { letter: "CR", name: "Intensity of Competitive Rivalry", color: palette.accent1, desc: "Substitutes vs. complements, industry growth rate, exit barriers." },
        { letter: "TS", name: "Threat of Substitutes", color: "#94a3b8", desc: "How easily can consumers switch to alternatives? Price-performance of substitutes." },
      ],
    },
  };

  const f = frameworks[active];
  return (
    <div>
      <div style={styles.h2}>🔧 Business Frameworks</div>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {Object.entries(frameworks).map(([key, fw]) => (
          <button key={key} onClick={() => setActive(key)} style={{
            padding: "0.5rem 1.25rem",
            borderRadius: "6px",
            border: `1px solid ${active === key ? fw.color : palette.border}`,
            background: active === key ? `${fw.color}20` : "transparent",
            color: active === key ? fw.color : palette.muted,
            cursor: "pointer",
            fontSize: "0.75rem",
            fontFamily: "'IBM Plex Mono', monospace",
            fontWeight: active === key ? "700" : "400",
            transition: "all 0.2s",
          }}>{fw.label}</button>
        ))}
      </div>

      <div style={styles.grid2}>
        {f.content.map((item, i) => (
          <div key={i} style={styles.card(item.color)}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{ background: item.color, color: "#000", fontWeight: "800", minWidth: "40px", height: "40px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", flexShrink: 0 }}>{item.letter}</div>
              <div>
                <div style={{ color: item.color, fontWeight: "700", fontSize: "0.85rem", marginBottom: "0.4rem" }}>{item.name}</div>
                <p style={{ ...styles.p, marginBottom: 0, fontSize: "0.78rem" }}>{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {active === "porter" && (
        <div style={styles.warn}>
          ⚠️ Porter's 5 Forces tip from your notes: Use only if you have good time management. It's complex — set up a spider/radar diagram rating each force 0–5 (5 = No threat, 0 = High threat) for visual impact.
        </div>
      )}

      <div style={styles.card(palette.accent2)}>
        <div style={styles.cardTitle}>📚 Key Economic Vocab</div>
        <div style={styles.grid3}>
          {[
            ["Marginal Propensity to Consume", "% of income a consumer willingly spends on a good (vs saving)"],
            ["Marginal Utility", "Additional satisfaction from consuming 1 more unit of a good"],
            ["Utilitarianism", "How functional / useful a good is to the consumer"],
            ["Law of Diminishing Marginal Utility", "The more you consume, the less additional satisfaction you get"],
            ["Injections", "Investments, exports, govt spending — money entering the circular flow"],
            ["Leakages", "Savings, imports, taxation — money leaving the circular flow"],
          ].map(([term, def]) => (
            <div key={term} style={{ background: "#0a0f1a", border: `1px solid #1a2a3a`, borderRadius: "6px", padding: "0.75rem" }}>
              <div style={{ color: palette.accent2, fontWeight: "700", fontSize: "0.75rem", marginBottom: "0.3rem" }}>{term}</div>
              <p style={{ ...styles.p, marginBottom: 0, fontSize: "0.72rem" }}>{def}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SCORING TAB ───────────────────────────────────────────────────────────────
function ScoringTab() {
  const instruments = [
    { n: 1, label: "Understand the Nature of the Cluster", pts: "0–11", tips: ["Define the cluster's core purpose", "For Finance: capital allocation; for Hospitality: brand & service; for Marketing: consumer need identification"] },
    { n: 2, label: "Trends & Business Situation", pts: "0–11", tips: ["Use PEST(EL) for trend analysis", "Explain annual performance using AR Ratio / DSO for Finance", "Current business situation: SISI model works here"] },
    { n: 3, label: "Brand Image / Financial Impact", pts: "0–11", tips: ["Hospitality: How to reinforce brand via ethics, personalisation", "Finance: How financial decisions impact business long-term", "Always tie strategy to multi-year impact"] },
    { n: 4, label: "Intrinsic Functions", pts: "0–11", tips: ["Hospitality: Ethics, personalisation, emphasis", "Finance: Resource allocation, injections vs. leakages", "Be specific — name actual mechanisms"] },
    { n: 5, label: "Additional Implementation", pts: "0–11", tips: ["Technology adoption (Very Long Run thinking)", "Business structure revamp", "Persuade management with data (ROI, ratios)"] },
    { n: 6, label: "Systems Thinking & Effective Reasoning", pts: "0–10", tips: ["Connect decisions across departments", "Show cause-effect chains (if X → then Y → then Z)", "Use Porter's 5 Forces here if time allows"] },
    { n: 7, label: "Informed Judgements & Problem Solving", pts: "0–10", tips: ["Reference the 10 Principles of Economics", "Show trade-off analysis (Principle 1, 2, 3)", "Prioritise solutions by impact vs. cost"] },
    { n: 8, label: "Creativity", pts: "0–10", tips: ["Unexpected but logical solutions score highest", "Bring in cross-cluster ideas (finance x marketing synergy)", "Visual presentations, novel frameworks"] },
    { n: 9, label: "Communication & Collaboration", pts: "0–7", tips: ["Clear idea conveyance (your coach's strength!)", "Everyone should speak — show collaboration", "Structured delivery: SISI or SWOT as backbone"] },
    { n: 10, label: "Overall Impression & Q&A", pts: "0–8", tips: ["First & last impression matter most", "Prepare for follow-up questions on ratios and budgets", "Stay calm, use frameworks to buy thinking time"] },
  ];

  return (
    <div>
      <div style={styles.h2}>🏆 Scoring — All 10 Instruments</div>
      <div style={{ ...styles.formula, marginBottom: "1.5rem" }}>
        Total: {instruments.reduce((s, i) => s + parseInt(i.pts.split("–")[1]), 0)} points | Instruments 1–5: 11pts each | Instruments 6–8: 10pts each | Instrument 9: 7pts | Instrument 10: 8pts
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {instruments.map(inst => {
          const maxPts = parseInt(inst.pts.split("–")[1]);
          const pct = (maxPts / 11) * 100;
          const color = maxPts === 11 ? palette.accent1 : maxPts === 10 ? palette.accent2 : maxPts === 8 ? palette.accent3 : "#94a3b8";
          return (
            <div key={inst.n} style={{ background: palette.card, border: `1px solid ${palette.border}`, borderRadius: "8px", padding: "1rem 1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                  <span style={{ ...styles.pill(color) }}>#{inst.n}</span>
                  <span style={{ color: palette.text, fontWeight: "600", fontSize: "0.82rem" }}>{inst.label}</span>
                </div>
                <span style={{ color: color, fontWeight: "800", fontSize: "0.9rem", minWidth: "50px", textAlign: "right" }}>{inst.pts}</span>
              </div>
              <div style={{ background: "#0a0a0f", borderRadius: "3px", height: "4px", marginBottom: "0.6rem" }}>
                <div style={{ background: color, height: "100%", width: `${pct}%`, borderRadius: "3px", transition: "width 0.5s" }} />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {inst.tips.map((tip, i) => (
                  <span key={i} style={{ fontSize: "0.7rem", color: "#64748b", background: "#0d0d18", border: "1px solid #1a1a2e", borderRadius: "4px", padding: "2px 8px" }}>→ {tip}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ ...styles.tip, marginTop: "1.5rem" }}>
        💎 High-value tip: Instruments 6 (Systems Thinking) and 8 (Creativity) are where most teams lose easy points. Practice linking your recommendations across clusters and departments — show you see the full picture.
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("overview");
  const renderTab = () => {
    switch (tab) {
      case "overview": return <OverviewTab />;
      case "hospitality": return <HospitalityTab />;
      case "finance": return <FinanceTab />;
      case "marketing": return <MarketingTab />;
      case "frameworks": return <FrameworksTab />;
      case "scoring": return <ScoringTab />;
      default: return null;
    }
  };

  return (
    <div style={styles.app}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <div style={styles.header}>
        <div style={styles.headerGlow} />
        <div style={styles.badge}>Vietnam-SEIA • SMC Private Module • CONFIDENTIAL</div>
        <div style={styles.title}>
          SEIA SMC<br />
          <span style={{ background: `linear-gradient(90deg, ${palette.accent1}, ${palette.accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Study Guide</span>
        </div>
        <div style={styles.subtitle}>Hospitality · Finance · Marketing · 10 Instruments · All Frameworks • lam.was.here</div>
      </div>
      <nav style={styles.nav}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={styles.navBtn(tab === t.id, t.color)}>
            {t.label}
          </button>
        ))}
      </nav>
      <div style={styles.content}>
        {renderTab()}
      </div>
    </div>
  );
}