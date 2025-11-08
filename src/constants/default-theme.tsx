import { DefaultTheme, Theme } from "@react-navigation/native";

export type customTheme = {
  colors: {
    blue: string;
    grey: string;
    yellow: string;
    yellow2: string;
    dark: string;
    dark2: string;
    text: string;
    border: string;
    green: string;
    red: string;
    white: string;
    bgColor: string;
    signUpButton: string;
    signInButton: string;
    icon: string;
    loader: string;
    postBorder: string;
  };
} & Theme;

const customDefaultTheme: customTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    blue: "#3b82f6",
    text: "#1f2937",
    border: "#e5e7eb",
    green: "#10b981",
    grey: "#6b7280",
    red: "#ef4444",
    yellow: "#f59e0b",
    yellow2: "#fbbf24",
    dark: "#111827",
    dark2: "#1f2937",
    white: "#ffffff",
    bgColor: "#f9fafb",
    signUpButton: "#8b5cf6",
    signInButton: "#3b82f6",
    icon: "#9ca3af",
    loader: "#f3f4f6",
    postBorder: "#e5e7eb",
  },
};

export default customDefaultTheme;
