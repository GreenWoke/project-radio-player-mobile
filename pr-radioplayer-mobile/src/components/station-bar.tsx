import { Image } from "expo-image";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useRadioState } from "@/radio/radio-provider";
import { stations, type StationId } from "@/radio/stations";

const icons: Record<StationId, number> = {
  underground: require("@/assets/stations/underground-icon.png"),
  "project-fm": require("@/assets/stations/project-fm-icon.png"),
  "rugged-raw": require("@/assets/stations/rugged-raw-icon.png"),
  dogstar: require("@/assets/stations/dogstar-icon.png"),
};

/** Routes are named after their station, except the first, which has to be "index". */
function stationIdForRoute(routeName: string) {
  return (routeName === "index" ? "underground" : routeName) as StationId;
}

export function StationBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { station: tunedStation, playback } = useRadioState();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]} role="tablist">
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const id = stationIdForRoute(route.name);
        const isOnAir = tunedStation.id === id && playback === "playing";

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
            aria-label={isOnAir ? `${stations[id].name}, playing` : stations[id].name}
          >
            <View style={[styles.indicator, isFocused && styles.indicatorFocused]} />
            <Image
              source={icons[id]}
              style={[styles.icon, !isFocused && styles.dimmed]}
              contentFit="contain"
            />
            <Text
              style={[styles.label, isFocused && styles.labelFocused]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.2}
            >
              {stations[id].shortName}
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
