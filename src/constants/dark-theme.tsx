import { DarkTheme } from "@react-navigation/native";
import { customTheme } from "./default-theme";

const customDarkTheme: customTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#0f172a",
    blue: "#60a5fa",
    grey: "#9ca3af",
    border: "#374151",
    green: "#34d399",
    yellow: "#fbbf24",
    yellow2: "#fcd34d",
    dark: "#020617",
    dark2: "#0f172a",
    red: "#f87171",
    white: "#f9fafb",
    bgColor: "#1e293b",
    signUpButton: "#a78bfa",
    signInButton: "#60a5fa",
    icon: "#6b7280",
    loader: "#334155",
    postBorder: "#374151",
  },
};

export default customDarkTheme;
