export const appTheme = {
  light: {
    colorScheme: {
      primary: "#4776F6",
      onPrimary: "#FFFFFF",
      secondary: "#3B78FF",
      surface: "#FFFFFF",
      onSurface: "#001636",
      onSurfaceVariant: "#979797",
      error: "#E70519",
      outline: "#C9CCD0",
    },
    scaffoldBackground: "#F3F5F8",
    divider: "rgba(0, 0, 0, 0.08)",
    disabled: "#E0E0E0",
    splash: "#3362E3",
    tabIndicator: "#7470E9",
    extensions: {
      primaryGradientStart: "#DFEFFE",
      primaryGradientEnd: "#FFFFFF",
      backgroundColor: "#F3F5F8",
      success: "#25C28A",
      warning: "#FF8A00",
      lineColor: "#C9CCD0",
    },
  },
} as const;

export type AppTheme = typeof appTheme;
