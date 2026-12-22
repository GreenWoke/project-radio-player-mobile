import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

import { fonts } from "@/components/fonts";
import { StationScreen } from "@/components/station-screen";
import { TrackInfo } from "@/components/track-info";
import { TransportControls } from "@/components/transport-controls";
import { VolumeSlider } from "@/components/volume-slider";

export default function UndergroundScreen() {
  const { height } = useWindowDimensions();

  return (
    <StationScreen
      stationId="underground"
      backgroundColor="#fff"
      statusBarStyle="dark"
      background={
        <Image
          source={require("@/assets/stations/underground-background.webp")}
          style={StyleSheet.absoluteFill}
        />
      }
    >
      <Image
        source={require("@/assets/stations/underground-logo.webp")}
        style={[styles.logo, { height: Math.min(250, height * 0.3) }]}
        contentFit="contain"
        alt="Underground.FM"
      />
      <View style={styles.window}>
        <LinearGradient colors={["#96bf55", "#4f8a00"]} style={styles.titleBar}>
          <Text style={styles.titleBarText} numberOfLines={1}>
            /pr/underground/uplink.exe
          </Text>
        </LinearGradient>
        <View style={styles.windowContent}>
          <Text style={styles.heading}>Underground.fm Player</Text>
          <TrackInfo artStyle={styles.art} titleStyle={styles.title} artistStyle={styles.artist} />
          <TransportControls
            buttonStyle={styles.button}
            iconColor="#111"
            gradient={["#e8e8e8", "#c0c0c0"]}
            style={styles.controls}
          />
          <VolumeSlider trackColor="#808080" fillColor="#4f8a00" />
        </View>
      </View>
    </StationScreen>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: "100%",
    marginBottom: 20,
  },
  window: {
    backgroundColor: "#c0c0c0",
    borderWidth: 2,
    borderColor: "#808080",
    borderRadius: 4,
    overflow: "hidden",
    boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
  },
  titleBar: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: 2,
    borderBottomColor: "#000080",
  },
  titleBarText: {
    fontFamily: fonts.vt323,
    fontSize: 20,
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  windowContent: {
    padding: 14,
    gap: 12,
  },
  heading: {
    fontFamily: fonts.vt323,
    fontSize: 24,
    color: "#111",
  },
  art: {
    borderWidth: 1,
    borderColor: "#808080",
  },
  title: {
    fontFamily: fonts.vt323,
    fontSize: 22,
    color: "#111",
  },
  artist: {
    fontFamily: fonts.vt323,
    fontSize: 19,
    color: "#333",
  },
  controls: {
    justifyContent: "flex-start",
  },
  button: {
    borderWidth: 2,
    borderTopColor: "#fff",
    borderLeftColor: "#fff",
    borderRightColor: "#404040",
    borderBottomColor: "#404040",
  },
});
