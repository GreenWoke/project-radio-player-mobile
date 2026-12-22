import { LinearGradient } from "expo-linear-gradient";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { useRadio, useRadioState } from "@/radio/radio-provider";

const icons = {
  play: { ios: "play.fill", android: "play_arrow", web: "play_arrow" },
  pause: { ios: "pause.fill", android: "pause", web: "pause" },
  reload: { ios: "arrow.clockwise", android: "refresh", web: "refresh" },
} satisfies Record<string, SymbolViewProps["name"]>;

type Theme = {
  buttonStyle: StyleProp<ViewStyle>;
  iconColor: string;
  /** Optional top-to-bottom gradient inside each button. */
  gradient?: readonly [string, string];
};

/** Play/pause and "back to live" buttons, styled by each station. */
export function TransportControls({ style, ...theme }: Theme & { style?: StyleProp<ViewStyle> }) {
  const radio = useRadio();
  const { playback } = useRadioState();
  const isOn = playback === "playing" || playback === "loading";

  return (
    <View style={[styles.row, style]}>
      <ControlButton
        {...theme}
        icon={isOn ? "pause" : "play"}
        label={isOn ? "Pause" : "Play"}
        isBusy={playback === "loading"}
        onPress={radio.toggle}
      />
      <ControlButton {...theme} icon="reload" label="Reload live stream" onPress={radio.play} />
    </View>
  );
}

type ControlButtonProps = Theme & {
  icon: keyof typeof icons;
  label: string;
  isBusy?: boolean;
  onPress: () => void;
};

function ControlButton({
  buttonStyle,
  iconColor,
  gradient,
  icon,
  label,
  isBusy = false,
  onPress,
}: ControlButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      role="button"
      aria-label={label}
      aria-busy={isBusy}
      style={({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed]}
    >
      {gradient && <LinearGradient colors={gradient} style={StyleSheet.absoluteFill} />}
      {isBusy ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <SymbolView name={icons[icon]} size={28} tintColor={iconColor} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  button: {
    minWidth: 72,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.65,
  },
});
