import { Image, ImageBackground } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { fonts } from "@/components/fonts";
import { StationScreen } from "@/components/station-screen";
import { TrackInfo } from "@/components/track-info";
import { TransportControls } from "@/components/transport-controls";
import { VolumeSlider } from "@/components/volume-slider";

export default function ProjectFmScreen() {
  return (
    <StationScreen
      stationId="project-fm"
      backgroundColor="#4d53a6"
      statusBarStyle="light"
      background={
        <Image
          source={require("@/assets/stations/project-fm-background.webp")}
          style={StyleSheet.absoluteFill}
          contentPosition="left"
        />
      }
    >
      <View style={styles.player}>
        <Text style={styles.heading}>PROJECT.FM PLAYER</Text>
        <ImageBackground
          source={require("@/assets/stations/project-fm-screen.webp")}
          style={styles.screen}
        >
          <TrackInfo
            style={styles.nowPlaying}
            artStyle={styles.art}
            titleStyle={styles.title}
            artistStyle={styles.artist}
          />
        </ImageBackground>
        <View style={styles.controls}>
          <TransportControls buttonStyle={styles.button} iconColor="#fff" />
          <VolumeSlider trackColor="rgba(160,160,255,0.35)" fillColor="#cdceff" />
        </View>
      </View>
    </StationScreen>
  );
}

const styles = StyleSheet.create({
  player: {
    backgroundColor: "#0c0c84",
    borderWidth: 4,
    borderTopColor: "#b4b4ff",
    borderLeftColor: "#b4b4ff",
    borderRightColor: "#6464b4",
    borderBottomColor: "#6464b4",
    borderRadius: 10,
    overflow: "hidden",
    boxShadow: "0 4px 14px rgba(160,160,255,0.65)",
  },
  heading: {
    fontFamily: fonts.courier,
    fontWeight: "bold",
    fontSize: 18,
    color: "#cdceff",
    textAlign: "center",
    padding: 12,
  },
  screen: {
    height: 320,
    justifyContent: "flex-end",
    padding: 12,
  },
  nowPlaying: {
    backgroundColor: "rgba(12,12,132,0.9)",
    borderWidth: 2,
    borderColor: "#7572d3",
    borderRadius: 8,
    padding: 10,
  },
  art: {
    width: 64,
    height: 64,
    borderWidth: 2,
    borderColor: "#7572d3",
  },
  title: {
    fontFamily: fonts.courier,
    fontWeight: "bold",
    fontSize: 16,
    color: "#e0e1ff",
  },
  artist: {
    fontFamily: fonts.courier,
    fontSize: 14,
    color: "#b9baf5",
  },
  controls: {
    padding: 16,
    paddingBottom: 8,
    gap: 8,
  },
  button: {
    backgroundColor: "#5a5ac8",
    borderWidth: 2,
    borderColor: "#a0a0ff",
    borderRadius: 8,
  },
});
