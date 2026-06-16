import { useState } from "react";
import { Card }   from "../components/ui/Card";
import { Badge }  from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

const BOOKINGS = [
  {
    id: "TM-2025-X7K2P", route: "Coimbatore → Chennai Airport",
    date: "24 May 2025", time: "10:30 AM", modes: ["🚕","🚂","🚇","🚶"],
    fare: 620, status: "confirmed", badge: "Recommended", carbonSaved: 12.4, points: 62,
  },
  {
    id: "TM-2025-A3RQM", route: "Coimbatore → Chennai Airport",
    date: "10 May 2025", time: "08:00 AM", modes: ["🚌","🚂","🚌","🚶"],
    fare: 430, status: "completed", badge: "Cheapest", carbonSaved: 9.8, points: 43,
  },
  {
    id: "TM-2025-B9ZLP", route: "Chennai → Madurai",
    date: "02 May 2025", time: "06:00 AM", modes: ["🚂","🚶"],
    fare: 350, status: "completed", badge: "Balanced", carbonSaved: 8.1, points: 35,
  },
  {
    id: "TM-2025-C4TYW", route: "Coimbatore → Bangalore",
    date: "20 Apr 2025", time: "09:15 AM", modes: ["🚌","🚌"],
    fare: 580, status: "cancelled", badge: "Cheapest", carbonSaved: 0, points: 0,
  },
];

const STATUS_COLOR = {
  confirmed: "#6366f1",
  completed: "#22c55e",
  cancelled:  "#ef4444",
  pending:    "#f59e0b",
};

export function Bookings({ t }) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? BOOKINGS : BOOKINGS.filter(b => b.status === filter);

  return (
    <div style={{ padding: "20px" }}>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "24px" }}>
        {[
          { icon: "🎫", label: "Total Bookings", value: "4",       color: "#6366f1" },
          { icon: "✅", label: "Completed",      value: "2",       color: "#22c55e" },
          { icon: "🌱", label: "Carbon Saved",   value: "30.3 kg", color: "#22c55e" },
          { icon: "🏅", label: "Reward Points",  value: "140 pts", color: "#f59e0b" },
        ].map(s => (
          <div key={s.label} style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: "12px", padding: "16px",
            display: "flex", alignItems: "center", gap: "12px",
          }}>
            <div style={{ fontSize: "26px" }}>{s.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "18px", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: t.muted }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {["all","confirmed","completed","cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "7px 16px", borderRadius: "8px", cursor: "pointer",
            fontFamily: "inherit", fontSize: "13px", fontWeight: 600,
            background: filter === f ? "#4f46e5" : t.card,
            color:      filter === f ? "#fff"     : t.muted,
            border: `1px solid ${filter === f ? "#4f46e5" : t.border}`,
            textTransform: "capitalize",
          }}>
            {f === "all" ? "All Bookings" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Booking Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {filtered.map(b => (
          <Card key={b.id} t={t} style={{ padding: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                  <span style={{ fontWeight: 700, fontSize: "15px", color: t.text }}>{b.route}</span>
                  <Badge color={STATUS_COLOR[b.status]}>{b.status.charAt(0).toUpperCase() + b.status.slice(1)}</Badge>
                </div>

                {/* Transport modes */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
                  {b.modes.map((m, i) => (
                    <span key={i} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ fontSize: "20px" }}>{m}</span>
                      {i < b.modes.length - 1 && <span style={{ color: t.muted }}>→</span>}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "12px", color: t.muted }}>📅 {b.date}</span>
                  <span style={{ fontSize: "12px", color: t.muted }}>🕐 {b.time}</span>
                  <span style={{ fontSize: "12px", color: "#22c55e" }}>🌱 {b.carbonSaved} kg CO₂ saved</span>
                  {b.points > 0 && <span style={{ fontSize: "12px", color: "#f59e0b" }}>🏅 +{b.points} pts</span>}
                </div>
              </div>

              {/* Right */}
              <div style={{ textAlign: "right", marginLeft: "16px" }}>
                <div style={{ fontWeight: 700, fontSize: "22px", color: "#22c55e" }}>₹{b.fare}</div>
                <div style={{ fontSize: "11px", color: t.muted, marginBottom: "10px" }}>Total Fare</div>
                <div style={{ fontSize: "11px", color: t.muted, marginBottom: "10px" }}>Ref: {b.id}</div>
                <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                  <Button size="sm" variant="ghost">📄 Details</Button>
                  {b.status === "confirmed" && <Button size="sm" variant="danger">Cancel</Button>}
                  {b.status === "completed" && <Button size="sm" variant="success">↩ Rebook</Button>}
                </div>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px", color: t.muted }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎫</div>
            <div style={{ fontWeight: 600, color: t.text }}>No bookings found</div>
          </div>
        )}
      </div>
    </div>
  );
}