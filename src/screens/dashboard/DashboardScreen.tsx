import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import type { ComponentType } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FlowersIcon from "@/assets/images/svg/flowers.svg";
import FruitsIcon from "@/assets/images/svg/fruits.svg";
import GrainsAndCerealsIcon from "@/assets/images/svg/grainsandcereals.svg";
import UserIcon from "@/assets/images/svg/user.svg";
import VegetablesIcon from "@/assets/images/svg/vegetables.svg";
import WelcomeBanner from "@/assets/images/svg/welcomebanner.svg";
import { Colors, FontSize, FontWeight, Radius, Spacing } from "@/constants";

type CategoryItem = {
  id: string;
  label: string;
  Icon: ComponentType<{ width?: number | string; height?: number | string }>;
};

const CATEGORIES: CategoryItem[] = [
  { id: "grains-and-cereals", label: "Grains and Cereals", Icon: GrainsAndCerealsIcon },
  { id: "fruits", label: "Fruits", Icon: FruitsIcon },
  { id: "flowers", label: "Flowers", Icon: FlowersIcon },
  { id: "vegetables", label: "Vegetables", Icon: VegetablesIcon },
];

export function DashboardScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar style="light" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>FARMIS</Text>
          <View style={styles.profileIcon}>
            <UserIcon width={40} height={40} />
          </View>
        </View>

        <LinearGradient
          colors={["#0E363E", "#019F6E", "#6AE87E"]}
          locations={[0, 0.58, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.banner}
        >
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerTitle}>Welcome farmer</Text>
            <Text style={styles.bannerSubtitle}>As a farmer you can sell your crops</Text>
          </View>
          <View style={styles.bannerForegroundWrap}>
            <WelcomeBanner width="100%" height="100%" preserveAspectRatio="xMaxYMax meet" />
          </View>
        </LinearGradient>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Category</Text>
          <Text style={styles.viewAll}>View all</Text>
        </View>

        <View style={styles.categoriesRow}>
          {CATEGORIES.map((item) => (
            <View key={item.id} style={styles.categoryCard}>
              <View style={styles.iconWrap}>
                <item.Icon width="72%" height="72%" />
              </View>
              <Text style={styles.categoryText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Farm Overview</Text>
          <Text style={styles.viewAll}>View all</Text>
        </View>

        <View style={styles.farmOverview}>
          <View style={[styles.pin, styles.pinOne]} />
          <View style={[styles.pin, styles.pinTwo]} />
          <View style={[styles.pin, styles.pinThree]} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  logo: {
    color: Colors.textPrimary,
    fontSize: 42,
    fontWeight: FontWeight.extrabold,
    letterSpacing: 0.8,
  },
  profileIcon: {
    width: 50,
    height: 50,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  banner: {
    width: "100%",
    aspectRatio: 300 / 87,
    marginBottom: Spacing.xl,
    borderRadius: 20,
    paddingHorizontal: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    overflow: "hidden",
  },
  bannerTextWrap: {
    flex: 1,
    justifyContent: "center",
  },
  bannerTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.extrabold,
    marginBottom: Spacing.xs,
  },
  bannerSubtitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xs,
    opacity: 0.95,
  },
  bannerForegroundWrap: {
    position: "absolute",
    top: -45  ,
    bottom: -35,
    right: -10,
    width: "55%",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  viewAll: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    textDecorationLine: "underline",
  },
  categoriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.xl,
  },
  categoryCard: {
    width: "23%",
    alignItems: "center",
  },
  iconWrap: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  categoryText: {
    color: Colors.textPrimary,
    textAlign: "center",
    fontSize: FontSize.xs,
    lineHeight: 15,
  },
  farmOverview: {
    height: 250,
    borderRadius: Radius.xl,
    borderWidth: 6,
    borderColor: Colors.accent,
    backgroundColor: "#2F4D45",
    position: "relative",
    overflow: "hidden",
  },
  pin: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: Radius.pill,
    backgroundColor: Colors.accent,
  },
  pinOne: {
    top: "35%",
    left: "22%",
  },
  pinTwo: {
    top: "58%",
    left: "59%",
  },
  pinThree: {
    top: "28%",
    left: "69%",
  },
});
