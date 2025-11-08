import { useTheme } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { customTheme } from "../constants/default-theme";

const Button = (props: {
  children: JSX.Element | JSX.Element[];
  bgColor: string;
  title: string;
  customProps: any[];
}) => {
  const { children, bgColor, title, customProps } = props;
  const { colors } = useTheme() as customTheme;

  return (
    <TouchableOpacity
      {...customProps}
      style={[styles.button, { backgroundColor: bgColor }]}
      activeOpacity={0.8}
    >
      {children}
      <Text style={[styles.buttonText, { color: colors.white }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    margin: 10,
    justifyContent: "center",
    borderRadius: 14,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: 17,
    textAlign: "center",
    marginLeft: 10,
    letterSpacing: 0.5,
  },
});

export default Button;
