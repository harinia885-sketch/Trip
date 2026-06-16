import { Card } from "../components/ui/Card";

const MONTHLY = [
  { month: "Jan", journeys: 3, carbon: 28, spend: 1200 },
  { month: "Feb", journeys: 5, carbon: 46, spend: 1950 },
  { month: "Mar", journeys: 4, carbon: 38, spend: 1600 },
  { month: "Apr", journeys: 7, carbon: 62, spend: 2800 },
  { month: "May", journeys: 6, carbon: 54, spend: 2350 },
];

const MODE_SPLIT = [
  { mode: "Train", pct: 45, color: "#6366f1", icon: "🚂" },
  { mode: "Metro", pct: 25, color: "#22c55e", icon: "🚇" },
  { mode: "Bus",   pct: 18, color: "#f59e0b", icon: "🚌" },
  { mode: "Auto",  pct:  8, color: "#ef4444", icon: "🚕" },
  { mode: "Walk",  pct:  4, color: "#8b5cf6", icon: "🚶" },
];

const ROUTES_TAKEN = [
  { route: "Coimbatore → Chennai Airport", count: 4, avg: "₹568" },
  { route: "Chennai → Madurai",            count: 3, avg: "₹350" },
  { route: "Coimbatore → Bangalore",       count: 2, avg: "₹580" },
  { route: "Chennai → Pondicherry",        count: 1, avg: "₹220" },
];

export function TravelInsights({ t }) {
  const maxJourneys = Math.max(...MONTHLY.map(m => m.journeys));

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px" }}>
        {[
          { icon: "🛤",  label: "Total Journeys",  value: "25",        color: "#6366f1" },
          { icon: "💰",  label: "Total Spent",      value: "₹9,900",    color: "#22c55e" },
          { icon: "🌱",  label: "CO₂ Saved",        value: "228 kg",    color: "#22c55e" },
          { icon: "⏱",  label: "Hours Travelled",  value: "186 hrs",   color: "#f59e0b" },
        ].map(s => (
          <div key={s.label} style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: "12px", padding: "16px",
            display: "flex", alignItems: "center", gap: "12px",
          }}>
            <div style={{ fontSize: "28px" }}>{s.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "20px", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: t.muted }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px" }}>

        {/* Monthly Bar Chart */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "20px", color: t.text }}>
            📊 Monthly Journey Summary
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "20px", height: "160px" }}>
            {MONTHLY.map(m => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                <div style={{ fontSize: "11px", color: "#6366f1", fontWeight: 600 }}>₹{m.spend}</div>
                <div style={{
                  width: "100%",
                  height: `${(m.journeys / maxJourneys) * 120}px`,
                  background: "linear-gradient(180deg,#6366f1,#4f46e5)",
                  borderRadius: "6px 6px 0 0",
                  minHeight: "20px",
                  position: "relative",
                  display: "flex", alignItems: "flex-start", justifyContent: "center",
                }}>
                  <span style={{ fontSize: "11px", color: "#fff", fontWeight: 700, marginTop: "4px" }}>{m.journeys}</span>
                </div>
                <div style={{ fontSize: "11px", color: t.muted }}>{m.month}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "16px", marginTop: "14px", justifyContent: "center" }}>
            <span style={{ fontSize: "11px", color: t.muted }}>■ <span style={{ color: "#6366f1" }}>Journeys</span></span>
          </div>
        </Card>

        {/* Mode Split */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>
            🚦 Transport Mode Split
          </div>
          {MODE_SPLIT.map(m => (
            <div key={m.mode} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontSize: "12px", color: t.text }}>{m.icon} {m.mode}</span>
                <span style={{ fontSize: "12px", color: m.color, fontWeight: 600 }}>{m.pct}%</span>
              </div>
              <div style={{ background: t.input, borderRadius: "999px", height: "8px", overflow: "hidden" }}>
                <div style={{ width: `${m.pct}%`, height: "100%", background: m.color, borderRadius: "999px" }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

        {/* Top Routes */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>
            📍 Most Travelled Routes
          </div>
          {ROUTES_TAKEN.map((r, i) => (
            <div key={r.route} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 0", borderBottom: i < ROUTES_TAKEN.length - 1 ? `1px solid ${t.border}` : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "28px", height: "28px", borderRadius: "8px",
                  background: "#6366f122", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 700, color: "#6366f1",
                }}>
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: t.text }}>{r.route}</div>
                  <div style={{ fontSize: "11px", color: t.muted }}>Avg fare: {r.avg}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "#6366f1" }}>{r.count}x</div>
                <div style={{ fontSize: "10px", color: t.muted }}>trips</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Carbon Report */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>
            🌿 Carbon Impact Report
          </div>
          <div style={{ textAlign: "center", padding: "10px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "4px" }}>🌳</div>
            <div style={{ fontWeight: 700, fontSize: "28px", color: "#22c55e" }}>228 kg</div>
            <div style={{ color: t.muted, fontSize: "13px" }}>CO₂ saved this year</div>
            <div style={{
              margin: "16px auto 0",
              padding: "10px 16px",
              background: "rgba(34,197,94,0.12)",
              borderRadius: "10px",
              fontSize: "13px",
              color: "#22c55e",
              maxWidth: "220px",
            }}>
              Equivalent to planting <strong>19 trees 🌱</strong>
            </div>
          </div>
          <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {MONTHLY.slice(-3).map(m => (
              <div key={m.month} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                <span style={{ color: t.muted }}>{m.month} 2025</span>
                <span style={{ color: "#22c55e", fontWeight: 600 }}>-{m.carbon} kg CO₂</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}