import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useIsFocused } from "expo-router";
import { StyleSheet, useWindowDimensions, View } from "react-native";

import { fonts } from "@/components/fonts";
import { Rain } from "@/components/rain";
import { StationScreen } from "@/components/station-screen";
import { TrackInfo } from "@/components/track-info";
import { TransportControls } from "@/components/transport-controls";
import { VolumeSlider } from "@/components/volume-slider";

export default function DogStarScreen() {
  const { height } = useWindowDimensions();

  return (
    <StationScreen
      stationId="dogstar"
      backgroundColor="#0d140b"
      statusBarStyle="light"
      background={<Backdrop />}
    >
      <Image
        source={require("@/assets/stations/dogstar-logo.webp")}
        style={[styles.logo, { height: Math.min(330, height * 0.34) }]}
        contentFit="contain"
        alt="DogStar"
      />
      <View style={styles.player}>
        <TrackInfo artStyle={styles.art} titleStyle={styles.title} artistStyle={styles.artist} />
        <TransportControls buttonStyle={styles.button} iconColor="#ff7a1f" />
        <VolumeSlider
          trackColor="rgba(150,180,120,0.35)"
          fillColor="#7f9f5f"
          thumb={
            <Image source={require("@/assets/stations/dogstar-star.png")} style={styles.star} />
          }
        />
      </View>
    </StationScreen>
  );
}

function Backdrop() {
  const isFocused = useIsFocused();

  return (
    <>
      <Image
        source={require("@/assets/stations/dogstar-background.webp")}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={["rgba(13,20,11,0.9)", "rgba(36,46,37,0.3)"]}
        style={StyleSheet.absoluteFill}
      />
      {isFocused && <Rain />}
      <View style={styles.trees}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
          <Image
            key={index}
            source={require("@/assets/stations/dogstar-trees.png")}
            style={styles.treeTile}
          />
        ))}
      </View>
    </>
  );
}

const TREE_HEIGHT = 170;

const styles = StyleSheet.create({
  logo: {
    width: "100%",
    marginBottom: 12,
  },
  player: {
    backgroundColor: "rgba(8,14,7,0.82)",
    borderWidth: 1,
    borderColor: "#3f6b2c",
    borderRadius: 8,
    padding: 14,
    paddingBottom: 6,
    gap: 12,
  },
  art: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 4,
  },
  title: {
    fontFamily: fonts.rockSalt,
    fontSize: 14,
    lineHeight: 26,
    color: "#d5e8c5",
  },
  artist: {
    fontFamily: fonts.rockSalt,
    fontSize: 12,
    lineHeight: 22,
    color: "#9dbb86",
  },
  button: {
    backgroundColor: "#35491f",
    borderRadius: 10,
  },
  star: {
    width: 28,
    height: 28,
  },
  trees: {
    position: "absolute",
    bottom: 0,
    left: 0,
    flexDirection: "row",
  },
  treeTile: {
    height: TREE_HEIGHT,
    width: TREE_HEIGHT * (331 / 313),
  },
});
