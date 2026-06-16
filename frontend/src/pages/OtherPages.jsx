import { useState } from "react";
import { Card }   from "../components/ui/Card";
import { Badge }  from "../components/ui/Badge";
import { Button } from "../components/ui/Button";


function Toggle({ value, onChange, t }) {
  return (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: "48px",
        height: "26px",
        borderRadius: "999px",
        background: value ? "#6366f1" : t.border,
        border: "none",
        cursor: "pointer",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "#fff",
          position: "absolute",
          top: "3px",
          left: value ? "25px" : "3px",
          transition: "left 0.3s",
        }}
      />
    </button>
  );
}

function Section({ title, children, t }) {
  return (
    <Card t={t} style={{ padding: "20px", marginBottom: "16px" }}>
      <div
        style={{
          fontWeight: 700,
          fontSize: "14px",
          marginBottom: "16px",
          color: t.text,
        }}
      >
        {title}
      </div>
      {children}
    </Card>
  );
}

function Row({ label, desc, control, t }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 0",
        borderBottom: `1px solid ${t.border}`,
      }}
    >
      <div>
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: t.text,
          }}
        >
          {label}
        </div>

        {desc && (
          <div
            style={{
              fontSize: "11px",
              color: t.muted,
            }}
          >
            {desc}
          </div>
        )}
      </div>

      {control}
    </div>
  );
}
/* ─── PROFILE ─────────────────────────────────────────────────── */
export function Profile({ t }) {
  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Avatar Card */}
        <Card t={t} style={{ padding: "24px", textAlign: "center" }}>
          <div style={{
            width: "80px", height: "80px", borderRadius: "50%",
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "36px", color: "#fff", fontWeight: 700,
            margin: "0 auto 16px",
            boxShadow: "0 0 20px rgba(99,102,241,0.4)",
          }}>K</div>
          <div style={{ fontWeight: 700, fontSize: "20px", color: t.text }}>Karthik Rajan</div>
          <div style={{ color: t.muted, fontSize: "13px", marginTop: "4px" }}>karthik@email.com • +91 98765 43210</div>
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "14px" }}>
            <Badge color="#6366f1">Premium User</Badge>
            <Badge color="#22c55e">Eco Champion 🌱</Badge>
          </div>
        </Card>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
          {[
            { icon: "🛤", label: "Journeys",     value: "25",     color: "#6366f1" },
            { icon: "🌱", label: "CO₂ Saved",    value: "228 kg", color: "#22c55e" },
            { icon: "🏅", label: "Reward Pts",   value: "140",    color: "#f59e0b" },
          ].map(s => (
            <div key={s.label} style={{
              background: t.card, border: `1px solid ${t.border}`,
              borderRadius: "12px", padding: "16px", textAlign: "center",
            }}>
              <div style={{ fontSize: "28px" }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "22px", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: t.muted }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Edit Form */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>✏️ Edit Profile</div>
          {[
            { label: "Full Name",   value: "Karthik Rajan",        type: "text"  },
            { label: "Email",       value: "karthik@email.com",    type: "email" },
            { label: "Phone",       value: "+91 98765 43210",      type: "tel"   },
            { label: "City",        value: "Coimbatore, Tamil Nadu", type: "text"},
          ].map(f => (
            <div key={f.label} style={{ marginBottom: "12px" }}>
              <label style={{ fontSize: "11px", color: t.muted, display: "block", marginBottom: "4px" }}>{f.label}</label>
              <input defaultValue={f.value} type={f.type} style={{
                width: "100%", boxSizing: "border-box",
                background: t.input, border: `1px solid ${t.border}`,
                borderRadius: "8px", padding: "9px 12px",
                color: t.text, fontSize: "13px", outline: "none", fontFamily: "inherit",
              }}/>
            </div>
          ))}
          <Button>Save Changes</Button>
        </Card>
      </div>

      {/* Right */}
      <div style={{ width: "260px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card t={t} style={{ padding: "16px" }}>
          <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "12px", color: t.text }}>🏆 Achievements</div>
          {[
            { icon: "🌱", title: "Eco Warrior",     desc: "Saved 100+ kg CO₂" },
            { icon: "⚡", title: "Speed Traveller", desc: "10 on-time journeys" },
            { icon: "💰", title: "Budget Master",   desc: "Saved ₹2000 on fares" },
          ].map(a => (
            <div key={a.title} style={{ display: "flex", gap: "10px", padding: "8px 0", borderBottom: `1px solid ${t.border}` }}>
              <span style={{ fontSize: "22px" }}>{a.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: "12px", color: t.text }}>{a.title}</div>
                <div style={{ fontSize: "11px", color: t.muted }}>{a.desc}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

/* ─── SETTINGS ────────────────────────────────────────────────── */
export function Settings({ t, darkMode, setDarkMode }) {
  const [notif,    setNotif]    = useState(true);
  const [locShare, setLocShare] = useState(false);
  const [lang,     setLang]     = useState("English");
  
  
  return (
    <div style={{ padding: "20px", maxWidth: "700px" }}>
      <Section title="🎨 Appearance" t={t}>
  <Row
    label="Dark Mode"
    desc="Switch between dark and light theme"
    t={t}
    control={
      <Toggle
        value={darkMode}
        onChange={setDarkMode}
        t={t}
      />
    }
  />
</Section>
     <Section title="🔔 Notifications" t={t}>
  <Row
    label="Push Notifications"
    desc="Journey alerts and live updates"
    t={t}
    control={
      <Toggle
        value={notif}
        onChange={setNotif}
        t={t}
      />
    }
  />

  <Row
    label="Live Location Sharing"
    desc="Share location with contacts"
    t={t}
    control={
      <Toggle
        value={locShare}
        onChange={setLocShare}
        t={t}
      />
    }
  />
</Section>

      <Section title="🛡 Privacy & Security" t={t}>
  <Row
    label="Change Password"
    desc="Update your account password"
    t={t}
    control={<Button size="sm">Change</Button>}
  />

  <Row
    label="Delete Account"
    desc="Permanently delete your data"
    t={t}
    control={<Button size="sm">Delete</Button>}
  />
</Section>

      <Section title="ℹ️ About" t={t}>
  {[
    ["App Version", "2.1.0"],
    ["Build", "Production"],
    ["Support", "support@tripmate.ai"],
  ].map(([k, v]) => (
    <Row
      key={k}
      label={k}
      t={t}
      control={
        <span style={{ fontSize: "12px", color: t.muted }}>
          {v}
        </span>
      }
    />
  ))}
</Section>
    </div>
  );
}

/* ─── REWARDS ─────────────────────────────────────────────────── */
export function Rewards({ t }) {
  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "20px" }}>
        {[
          { icon: "🏅", label: "Current Points", value: "140",    color: "#f59e0b", sub: "≈ ₹14 cashback" },
          { icon: "⭐", label: "Tier",            value: "Silver", color: "#94a3b8", sub: "Next: Gold at 500pts" },
          { icon: "🔥", label: "Streak",          value: "7 days", color: "#ef4444", sub: "Keep it going!" },
        ].map(s => (
          <div key={s.label} style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: "14px", padding: "20px", textAlign: "center",
          }}>
            <div style={{ fontSize: "36px" }}>{s.icon}</div>
            <div style={{ fontWeight: 700, fontSize: "24px", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: t.muted }}>{s.label}</div>
            <div style={{ fontSize: "11px", color: s.color, marginTop: "4px" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px", color: t.text }}>🎁 Redeem Rewards</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
        {[
          { icon: "☕", title: "Free Coffee",     pts: 50,  brand: "Café Coffee Day" },
          { icon: "🎬", title: "Movie Ticket",    pts: 100, brand: "BookMyShow" },
          { icon: "🛒", title: "₹50 Off Groceries", pts: 80, brand: "BigBasket" },
          { icon: "⛽", title: "Fuel Voucher ₹100", pts: 120, brand: "Indian Oil" },
          { icon: "🚇", title: "Free Metro Ride", pts: 30,  brand: "Chennai Metro" },
          { icon: "🍕", title: "Pizza Voucher",   pts: 90,  brand: "Domino's" },
        ].map(r => (
          <div key={r.title} style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: "12px", padding: "16px",
          }}>
            <div style={{ fontSize: "32px", marginBottom: "8px" }}>{r.icon}</div>
            <div style={{ fontWeight: 600, fontSize: "13px", color: t.text }}>{r.title}</div>
            <div style={{ fontSize: "11px", color: t.muted, marginBottom: "10px" }}>{r.brand}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700, color: "#f59e0b", fontSize: "13px" }}>{r.pts} pts</span>
              <Button size="sm">Redeem</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CARBON DASHBOARD ────────────────────────────────────────── */
export function CarbonDashboard({ t }) {
  const months = ["Jan","Feb","Mar","Apr","May"];
  const data   = [28, 46, 38, 62, 54];
  const max    = Math.max(...data);

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px" }}>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "14px" }}>
        {[
          { icon: "🌱", label: "Total CO₂ Saved",   value: "228 kg",   color: "#22c55e" },
          { icon: "🌳", label: "Trees Equivalent",   value: "19 trees", color: "#22c55e" },
          { icon: "⚡", label: "Green Trips",         value: "18 / 25",  color: "#6366f1" },
        ].map(s => (
          <div key={s.label} style={{
            background: t.card, border: `1px solid ${t.border}`,
            borderRadius: "12px", padding: "16px",
            display: "flex", alignItems: "center", gap: "12px",
          }}>
            <span style={{ fontSize: "32px" }}>{s.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: "22px", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: t.muted }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <Card t={t} style={{ padding: "20px" }}>
        <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "20px", color: t.text }}>🌿 Monthly CO₂ Savings (kg)</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "20px", height: "140px" }}>
          {months.map((m, i) => (
            <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <div style={{ fontWeight: 700, fontSize: "11px", color: "#22c55e" }}>{data[i]}</div>
              <div style={{
                width: "100%",
                height: `${(data[i] / max) * 110}px`,
                background: "linear-gradient(180deg,#22c55e,#16a34a)",
                borderRadius: "6px 6px 0 0",
                minHeight: "16px",
              }}/>
              <div style={{ fontSize: "11px", color: t.muted }}>{m}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card t={t} style={{ padding: "20px" }}>
        <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px", color: t.text }}>🏅 Carbon Badges</div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {[
            { icon: "🌱", label: "Green Starter",   earned: true  },
            { icon: "🌿", label: "Eco Commuter",    earned: true  },
            { icon: "🌳", label: "Carbon Hero",     earned: true  },
            { icon: "🌍", label: "Planet Guardian", earned: false },
          ].map(b => (
            <div key={b.label} style={{
              padding: "12px 16px", borderRadius: "10px",
              background: b.earned ? "rgba(34,197,94,0.12)" : t.input,
              border: `1px solid ${b.earned ? "#22c55e44" : t.border}`,
              textAlign: "center", opacity: b.earned ? 1 : 0.5,
            }}>
              <div style={{ fontSize: "28px" }}>{b.icon}</div>
              <div style={{ fontSize: "11px", color: b.earned ? "#22c55e" : t.muted, fontWeight: 600 }}>{b.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ─── FAVOURITES ──────────────────────────────────────────────── */
export function Favourites({ t }) {
  const FAV_ROUTES = [
    { from: "Coimbatore", to: "Chennai Airport", badge: "Recommended", fare: "₹620", time: "7h 25m" },
    { from: "Chennai",    to: "Madurai",         badge: "Cheapest",    fare: "₹350", time: "5h 40m" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px", color: t.text }}>❤️ Saved Routes</div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {FAV_ROUTES.map((r, i) => (
          <Card key={i} t={t} style={{ padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: "15px", color: t.text, marginBottom: "6px" }}>
                  {r.from} → {r.to}
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <Badge color="#6366f1">{r.badge}</Badge>
                  <span style={{ fontSize: "12px", color: t.muted }}>⏱ {r.time}</span>
                  <span style={{ fontSize: "12px", color: "#22c55e" }}>💰 {r.fare}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <Button size="sm">Book Now</Button>
                <Button size="sm" variant="danger">🗑</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ fontWeight: 700, fontSize: "15px", margin: "24px 0 16px", color: t.text }}>📍 Saved Places</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
        {[
          { icon: "🏠", label: "Home",        addr: "12, Gandhi Nagar, CBE" },
          { icon: "💼", label: "Office",      addr: "Tidel Park, Chennai" },
          { icon: "✈️", label: "Airport",     addr: "Chennai International" },
        ].map(p => (
          <Card key={p.label} t={t} style={{ padding: "14px" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{p.icon}</div>
            <div style={{ fontWeight: 600, fontSize: "13px", color: t.text }}>{p.label}</div>
            <div style={{ fontSize: "11px", color: t.muted }}>{p.addr}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─── PARKING ─────────────────────────────────────────────────── */
export function Parking({ t }) {
  const LOTS = [
    { name: "Coimbatore Jn Parking",  dist: "0.2 km", slots: 45, total: 120, fee: "₹20/hr", color: "#22c55e" },
    { name: "Gandhipuram Multi-level", dist: "0.8 km", slots: 8,  total: 200, fee: "₹30/hr", color: "#f59e0b" },
    { name: "RS Puram Mall Parking",   dist: "1.4 km", slots: 0,  total: 80,  fee: "₹25/hr", color: "#ef4444" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px", color: t.text }}>🅿️ Smart Parking Near You</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {LOTS.map((lot, i) => {
          const pct = Math.round((lot.slots / lot.total) * 100);
          return (
            <Card key={i} t={t} style={{ padding: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <span style={{ fontSize: "24px" }}>🅿️</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "14px", color: t.text }}>{lot.name}</div>
                      <div style={{ fontSize: "12px", color: t.muted }}>{lot.dist} away • {lot.fee}</div>
                    </div>
                  </div>

                  <div style={{ marginBottom: "6px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: t.muted, marginBottom: "4px" }}>
                      <span>Available slots</span>
                      <span style={{ color: lot.color, fontWeight: 600 }}>{lot.slots} / {lot.total}</span>
                    </div>
                    <div style={{ background: t.input, borderRadius: "999px", height: "8px", overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: lot.color, borderRadius: "999px" }}/>
                    </div>
                  </div>
                </div>

                <div style={{ marginLeft: "16px", textAlign: "right" }}>
                  <Badge color={lot.color}>{lot.slots === 0 ? "Full" : lot.slots < 10 ? "Almost Full" : "Available"}</Badge>
                  <div style={{ marginTop: "10px" }}>
                    {lot.slots > 0
                      ? <Button size="sm">Reserve</Button>
                      : <Button size="sm" variant="ghost">Notify Me</Button>
                    }
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* EV Charging */}
      <div style={{ fontWeight: 700, fontSize: "15px", margin: "24px 0 16px", color: t.text }}>⚡ EV Charging Stations</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
        {[
          { name: "Tidel Park EV",  plugs: "3 free", speed: "Fast 50kW",  dist: "1.2 km" },
          { name: "Airport EV Hub", plugs: "1 free", speed: "Ultra 150kW", dist: "2.5 km" },
          { name: "Mall EV Station",plugs: "0 free", speed: "Slow 7kW",    dist: "0.9 km" },
        ].map(ev => (
          <Card key={ev.name} t={t} style={{ padding: "14px" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>⚡</div>
            <div style={{ fontWeight: 600, fontSize: "13px", color: t.text }}>{ev.name}</div>
            <div style={{ fontSize: "11px", color: t.muted }}>{ev.dist} • {ev.speed}</div>
            <div style={{ fontSize: "11px", color: "#22c55e", marginTop: "4px", fontWeight: 600 }}>{ev.plugs}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
function OtherPages() {
  return <div>Other Pages</div>;
}

export default OtherPages;