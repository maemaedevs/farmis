import type { FC } from "react";
import type { SvgProps } from "react-native-svg";

import Onboarding1 from "@/assets/images/svg/onboarding-1.svg";
import Onboarding2 from "@/assets/images/svg/onboarding-2.svg";
import Onboarding3 from "@/assets/images/svg/onboarding-3.svg";
import Onboarding4 from "@/assets/images/svg/onboarding-4.svg";

export type IllustrationSize = {
  widthPercent: number;
  aspectRatio: number;
};

type OnboardingSlideBase = {
  id: string;
  Illustration?: FC<SvgProps>;
  illustration?: IllustrationSize;
};

export type WelcomeSlide = OnboardingSlideBase & {
  kind: "welcome";
  title: string;
  description: string;
};

export type LanguageSlide = OnboardingSlideBase & {
  kind: "language";
  label: string;
};

export type PhoneSlide = OnboardingSlideBase & {
  kind: "phone";
  label: string;
};

export type OtpSlide = OnboardingSlideBase & {
  kind: "otp";
  phoneLabel: string;
  otpLabel: string;
  otpLength?: number;
  resendSeconds?: number;
};

export type ProfileSlide = OnboardingSlideBase & {
  kind: "profile";
  namePlaceholder?: string;
  pinCodePlaceholder?: string;
  termsLabel?: string;
  pinCodeLength?: number;
  avatarSize?: number;
};

export type GenericSlide = OnboardingSlideBase & {
  kind: "text";
  title: string;
  description: string;
};

export type OnboardingSlide =
  | WelcomeSlide
  | LanguageSlide
  | PhoneSlide
  | OtpSlide
  | ProfileSlide
  | GenericSlide;

export type LanguageOption = {
  code: string;
  label: string;
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "fil", label: "Filipino" },
  { code: "ceb", label: "Cebuano" },
  { code: "ilo", label: "Ilocano" },
  { code: "hil", label: "Hiligaynon" },
  { code: "bik", label: "Bicolano" },
];

export type OnboardingFormState = {
  language: string;
  countryCode: string;
  phoneNumber: string;
  otp: string;
  avatarUri: string | null;
  name: string;
  pinCode: string;
  acceptedTerms: boolean;
};

export type OnboardingFormActions = {
  setLanguage: (value: string) => void;
  setCountryCode: (value: string) => void;
  setPhoneNumber: (value: string) => void;
  setOtp: (value: string) => void;
  setAvatarUri: (value: string | null) => void;
  setName: (value: string) => void;
  setPinCode: (value: string) => void;
  setAcceptedTerms: (value: boolean) => void;
  goToPhoneStep: () => void;
  resendOtp: () => void;
  pickAvatar: () => void;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: "onboarding-1",
    kind: "welcome",
    title: "FARMIS",
    description:
      "The FARMIS system is intended for the Local Government Unit (LGU), specifically the Municipal Agriculture Office, to manage and organize agricultural data and services.",
    Illustration: Onboarding1,
    illustration: { widthPercent: 65, aspectRatio: 244 / 278 },
  },
  {
    id: "onboarding-2",
    kind: "language",
    label: "Choose Your Language",
    Illustration: Onboarding2,
    illustration: { widthPercent: 85, aspectRatio: 372 / 438 },
  },
  {
    id: "onboarding-3",
    kind: "phone",
    label: "Your Phone Number",
    Illustration: Onboarding3,
    illustration: { widthPercent: 100, aspectRatio: 438 / 296 },
  },
  {
    id: "onboarding-4",
    kind: "otp",
    phoneLabel: "Your Phone Number",
    otpLabel: "OTP",
    otpLength: 4,
    resendSeconds: 60,
    Illustration: Onboarding4,
    illustration: { widthPercent: 85, aspectRatio: 367 / 249 },
  },
  {
    id: "onboarding-5",
    kind: "profile",
    namePlaceholder: "Your Name",
    pinCodePlaceholder: "Pin Code",
    termsLabel: "Terms and Conditions",
    pinCodeLength: 6,
    avatarSize: 144,
  },
];
