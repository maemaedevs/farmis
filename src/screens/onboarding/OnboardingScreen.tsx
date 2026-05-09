import { useCallback, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

import { PageIndicator } from "@/components/PageIndicator";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Colors, DEFAULT_COUNTRY_CODE, Spacing } from "@/constants";

import { OnboardingHeader } from "./OnboardingHeader";
import { OnboardingSlide } from "./OnboardingSlide";
import {
  LANGUAGE_OPTIONS,
  ONBOARDING_SLIDES,
  type OnboardingFormActions,
  type OnboardingFormState,
} from "./onboardingData";

type OnboardingScreenProps = {
  onFinish?: (state: OnboardingFormState) => void;
  onResendOtp?: (state: OnboardingFormState) => void;
  onPickAvatar?: () => Promise<string | null | undefined> | string | null | undefined | void;
};

const PHONE_STEP_INDEX = ONBOARDING_SLIDES.findIndex((s) => s.kind === "phone");

export function OnboardingScreen({
  onFinish,
  onResendOtp,
  onPickAvatar,
}: OnboardingScreenProps) {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  const [form, setForm] = useState<OnboardingFormState>({
    language: LANGUAGE_OPTIONS[0].code,
    countryCode: DEFAULT_COUNTRY_CODE,
    phoneNumber: "",
    otp: "",
    avatarUri: null,
    name: "",
    pinCode: "",
    acceptedTerms: false,
  });

  const goToStep = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const actions = useMemo<OnboardingFormActions>(
    () => ({
      setLanguage: (language) => setForm((prev) => ({ ...prev, language })),
      setCountryCode: (countryCode) =>
        setForm((prev) => ({ ...prev, countryCode })),
      setPhoneNumber: (phoneNumber) =>
        setForm((prev) => ({ ...prev, phoneNumber })),
      setOtp: (otp) => setForm((prev) => ({ ...prev, otp })),
      setAvatarUri: (avatarUri) =>
        setForm((prev) => ({ ...prev, avatarUri })),
      setName: (name) => setForm((prev) => ({ ...prev, name })),
      setPinCode: (pinCode) => setForm((prev) => ({ ...prev, pinCode })),
      setAcceptedTerms: (acceptedTerms) =>
        setForm((prev) => ({ ...prev, acceptedTerms })),
      goToPhoneStep: () => {
        if (PHONE_STEP_INDEX >= 0) goToStep(PHONE_STEP_INDEX);
      },
      resendOtp: () => {
        setForm((prev) => ({ ...prev, otp: "" }));
        onResendOtp?.(form);
      },
      pickAvatar: async () => {
        if (!onPickAvatar) return;
        const result = await onPickAvatar();
        if (typeof result === "string" && result.length > 0) {
          setForm((prev) => ({ ...prev, avatarUri: result }));
        }
      },
    }),
    [form, onPickAvatar, onResendOtp, goToStep],
  );

  const isLastSlide = activeIndex === ONBOARDING_SLIDES.length - 1;
  const showHeader = activeIndex > 0;
  const currentSlide = ONBOARDING_SLIDES[activeIndex];

  const handlePressNext = useCallback(() => {
    if (isLastSlide) {
      onFinish?.(form);
      return;
    }
    goToStep(activeIndex + 1);
  }, [activeIndex, form, goToStep, isLastSlide, onFinish]);

  const handlePressBack = useCallback(() => {
    if (activeIndex === 0) return;
    goToStep(activeIndex - 1);
  }, [activeIndex, goToStep]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.headerSlot}>
          {showHeader && (
            <OnboardingHeader showBack onPressBack={handlePressBack} />
          )}
        </View>

        <View style={styles.listContainer}>
          <OnboardingSlide
            slide={currentSlide}
            width={width}
            form={form}
            actions={actions}
            isActive
          />
        </View>

        <View style={styles.footer}>
          <PageIndicator count={ONBOARDING_SLIDES.length} activeIndex={activeIndex} />

          <PrimaryButton
            label={isLastSlide ? "Get Started" : "Next"}
            onPress={handlePressNext}
            style={styles.cta}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  flex: {
    flex: 1,
  },
  headerSlot: {
    height: 48,
    justifyContent: "center",
  },
  listContainer: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    gap: Spacing.xl,
  },
  cta: {
    width: "100%",
  },
});
