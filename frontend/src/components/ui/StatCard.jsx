export function StatCard({ icon, label, value, sub, color, t }) {
  const card    = t?.card    ?? "#1a1d2e";
  const input   = t?.input   ?? "#1e2235";
  const border  = t?.border  ?? "#2a2d42";
  const muted   = t?.muted   ?? "#8b92b3";

  return (
    <div
      style={{
        background: input,
        borderRadius: "10px",
        padding: "12px 14px",
        border: `1px solid ${border}`,
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <div style={{ fontSize: "24px" }}>{icon}</div>
      <div>
        <div style={{ fontSize: "11px", color: muted }}>{label}</div>
        <div style={{ fontWeight: 700, fontSize: "16px", color }}>{value}</div>
        <div style={{ fontSize: "11px", color: muted }}>{sub}</div>
      </div>
    </div>
  );
}