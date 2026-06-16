export function Badge({ children, color = "#4f46e5", style = {} }) {
  return (
    <span
      style={{
        background: color + "22",
        color: color,
        fontSize: "11px",
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: "6px",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}