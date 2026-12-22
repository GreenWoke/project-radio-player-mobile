import { useFocusEffect, useIsFocused } from "expo-router";
import { StatusBar, type StatusBarStyle } from "expo-status-bar";
import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useRadio } from "@/radio/radio-provider";
import type { StationId } from "@/radio/stations";

type Props = {
  stationId: StationId;
  /** Fills the screen behind the content. */
  background: ReactNode;
  backgroundColor: string;
  statusBarStyle: StatusBarStyle;
  children: ReactNode;
};

/** The frame every station shares. Opening the screen tunes the radio to its station. */
export function StationScreen({
  stationId,
  background,
  backgroundColor,
  statusBarStyle,
  children,
}: Props) {
  const radio = useRadio();
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();

  useFocusEffect(() => {
    radio.selectStation(stationId);
  });

  return (
    <View style={[styles.screen, { backgroundColor }]}>
      {isFocused && <StatusBar style={statusBarStyle} />}
      <View style={[StyleSheet.absoluteFill, styles.background]}>{background}</View>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 24 }]}
        alwaysBounceVertical={false}
      >
        <View style={styles.column}>{children}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  background: {
    overflow: "hidden",
    pointerEvents: "none",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  column: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
});
