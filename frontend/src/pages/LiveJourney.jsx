import { useState, useEffect } from "react";
import { Badge }  from "../components/ui/Badge";
import { Card }   from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const STOPS = [
  { name: "Coimbatore Central",   time: "10:30 AM", status: "done",    icon: "🚉" },
  { name: "Tiruppur",             time: "11:45 AM", status: "done",    icon: "🚉" },
  { name: "Erode Junction",       time: "12:30 PM", status: "current", icon: "🚉" },
  { name: "Salem Junction",       time: "01:20 PM", status: "upcoming", icon: "🚉" },
  { name: "Jolarpettai",          time: "02:15 PM", status: "upcoming", icon: "🚉" },
  { name: "Katpadi Junction",     time: "03:00 PM", status: "upcoming", icon: "🚉" },
  { name: "Chennai Central",      time: "05:40 PM", status: "upcoming", icon: "🚉" },
  { name: "Chennai Airport Metro",time: "06:00 PM", status: "upcoming", icon: "🚇" },
  { name: "Chennai Airport",      time: "06:05 PM", status: "upcoming", icon: "✈️"  },
];

export function LiveJourney({ t }) {
  const [progress, setProgress] = useState(38);
  const [eta, setEta]           = useState("2h 45m");
  const [speed, setSpeed]       = useState(87);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpeed(80 + Math.floor(Math.random() * 20));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px", height: "100%" }}>

      {/* Left: Journey Progress */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Active Journey Banner */}
        <div style={{
          background: "linear-gradient(135deg,#1e3a5f,#1a2744)",
          borderRadius: "14px",
          padding: "20px",
          border: `1px solid #2a4a7f`,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
              <span style={{ color: "#22c55e", fontWeight: 700, fontSize: "12px" }}>LIVE TRACKING ACTIVE</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: "20px", color: "#fff" }}>Train 12601 — Coimbatore to Chennai</div>
            <div style={{ color: "#8b92b3", marginTop: "4px", fontSize: "13px" }}>Currently near Erode Junction</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "32px", fontWeight: 700, color: "#f59e0b" }}>{eta}</div>
            <div style={{ color: "#8b92b3", fontSize: "12px" }}>Remaining</div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
            <span style={{ fontWeight: 600, color: t.text }}>Journey Progress</span>
            <span style={{ color: "#6366f1", fontWeight: 700 }}>{progress}%</span>
          </div>
          <div style={{ background: t.input, borderRadius: "999px", height: "10px", overflow: "hidden" }}>
            <div style={{
              width: `${progress}%`,
              height: "100%",
              background: "linear-gradient(90deg,#6366f1,#22c55e)",
              borderRadius: "999px",
              transition: "width 0.5s ease",
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "11px", color: t.muted }}>
            <span>🏠 Coimbatore</span>
            <span>✈️ Chennai Airport</span>
          </div>
        </Card>

        {/* Live Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px" }}>
          {[
            { icon: "⚡", label: "Speed",       value: `${speed} km/h`, color: "#6366f1" },
            { icon: "📍", label: "Current",     value: "Erode Jn",     color: "#f59e0b" },
            { icon: "⏱",  label: "Delay",       value: "+12 min",      color: "#ef4444" },
            { icon: "🛤",  label: "Distance Left", value: "312 km",     color: "#22c55e" },
          ].map(s => (
            <div key={s.label} style={{
              background: t.card,
              border: `1px solid ${t.border}`,
              borderRadius: "12px",
              padding: "14px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "22px" }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "16px", color: s.color, marginTop: "4px" }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: t.muted }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Stop Timeline */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>🗺 Route Stops</div>
          {STOPS.map((stop, i) => (
            <div key={stop.name} style={{ display: "flex", gap: "14px", marginBottom: i < STOPS.length - 1 ? "0" : "0" }}>
              {/* Timeline Line */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "20px" }}>
                <div style={{
                  width: "14px", height: "14px", borderRadius: "50%", flexShrink: 0,
                  background: stop.status === "done" ? "#22c55e" : stop.status === "current" ? "#f59e0b" : t.border,
                  border: stop.status === "current" ? "3px solid #f59e0b88" : "none",
                  boxShadow: stop.status === "current" ? "0 0 10px #f59e0b88" : "none",
                  marginTop: "2px",
                }} />
                {i < STOPS.length - 1 && (
                  <div style={{
                    width: "2px", flex: 1, minHeight: "28px",
                    background: stop.status === "done" ? "#22c55e" : t.border,
                    margin: "3px 0",
                  }} />
                )}
              </div>
              {/* Stop Info */}
              <div style={{ flex: 1, paddingBottom: i < STOPS.length - 1 ? "4px" : "0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{
                    fontWeight: stop.status === "current" ? 700 : 500,
                    fontSize: "13px",
                    color: stop.status === "done" ? t.muted : stop.status === "current" ? "#f59e0b" : t.text,
                  }}>
                    {stop.icon} {stop.name}
                  </span>
                  <span style={{ fontSize: "12px", color: stop.status === "current" ? "#f59e0b" : t.muted }}>
                    {stop.time}
                  </span>
                </div>
                {stop.status === "current" && (
                  <div style={{ fontSize: "11px", color: "#f59e0b", marginTop: "2px" }}>📍 You are here</div>
                )}
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Right: Alerts + Controls */}
      <div style={{ width: "280px", display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Map Placeholder */}
        <div style={{
          height: "200px",
          background: "linear-gradient(135deg,#1a2744,#243454)",
          borderRadius: "14px",
          overflow: "hidden",
          position: "relative",
        }}>
          <svg width="100%" height="100%" viewBox="0 0 280 200">
            {[40,80,120,160].map(y => <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#ffffff08" strokeWidth="1"/>)}
            {[50,100,150,200,250].map(x => <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#ffffff08" strokeWidth="1"/>)}
            <polyline points="20,40 80,70 140,100 200,140 260,170" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="6,3"/>
            <circle cx="140" cy="100" r="10" fill="#f59e0b" stroke="#fff" strokeWidth="2"/>
            <text x="148" y="96" fill="#fff" fontSize="10" fontWeight="bold">YOU</text>
            <circle cx="20"  cy="40"  r="6" fill="#22c55e" stroke="#fff" strokeWidth="2"/>
            <circle cx="260" cy="170" r="6" fill="#ef4444" stroke="#fff" strokeWidth="2"/>
          </svg>
          <div style={{
            position: "absolute", top: 10, right: 10,
            background: "rgba(0,0,0,0.6)", borderRadius: "6px",
            padding: "3px 8px", fontSize: "11px", color: "#22c55e",
            display: "flex", alignItems: "center", gap: "4px",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }}/>
            Live
          </div>
        </div>

        {/* Alerts */}
        <Card t={t} style={{ padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px", color: t.text }}>🔔 Journey Alerts</div>
          {[
            { msg: "Train delayed by 12 mins at Erode.", color: "#ef4444", icon: "⚠️" },
            { msg: "Platform changed to 4 at Chennai Central.", color: "#f59e0b", icon: "🏷" },
            { msg: "Metro Blue Line on time.", color: "#22c55e", icon: "✅" },
          ].map((a, i) => (
            <div key={i} style={{
              display: "flex", gap: "8px", padding: "8px",
              background: a.color + "11", borderRadius: "8px",
              marginBottom: "8px", border: `1px solid ${a.color}33`,
            }}>
              <span>{a.icon}</span>
              <span style={{ fontSize: "12px", color: t.text, lineHeight: 1.4 }}>{a.msg}</span>
            </div>
          ))}
        </Card>

        {/* Controls */}
        <Card t={t} style={{ padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px", color: t.text }}>⚙️ Journey Controls</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <Button fullWidth variant="ghost">📤 Share Live Location</Button>
            <Button fullWidth variant="ghost">🔄 Reroute Journey</Button>
            <Button fullWidth variant="ghost">📞 Emergency Contact</Button>
            <Button fullWidth variant="danger">🛑 End Journey</Button>
          </div>
        </Card>

        {/* Next Step */}
        <div style={{
          background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.2))",
          border: "1px solid #6366f133",
          borderRadius: "12px",
          padding: "14px",
        }}>
          <div style={{ fontSize: "11px", color: t.muted, marginBottom: "4px" }}>NEXT STOP</div>
          <div style={{ fontWeight: 700, fontSize: "16px", color: "#a5b4fc" }}>Salem Junction</div>
          <div style={{ fontSize: "12px", color: t.muted, marginTop: "4px" }}>Arriving at 01:20 PM • 48 min away</div>
        </div>
      </div>
    </div>
  );
}