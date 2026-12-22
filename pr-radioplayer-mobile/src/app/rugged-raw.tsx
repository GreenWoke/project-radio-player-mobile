import { Image } from "expo-image";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

import { fonts } from "@/components/fonts";
import { StationScreen } from "@/components/station-screen";
import { TrackInfo } from "@/components/track-info";
import { TransportControls } from "@/components/transport-controls";
import { VolumeSlider } from "@/components/volume-slider";

export default function RuggedRawScreen() {
  const { height } = useWindowDimensions();

  return (
    <StationScreen
      stationId="rugged-raw"
      backgroundColor="#3e2f1c"
      statusBarStyle="light"
      background={
        <Image
          source={require("@/assets/stations/rugged-raw-background.webp")}
          style={StyleSheet.absoluteFill}
          contentPosition="center"
        />
      }
    >
      <Image
        source={require("@/assets/stations/rugged-raw-logo.webp")}
        style={[styles.logo, { height: Math.min(150, height * 0.17) }]}
        contentFit="contain"
        alt="RuggedRaw.94"
      />
      <View style={styles.player}>
        <Text style={styles.heading}>RUGGEDRAW.94</Text>
        <Image
          source={require("@/assets/stations/rugged-raw-video.webp")}
          style={styles.video}
          accessible={false}
        />
        <View style={styles.content}>
          <TrackInfo artStyle={styles.art} titleStyle={styles.title} artistStyle={styles.artist} />
          <TransportControls buttonStyle={styles.button} iconColor="#f0d9b5" />
          <VolumeSlider trackColor="rgba(92,64,51,0.35)" fillColor="#5c4033" />
        </View>
      </View>
    </StationScreen>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: "100%",
    marginBottom: 16,
  },
  player: {
    backgroundColor: "#d2b48c",
    boxShadow: "0 8px 16px rgba(0,0,0,0.8)",
  },
  heading: {
    fontFamily: fonts.sedgwick,
    fontSize: 24,
    lineHeight: 34,
    color: "#3e2f1c",
    textAlign: "center",
    paddingVertical: 6,
  },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#000",
  },
  content: {
    padding: 14,
    paddingBottom: 6,
    gap: 10,
  },
  art: {
    borderWidth: 2,
    borderColor: "#000",
  },
  title: {
    fontFamily: fonts.sedgwick,
    fontSize: 21,
    lineHeight: 27,
    color: "#000",
  },
  artist: {
    fontFamily: fonts.sedgwick,
    fontSize: 17,
    lineHeight: 23,
    color: "#3e2f1c",
  },
  button: {
    backgroundColor: "#5c4033",
  },
});
