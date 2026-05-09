import { StyleSheet, Text, View } from "react-native";

import { PhoneNumberInput } from "@/components/PhoneNumberInput";
import { Colors, FontSize, FontWeight, Spacing } from "@/constants";

type PhoneNumberSectionProps = {
  label: string;
  countryCode: string;
  phoneNumber: string;
  onChangeCountryCode: (code: string) => void;
  onChangePhoneNumber: (value: string) => void;
};

export function PhoneNumberSection({
  label,
  countryCode,
  phoneNumber,
  onChangeCountryCode,
  onChangePhoneNumber,
}: PhoneNumberSectionProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <PhoneNumberInput
        countryCode={countryCode}
        phoneNumber={phoneNumber}
        onChangeCountryCode={onChangeCountryCode}
        onChangePhoneNumber={onChangePhoneNumber}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: Spacing.sm,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    marginLeft: Spacing.xs,
  },
});
