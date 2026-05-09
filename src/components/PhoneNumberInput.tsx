import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import {
  Colors,
  COUNTRY_DIAL_CODES,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
  type CountryDialCode,
} from "@/constants";

type PhoneNumberInputProps = {
  countryCode: string;
  onChangeCountryCode: (code: string) => void;
  phoneNumber: string;
  onChangePhoneNumber: (value: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
};

export function PhoneNumberInput({
  countryCode,
  onChangeCountryCode,
  phoneNumber,
  onChangePhoneNumber,
  placeholder,
  style,
}: PhoneNumberInputProps) {
  const [open, setOpen] = useState(false);

  const selected =
    COUNTRY_DIAL_CODES.find((c) => c.code === countryCode) ?? COUNTRY_DIAL_CODES[0];

  const handleSelect = (next: CountryDialCode) => {
    onChangeCountryCode(next.code);
    setOpen(false);
  };

  return (
    <>
      <View style={[styles.field, style]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Select country code, currently ${selected.name} ${selected.dialCode}`}
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen(true)}
          style={({ pressed }) => [
            styles.codeTrigger,
            pressed && styles.codeTriggerPressed,
          ]}
          hitSlop={8}
        >
          <Text style={styles.codeLabel}>{selected.dialCode}</Text>
          <Ionicons
            name="chevron-down"
            size={18}
            color={Colors.textSecondary}
          />
        </Pressable>

        <TextInput
          value={phoneNumber}
          onChangeText={onChangePhoneNumber}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          keyboardType="phone-pad"
          inputMode="tel"
          autoComplete="tel"
          textContentType="telephoneNumber"
          style={styles.input}
          accessibilityLabel="Phone number"
        />
      </View>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            {COUNTRY_DIAL_CODES.map((country) => {
              const isSelected = country.code === countryCode;
              return (
                <Pressable
                  key={country.code}
                  onPress={() => handleSelect(country)}
                  style={({ pressed }) => [
                    styles.option,
                    isSelected && styles.optionSelected,
                    pressed && styles.optionPressed,
                  ]}
                >
                  <View style={styles.optionLeft}>
                    <Text
                      style={[
                        styles.optionName,
                        isSelected && styles.optionNameSelected,
                      ]}
                      numberOfLines={1}
                    >
                      {country.name}
                    </Text>
                    <Text style={styles.optionDial}>{country.dialCode}</Text>
                  </View>
                  {isSelected && (
                    <Ionicons name="checkmark" size={20} color={Colors.accent} />
                  )}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    height: 56,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
  },
  codeTrigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingRight: Spacing.md,
    height: "100%",
  },
  codeTriggerPressed: {
    opacity: 0.7,
  },
  codeLabel: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
  },
  input: {
    flex: 1,
    height: "100%",
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  sheet: {
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.lg,
    overflow: "hidden",
    maxHeight: "75%",
  },
  option: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  optionPressed: {
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  optionSelected: {
    backgroundColor: "rgba(34,197,94,0.08)",
  },
  optionLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.lg,
    paddingRight: Spacing.md,
  },
  optionName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    flexShrink: 1,
  },
  optionNameSelected: {
    color: Colors.accent,
    fontWeight: FontWeight.semibold,
  },
  optionDial: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
});
