import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, FontSize, FontWeight } from "@/constants";

type ResendTimerProps = {
  secondsTotal?: number;
  isActive?: boolean;
  onResend?: () => void;
  label?: string;
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function ResendTimer({
  secondsTotal = 60,
  isActive = true,
  onResend,
  label = "resend",
}: ResendTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!isActive || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [isActive, secondsLeft]);

  const canResend = secondsLeft <= 0;

  const handleResend = () => {
    if (!canResend) return;
    setSecondsLeft(secondsTotal);
    onResend?.();
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handleResend}
        disabled={!canResend}
        accessibilityRole="button"
        accessibilityLabel="Resend code"
        accessibilityState={{ disabled: !canResend }}
        hitSlop={6}
      >
        {({ pressed }) => (
          <Text
            style={[
              styles.label,
              styles.underline,
              canResend && styles.labelActive,
              pressed && canResend && styles.labelPressed,
            ]}
          >
            {canResend ? label : `${label}:`}
          </Text>
        )}
      </Pressable>
      {!canResend && (
        <Text style={styles.timer}> {formatTime(secondsLeft)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
  labelActive: {
    color: Colors.textSecondary,
  },
  labelPressed: {
    opacity: 0.6,
  },
  underline: {
    textDecorationLine: "underline",
  },
  timer: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
});
