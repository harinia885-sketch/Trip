export function Header({ t }) {
  return (
    <header
      style={{
        background: t.card,
        borderBottom: `1px solid ${t.border}`,
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flexShrink: 0,
        flexWrap: "wrap",
      }}
    >
      {/* Route Inputs */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flex: 1,
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize: "11px", color: t.muted }}>FROM</span>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: t.input,
            borderRadius: "8px",
            padding: "6px 12px",
            fontSize: "13px",
            fontWeight: 600,
            color: t.text,
          }}
        >
          <span>📍</span> Coimbatore, Tamil Nadu
        </div>

        <button
          style={{
            background: "#4f46e5",
            border: "none",
            borderRadius: "8px",
            padding: "6px 10px",
            cursor: "pointer",
            color: "#fff",
            fontSize: "14px",
          }}
        >
          ⇄
        </button>

        <span style={{ fontSize: "11px", color: t.muted }}>TO</span>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: t.input,
            borderRadius: "8px",
            padding: "6px 12px",
            fontSize: "13px",
            fontWeight: 600,
            color: t.text,
          }}
        >
          <span>📍</span> Chennai Airport, Tamil Nadu
        </div>
      </div>

      {/* Date / Time / Passengers */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
        {[
          { icon: "📅", text: "24 May 2025, Sat" },
          { icon: "🕐", text: "10:30 AM"          },
          { icon: "👤", text: "1 Passenger ▾"     },
        ].map((item) => (
          <div
            key={item.text}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: t.input,
              borderRadius: "8px",
              padding: "6px 12px",
              fontSize: "13px",
              color: t.text,
              cursor: "pointer",
            }}
          >
            <span>{item.icon}</span> {item.text}
          </div>
        ))}
      </div>

      {/* User */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginLeft: "8px" }}>
        <span style={{ fontSize: "20px", cursor: "pointer" }}>🎙</span>
        <span style={{ fontSize: "20px", cursor: "pointer" }}>🔔</span>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            color: "#fff",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          K
        </div>
        <span style={{ fontSize: "13px", fontWeight: 600, color: t.text, whiteSpace: "nowrap" }}>
          Hi, Karthik
        </span>
      </div>
    </header>
  );
}