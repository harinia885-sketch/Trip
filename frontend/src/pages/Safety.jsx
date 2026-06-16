import { useState } from "react";
import { Card }   from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const CONTACTS = [
  { name: "Priya (Sister)", phone: "+91 98765 43210", relation: "Sister" },
  { name: "Raj Kumar (Friend)", phone: "+91 87654 32109", relation: "Friend" },
];

const HELP_CENTERS = [
  { name: "Railway Police — Coimbatore", dist: "0.8 km", icon: "🚔" },
  { name: "Government Hospital",         dist: "1.2 km", icon: "🏥" },
  { name: "Metro Security Desk",         dist: "0.3 km", icon: "🚇" },
];

export function Safety({ t }) {
  const [sosActive, setSosActive] = useState(false);
  const [womenMode, setWomenMode] = useState(false);

  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px" }}>

      {/* Left */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* SOS Button */}
        <div style={{
          background: sosActive
            ? "linear-gradient(135deg,#dc2626,#b91c1c)"
            : "linear-gradient(135deg,#1e2235,#2a2d42)",
          border: `2px solid ${sosActive ? "#ef4444" : t.border}`,
          borderRadius: "16px", padding: "30px",
          textAlign: "center",
          boxShadow: sosActive ? "0 0 40px rgba(239,68,68,0.5)" : "none",
          transition: "all 0.3s ease",
        }}>
          <button
            onClick={() => setSosActive(!sosActive)}
            style={{
              width: "120px", height: "120px", borderRadius: "50%",
              background: sosActive ? "#fff" : "#ef4444",
              border: "none", cursor: "pointer",
              fontSize: "48px", marginBottom: "16px",
              boxShadow: sosActive ? "0 0 30px rgba(255,255,255,0.5)" : "0 0 20px rgba(239,68,68,0.5)",
              transition: "all 0.3s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              color: sosActive ? "#ef4444" : "#fff",
            }}
          >🆘</button>
          <div style={{ fontWeight: 700, fontSize: "18px", color: "#fff" }}>
            {sosActive ? "🔴 SOS ACTIVE — Help is on the way!" : "Press for Emergency SOS"}
          </div>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)", marginTop: "6px" }}>
            {sosActive ? "Alerting emergency contacts & authorities..." : "Instantly alerts your emergency contacts"}
          </div>
          {sosActive && (
            <button onClick={() => setSosActive(false)} style={{
              marginTop: "16px", padding: "8px 20px",
              background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "8px", color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: "13px",
            }}>Cancel SOS</button>
          )}
        </div>

        {/* Women Safety Mode */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "15px", color: t.text }}>👩 Women Safety Mode</div>
              <div style={{ fontSize: "12px", color: t.muted, marginTop: "4px" }}>
                Filters routes with women-only coaches, well-lit paths & safe stops
              </div>
            </div>
            <button
              onClick={() => setWomenMode(!womenMode)}
              style={{
                width: "52px", height: "28px", borderRadius: "999px",
                background: womenMode ? "#ec4899" : t.border,
                border: "none", cursor: "pointer", position: "relative", transition: "background 0.3s",
              }}
            >
              <div style={{
                width: "22px", height: "22px", borderRadius: "50%", background: "#fff",
                position: "absolute", top: "3px",
                left: womenMode ? "27px" : "3px",
                transition: "left 0.3s",
              }}/>
            </button>
          </div>
          {womenMode && (
            <div style={{
              marginTop: "12px", padding: "10px 12px",
              background: "rgba(236,72,153,0.12)", borderRadius: "8px",
              fontSize: "12px", color: "#ec4899",
            }}>
              ✅ Women Safety Mode ON — Routes now prioritise safety & women-only options
            </div>
          )}
        </Card>

        {/* Share Location */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px", color: t.text }}>📍 Share Live Location</div>
          <div style={{ fontSize: "12px", color: t.muted, marginBottom: "14px" }}>
            Share your real-time location with your emergency contacts during travel.
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <Button>📤 Share Now</Button>
            <Button variant="ghost">⏱ Share for 1 hour</Button>
          </div>
        </Card>

        {/* Nearby Help Centers */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px", color: t.text }}>🏥 Nearby Help Centers</div>
          {HELP_CENTERS.map((h, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 0", borderBottom: i < HELP_CENTERS.length - 1 ? `1px solid ${t.border}` : "none",
            }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span style={{ fontSize: "24px" }}>{h.icon}</span>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: t.text }}>{h.name}</div>
                  <div style={{ fontSize: "11px", color: t.muted }}>{h.dist} away</div>
                </div>
              </div>
              <Button size="sm" variant="ghost">Navigate</Button>
            </div>
          ))}
        </Card>
      </div>

      {/* Right: Emergency Contacts */}
      <div style={{ width: "280px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontWeight: 700, fontSize: "14px", color: t.text }}>📞 Emergency Contacts</div>

        {CONTACTS.map((c, i) => (
          <Card key={i} t={t} style={{ padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "50%",
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px", color: "#fff", fontWeight: 700,
              }}>{c.name[0]}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "13px", color: t.text }}>{c.name}</div>
                <div style={{ fontSize: "11px", color: t.muted }}>{c.relation}</div>
              </div>
            </div>
            <div style={{ fontSize: "12px", color: t.muted, marginBottom: "10px" }}>{c.phone}</div>
            <div style={{ display: "flex", gap: "8px" }}>
              <Button size="sm" fullWidth>📞 Call</Button>
              <Button size="sm" variant="ghost" fullWidth>✉️ SMS</Button>
            </div>
          </Card>
        ))}

        <Button fullWidth variant="ghost">+ Add Contact</Button>

        {/* Helplines */}
        <Card t={t} style={{ padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "12px", color: t.text }}>🆘 National Helplines</div>
          {[
            { label: "Police",           num: "100" },
            { label: "Ambulance",        num: "108" },
            { label: "Women Helpline",   num: "1091" },
            { label: "Railway Helpline", num: "139" },
          ].map(h => (
            <div key={h.label} style={{
              display: "flex", justifyContent: "space-between",
              padding: "7px 0", borderBottom: `1px solid ${t.border}`,
              fontSize: "13px",
            }}>
              <span style={{ color: t.muted }}>{h.label}</span>
              <span style={{ fontWeight: 700, color: "#ef4444" }}>{h.num}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}