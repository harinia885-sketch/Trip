export const theme = {
  colors: {
    // Brand
    primary:        "#6366f1",
    primaryLight:   "#818cf8",
    primaryDark:    "#4f46e5",
    primaryGlow:    "rgba(99,102,241,0.15)",

    // Semantic
    success:        "#22c55e",
    successBg:      "rgba(34,197,94,0.12)",
    warning:        "#f59e0b",
    warningBg:      "rgba(245,158,11,0.12)",
    danger:         "#ef4444",
    dangerBg:       "rgba(239,68,68,0.12)",
    info:           "#3b82f6",
    infoBg:         "rgba(59,130,246,0.12)",
    purple:         "#8b5cf6",
    purpleBg:       "rgba(139,92,246,0.12)",
    pink:           "#ec4899",
    pinkBg:         "rgba(236,72,153,0.12)",
    cyan:           "#06b6d4",
    cyanBg:         "rgba(6,182,212,0.12)",

    // Dark mode surfaces
    dark: {
      bg:           "#0f1117",
      sidebar:      "#13151f",
      card:         "#1a1d2e",
      cardHover:    "#1e2235",
      input:        "#1e2235",
      border:       "#2a2d42",
      borderHover:  "#3d4060",
    },

    // Light mode surfaces
    light: {
      bg:           "#f8fafc",
      sidebar:      "#1e1b4b",
      card:         "#ffffff",
      cardHover:    "#f1f5f9",
      input:        "#f1f5f9",
      border:       "#e2e8f0",
      borderHover:  "#cbd5e1",
    },

    // Text
    textPrimary:    "#e2e6f3",
    textMuted:      "#8b92b3",
    textLight:      "#ffffff",
    textDark:       "#1e293b",
  },

  gradients: {
    brand:    "linear-gradient(135deg, #6366f1, #8b5cf6)",
    sidebar:  "linear-gradient(180deg, #13151f 0%, #0f1117 100%)",
    map:      "linear-gradient(135deg, #1a2744, #243454)",
    hero:     "linear-gradient(135deg, #1e1b4b, #312e81)",
  },

  radius: {
    sm:   "6px",
    md:   "8px",
    lg:   "12px",
    xl:   "16px",
    full: "9999px",
  },

  spacing: {
    xs:  "4px",
    sm:  "8px",
    md:  "12px",
    lg:  "16px",
    xl:  "20px",
    xxl: "24px",
  },

  font: {
    family: "'Inter', 'Segoe UI', sans-serif",
    sizes: {
      xs:   "10px",
      sm:   "11px",
      base: "13px",
      md:   "14px",
      lg:   "16px",
      xl:   "18px",
      xxl:  "22px",
      hero: "28px",
    },
    weights: {
      normal:  400,
      medium:  500,
      semibold: 600,
      bold:    700,
    },
  },

  shadows: {
    card: "0 2px 12px rgba(0,0,0,0.3)",
    glow: "0 0 20px rgba(99,102,241,0.3)",
  },

  transition: "all 0.2s ease",
};

export const getTheme = (dark = true) => ({
  ...theme,
  bg:          dark ? theme.colors.dark.bg        : theme.colors.light.bg,
  sidebar:     dark ? theme.colors.dark.sidebar   : theme.colors.light.sidebar,
  card:        dark ? theme.colors.dark.card      : theme.colors.light.card,
  cardHover:   dark ? theme.colors.dark.cardHover : theme.colors.light.cardHover,
  input:       dark ? theme.colors.dark.input     : theme.colors.light.input,
  border:      dark ? theme.colors.dark.border    : theme.colors.light.border,
  text:        dark ? theme.colors.textPrimary    : theme.colors.textDark,
  muted:       dark ? theme.colors.textMuted      : "#64748b",
  isDark:      dark,
});