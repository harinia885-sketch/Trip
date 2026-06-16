export function Button({ children, variant = "primary", size = "md", onClick, style = {}, fullWidth }) {
  const sizes = {
    sm: { padding: "5px 10px", fontSize: "11px" },
    md: { padding: "8px 16px", fontSize: "13px" },
    lg: { padding: "11px 22px", fontSize: "14px" },
  };

  const variants = {
    primary: {
      background: "#4f46e5",
      color: "#fff",
      border: "none",
    },
    ghost: {
      background: "transparent",
      color: "#8b92b3",
      border: "1px solid #2a2d42",
    },
    success: {
      background: "rgba(34,197,94,0.15)",
      color: "#22c55e",
      border: "1px solid rgba(34,197,94,0.3)",
    },
    danger: {
      background: "rgba(239,68,68,0.15)",
      color: "#ef4444",
      border: "1px solid rgba(239,68,68,0.3)",
    },
  };

  return (
    <button
      onClick={onClick}
      style={{
        ...sizes[size],
        ...variants[variant],
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: 600,
        fontFamily: "inherit",
        transition: "all 0.2s ease",
        width: fullWidth ? "100%" : "auto",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        ...style,
      }}
    >
      {children}
    </button>
  );
}