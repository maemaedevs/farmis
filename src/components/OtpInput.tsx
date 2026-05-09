import { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { Colors, FontSize, FontWeight, Radius, Spacing } from "@/constants";

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  autoFocus?: boolean;
  onComplete?: (value: string) => void;
  style?: StyleProp<ViewStyle>;
};

export function OtpInput({
  value,
  onChange,
  length = 4,
  autoFocus = false,
  onComplete,
  style,
}: OtpInputProps) {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (autoFocus) {
      const id = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(id);
    }
    inputRef.current?.blur();
  }, [autoFocus]);

  const handleChange = (next: string) => {
    const digits = next.replace(/\D/g, "").slice(0, length);
    onChange(digits);
    if (digits.length === length) {
      onComplete?.(digits);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        inputMode="numeric"
        maxLength={length}
        caretHidden
        selectionColor="transparent"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={[StyleSheet.absoluteFill, styles.hiddenInput]}
        accessibilityLabel="One-time verification code"
      />

      <View style={styles.boxes} pointerEvents="none">
        {Array.from({ length }).map((_, index) => {
          const char = value[index];
          const isCurrent = isFocused && index === value.length;
          const isFilled = char != null;

          return (
            <View
              key={index}
              style={[
                styles.box,
                isCurrent && styles.boxFocused,
                isFilled && styles.boxFilled,
              ]}
            >
              {isFilled ? (
                <Text style={styles.digit}>{char}</Text>
              ) : isCurrent ? (
                <View style={styles.cursor} />
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const BOX_SIZE = 64;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: BOX_SIZE,
  },
  hiddenInput: {
    opacity: 0.01,
    color: "transparent",
  },
  boxes: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: BOX_SIZE,
  },
  box: {
    flex: 1,
    maxWidth: BOX_SIZE,
    aspectRatio: 1,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Spacing.xs,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  boxFocused: {
    borderColor: Colors.accent,
  },
  boxFilled: {
    borderColor: "rgba(255,255,255,0.12)",
  },
  digit: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
  },
  cursor: {
    width: 2,
    height: 22,
    backgroundColor: Colors.textPrimary,
    borderRadius: 1,
  },
});
