export const theme = {
  colors: {
    ink: "#0B0D10",
    charcoal: "#12151B",
    ivory: "#F7F3EA",
    paper: "#FFFCF6",
    lantern: "#D33A2C",
    lanternDeep: "#A92A22",
    jade: "#1F6F5B",
    jadeDeep: "#13473B",
    gold: "#C8A24A",
    textLight: "#F4EFE6",
    textDark: "#111318",
    mutedDark: "rgba(244,239,230,0.72)",
    mutedLight: "rgba(17,19,24,0.65)",
    borderDark: "rgba(244,239,230,0.12)",
    borderLight: "rgba(17,19,24,0.10)"
  },
  shadows: {
    warm: "0 14px 36px rgba(10, 8, 6, 0.35)",
    lift: "0 12px 28px rgba(9, 7, 5, 0.18)",
    glow: "0 0 80px rgba(211, 58, 44, 0.18)"
  },
  radii: {
    card: "12px",
    button: "10px"
  }
};

export type Theme = typeof theme;
