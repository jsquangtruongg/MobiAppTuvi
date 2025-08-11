import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { Sizes } from '../constants/Sizes';

export default function Button({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  style 
}) {
  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        styles[variant],
        styles[size],
        disabled && styles.disabled,
        style
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[styles.text, styles[`${variant}Text`]]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Sizes.radiusMd,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
  // Variants
  primary: {
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  
  // Sizes
  small: {
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
  },
  medium: {
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.md,
  },
  large: {
    paddingHorizontal: Sizes.xl,
    paddingVertical: Sizes.lg,
  },
  
  // Text styles
  text: {
    fontWeight: '600',
  },
  primaryText: {
    color: Colors.white,
    fontSize: Sizes.fontMd,
  },
  secondaryText: {
    color: Colors.white,
    fontSize: Sizes.fontMd,
  },
  outlineText: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
  },
  
  disabled: {
    opacity: 0.5,
  },
});