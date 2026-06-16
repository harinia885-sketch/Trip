export function Card({ children, style = {}, onClick, active, t }) {
  const card    = t?.card    ?? "#1a1d2e";
  const border  = t?.border  ?? "#2a2d42";
  const accent  = "#4f46e5";

  return (
    <div
      onClick={onClick}
      style={{
        background: card,
        border: `1.5px solid ${active ? accent : border}`,
        borderRadius: "14px",
        padding: "16px",
        cursor: onClick ? "pointer" : "default",
        transition: "border-color 0.2s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}