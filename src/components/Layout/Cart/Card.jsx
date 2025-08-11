import React from "react";
import { View, StyleSheet } from "react-native";
import { Colors } from "../../../constants/Colors";
import { Sizes } from "../../../constants/Sizes";

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Sizes.radiusLg,
    padding: Sizes.lg,
    marginVertical: Sizes.sm,
    elevation: 3,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
});
