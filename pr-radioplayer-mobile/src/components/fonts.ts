import { RockSalt_400Regular } from "@expo-google-fonts/rock-salt/400Regular";
import { SedgwickAveDisplay_400Regular } from "@expo-google-fonts/sedgwick-ave-display/400Regular";
import { VT323_400Regular } from "@expo-google-fonts/vt323/400Regular";
import { Platform } from "react-native";

/** Passed to useFonts in the root layout. The keys are the font family names. */
export const fontAssets = {
  PressStart2P: require("@/assets/fonts/PressStart2P-Regular.ttf"),
  RockSalt_400Regular,
  SedgwickAveDisplay_400Regular,
  VT323_400Regular,
};

export const fonts = {
  pressStart: "PressStart2P",
  vt323: "VT323_400Regular",
  rockSalt: "RockSalt_400Regular",
  sedgwick: "SedgwickAveDisplay_400Regular",
  courier: Platform.select({ android: "monospace", default: "Courier New" }),
};
