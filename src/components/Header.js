import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "../constants/Colors";
import { Sizes } from "../constants/Sizes";

export default function Header({
  title,
  subtitle,
  rightComponent,
  onBackPress,
  style,
}) {
  return (
    <View style={[styles.header, style]}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {rightComponent && (
        <View style={styles.rightContainer}>{rightComponent}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: Sizes.fontXl,
    fontWeight: "bold",
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
    marginTop: Sizes.xs,
  },
  rightContainer: {
    position: "absolute",
    right: Sizes.lg,
    top: Sizes.md,
  },
});
