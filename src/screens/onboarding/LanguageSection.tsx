import { StyleSheet, Text, View } from "react-native";

import { Dropdown } from "@/components/Dropdown";
import { Colors, FontSize, FontWeight, Spacing } from "@/constants";

import { LANGUAGE_OPTIONS } from "./onboardingData";

type LanguageSectionProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function LanguageSection({ label, value, onChange }: LanguageSectionProps) {
  const dropdownOptions = LANGUAGE_OPTIONS.map((option) => ({
    value: option.code,
    label: option.label,
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Dropdown
        value={value}
        options={dropdownOptions}
        onChange={onChange}
        accessibilityLabel="Select language"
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
