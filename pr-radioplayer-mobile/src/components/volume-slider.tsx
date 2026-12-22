import { useRef, useState, type ReactNode } from "react";
import {
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { useRadio, useRadioState } from "@/radio/radio-provider";

const THUMB_SIZE = 28;

type Props = {
  trackColor: string;
  fillColor: string;
  /** Replaces the round thumb. Should fit in a 28pt square. */
  thumb?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function VolumeSlider({ trackColor, fillColor, thumb, style }: Props) {
  const radio = useRadio();
  const { volume } = useRadioState();
  const [width, setWidth] = useState(0);
  const leftEdge = useRef(0);
  const range = Math.max(width - THUMB_SIZE, 1);

  const setFromTouch = (event: GestureResponderEvent) => {
    const x = event.nativeEvent.pageX - leftEdge.current - THUMB_SIZE / 2;
    radio.setVolume(clamp(x / range));
  };

  const handleGrant = (event: GestureResponderEvent) => {
    leftEdge.current = event.nativeEvent.pageX - event.nativeEvent.locationX;
    setFromTouch(event);
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const step = event.nativeEvent.actionName === "increment" ? 0.1 : -0.1;
    radio.setVolume(clamp(volume + step));
  };

  return (
    <View
      style={[styles.touchArea, style]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={handleGrant}
      onResponderMove={setFromTouch}
      accessible
      role="slider"
      aria-label="Volume"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(volume * 100)}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={handleAccessibilityAction}
    >
      <View style={[styles.track, { backgroundColor: trackColor }]}>
        <View style={[styles.fill, { backgroundColor: fillColor, width: `${volume * 100}%` }]} />
      </View>
      <View style={[styles.thumb, { left: volume * range }]}>
        {thumb ?? <View style={[styles.roundThumb, { backgroundColor: fillColor }]} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    height: 44,
    justifyContent: "center",
  },
  track: {
    height: 6,
    marginHorizontal: THUMB_SIZE / 2,
    borderRadius: 3,
    overflow: "hidden",
    pointerEvents: "none",
  },
  fill: {
    height: "100%",
  },
  thumb: {
    position: "absolute",
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  },
  roundThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
