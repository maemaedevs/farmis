import { StyleSheet, Text, View } from "react-native";

import { OtpInput } from "@/components/OtpInput";
import { PhoneNumberDisplay } from "@/components/PhoneNumberDisplay";
import { ResendTimer } from "@/components/ResendTimer";
import { Colors, FontSize, FontWeight, Spacing } from "@/constants";

type OtpVerificationSectionProps = {
  phoneLabel: string;
  otpLabel: string;
  countryCode: string;
  phoneNumber: string;
  otp: string;
  onChangeOtp: (value: string) => void;
  onPressEditPhone?: () => void;
  onResend?: () => void;
  isActive?: boolean;
  otpLength?: number;
  resendSeconds?: number;
};

export function OtpVerificationSection({
  phoneLabel,
  otpLabel,
  countryCode,
  phoneNumber,
  otp,
  onChangeOtp,
  onPressEditPhone,
  onResend,
  isActive = false,
  otpLength = 4,
  resendSeconds = 60,
}: OtpVerificationSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.group}>
        <Text style={styles.label}>{phoneLabel}</Text>
        <PhoneNumberDisplay
          countryCode={countryCode}
          phoneNumber={phoneNumber}
          onPressEdit={onPressEditPhone}
        />
      </View>

      <View style={styles.group}>
        <Text style={styles.label}>{otpLabel}</Text>
        <OtpInput
          value={otp}
          onChange={onChangeOtp}
          length={otpLength}
          autoFocus={isActive}
        />
        <View style={styles.timerRow}>
          <ResendTimer
            secondsTotal={resendSeconds}
            isActive={isActive}
            onResend={onResend}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: Spacing.lg,
  },
  group: {
    gap: Spacing.sm,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    marginLeft: Spacing.xs,
  },
  timerRow: {
    marginTop: Spacing.xs,
    marginLeft: Spacing.xs,
  },
});
