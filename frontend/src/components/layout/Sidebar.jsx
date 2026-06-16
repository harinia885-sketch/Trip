import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../../data/mockData";

export function Sidebar({ darkMode, setDarkMode, t }) {
  return (
    <aside
      style={{
        width: "200px",
        background: t.sidebar,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflowY: "auto",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "16px 16px 20px", display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            flexShrink: 0,
          }}
        >
          ✈
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: "15px", color: "#fff" }}>
            TripMate <span style={{ color: "#818cf8" }}>AI</span>
          </div>
          <div style={{ fontSize: "10px", color: "#6b7280" }}>Smart Multi-Modal</div>
        </div>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "9px 16px",
              background: isActive ? "#2d2f50" : "transparent",
              border: "none",
              cursor: "pointer",
              color: isActive ? "#a5b4fc" : "#9ca3af",
              textDecoration: "none",
              borderLeft: isActive ? "3px solid #6366f1" : "3px solid transparent",
              fontSize: "13px",
              width: "100%",
              boxSizing: "border-box",
              transition: "all 0.15s ease",
            })}
          >
            <span style={{ fontSize: "16px" }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span
                style={{
                  fontSize: "9px",
                  background: "#4f46e5",
                  color: "#fff",
                  padding: "2px 5px",
                  borderRadius: "4px",
                  fontWeight: 700,
                }}
              >
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div
        style={{
          padding: "16px",
          borderTop: `1px solid ${t.border}`,
        }}
      >
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "none",
            border: "none",
            color: t.muted,
            cursor: "pointer",
            fontSize: "13px",
            fontFamily: "inherit",
            padding: 0,
          }}
        >
          {darkMode ? "🌙" : "☀️"} Dark Mode
        </button>

        <div
          style={{
            marginTop: "16px",
            padding: "12px",
            background: "rgba(99,102,241,0.15)",
            borderRadius: "10px",
            fontSize: "11px",
            color: "#a5b4fc",
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: "13px" }}>Travel Smarter,</div>
          <div style={{ fontWeight: 700, fontSize: "13px" }}>Safer, Greener.</div>
          <div style={{ color: "#6b7280", marginTop: "4px" }}>
            AI-Powered routes for a better tomorrow.
          </div>
        </div>
      </div>
    </aside>
  );
}