import { useEffect, useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const DROP_COUNT = 32;

function createDrop(id: number) {
  return {
    id,
    left: Math.random(),
    length: 10 + Math.random() * 16,
    duration: 900 + Math.random() * 900,
    delay: Math.random() * 1800,
  };
}

type Drop = ReturnType<typeof createDrop>;

export function Rain() {
  const [drops] = useState(() => Array.from({ length: DROP_COUNT }, (_, id) => createDrop(id)));
  const isReducedMotion = useReducedMotion();
  if (isReducedMotion) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      {drops.map((drop) => (
        <RainDrop key={drop.id} drop={drop} />
      ))}
    </View>
  );
}

function RainDrop({ drop }: { drop: Drop }) {
  const { width, height } = useWindowDimensions();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(
      withDelay(
        drop.delay,
        withRepeat(withTiming(1, { duration: drop.duration, easing: Easing.linear }), -1),
      ),
    );
  }, [drop, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -drop.length + progress.get() * (height + drop.length) }],
  }));

  return (
    <Animated.View
      style={[styles.drop, { left: drop.left * width, height: drop.length }, animatedStyle]}
    />
  );
}

const styles = StyleSheet.create({
  drop: {
    position: "absolute",
    top: 0,
    width: 1.5,
    backgroundColor: "rgba(120,220,205,0.4)",
  },
});
