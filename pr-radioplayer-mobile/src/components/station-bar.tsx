import { Image } from "expo-image";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useRadioState } from "@/radio/radio-provider";
import { stations, type StationId } from "@/radio/stations";

type TabInfo = { icon: number; label: string; name: string; stationId?: StationId };

function stationTab(stationId: StationId, icon: number): TabInfo {
  const { shortName, name } = stations[stationId];
  return { icon, label: shortName, name, stationId };
}

/** One entry for each screen in src/app. */
const tabs: Record<string, TabInfo> = {
  index: { icon: require("@/assets/tuner/icon.png"), label: "Tuner", name: "Tuner" },
  underground: stationTab("underground", require("@/assets/stations/underground-icon.png")),
  "project-fm": stationTab("project-fm", require("@/assets/stations/project-fm-icon.png")),
  "rugged-raw": stationTab("rugged-raw", require("@/assets/stations/rugged-raw-icon.png")),
  dogstar: stationTab("dogstar", require("@/assets/stations/dogstar-icon.png")),
};

export function StationBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { station: tunedStation, playback } = useRadioState();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]} role="tablist">
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = tabs[route.name];
        if (!tab) return null;
        const isOnAir = tunedStation.id === tab.stationId && playback === "playing";

        const handlePress = () => {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) navigateToTab(route.key);
        };

        return (
          <Pressable
            key={route.key}
            onPress={handlePress}
            style={styles.item}
            role="tab"
            aria-selected={isFocused}
            aria-label={isOnAir ? `${tab.name}, playing` : tab.name}
          >
            <View style={[styles.indicator, isFocused && styles.indicatorFocused]} />
            <Image
              source={tab.icon}
              style={[styles.icon, !isFocused && styles.dimmed]}
              contentFit="contain"
            />
            <Text
              style={[styles.label, isFocused && styles.labelFocused]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.2}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: "#0b0d10",
    paddingHorizontal: 4,
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  indicator: {
    width: 32,
    height: 3,
    marginBottom: 5,
  },
  indicatorFocused: {
    backgroundColor: "#fff",
  },
  icon: {
    width: 34,
    height: 34,
  },
  dimmed: {
    opacity: 0.55,
  },
  label: {
    color: "#a3a9b2",
    fontSize: 11,
    fontWeight: "500",
  },
  labelFocused: {
    color: "#fff",
  },
});
