export function PlaceholderPage({ title, icon, t }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "80vh",
        gap: "16px",
        color: t.muted,
      }}
    >
      <div style={{ fontSize: "64px" }}>{icon}</div>
      <div style={{ fontSize: "22px", fontWeight: 700, color: t.text }}>{title}</div>
      <div style={{ fontSize: "14px", color: t.muted }}>
        This page is coming soon. Stay tuned!
      </div>
      <div
        style={{
          marginTop: "8px",
          padding: "8px 20px",
          background: "rgba(99,102,241,0.15)",
          borderRadius: "8px",
          color: "#818cf8",
          fontSize: "13px",
          fontWeight: 600,
        }}
      >
        🚀 Under Construction
      </div>
    </div>
  );
}