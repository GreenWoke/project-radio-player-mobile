import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useIsFocused, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { fonts } from "@/components/fonts";
import { useRadioState } from "@/radio/radio-provider";
import { stations, type StationId } from "@/radio/stations";

type Tile = {
  stationId: StationId;
  href: Href;
  genre: string;
  background: number;
  logo: number;
};

const tiles: Tile[] = [
  {
    stationId: "underground",
    href: "/underground",
    genre: "Music for us, by us",
    background: require("@/assets/stations/underground-background.webp"),
    logo: require("@/assets/stations/underground-logo.webp"),
  },
  {
    stationId: "project-fm",
    href: "/project-fm",
    genre: "Breaks, fast and slow",
    background: require("@/assets/stations/project-fm-screen.webp"),
    logo: require("@/assets/stations/project-fm-logo.webp"),
  },
  {
    stationId: "rugged-raw",
    href: "/rugged-raw",
    genre: "Golden era hip hop",
    background: require("@/assets/stations/rugged-raw-background.webp"),
    logo: require("@/assets/stations/rugged-raw-logo.webp"),
  },
  {
    stationId: "dogstar",
    href: "/dogstar",
    genre: "Emo and post-punk",
    background: require("@/assets/stations/dogstar-background.webp"),
    logo: require("@/assets/stations/dogstar-logo.webp"),
  },
];

export default function TunerScreen() {
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();

  return (
    <View style={styles.screen}>
      {isFocused && <StatusBar style="light" />}
      <Image
        source={require("@/assets/tuner/background.webp")}
        style={styles.background}
        contentPosition="top"
      />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        alwaysBounceVertical={false}
      >
        <View style={styles.window}>
          <LinearGradient colors={["#4a77a3", "#2d557d"]} style={styles.titleBar}>
            <Text style={styles.title} role="heading" maxFontSizeMultiplier={1.2}>
              WELCOME TO RADIO UPLINK
            </Text>
          </LinearGradient>
          <Text style={styles.welcome}>
            Every station is a chance to find your next favorite song. Listen and let the music
            surprise you!
          </Text>
        </View>
        <View style={styles.grid}>
          {tiles.map((tile) => (
            <StationTile key={tile.stationId} {...tile} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function StationTile({ stationId, href, genre, background, logo }: Tile) {
  const { station, playback, track } = useRadioState();
  const isPlaying = station.id === stationId && playback === "playing";

  return (
    <Link href={href} asChild>
      <Pressable style={styles.tile}>
        <View style={styles.artwork}>
          <Image source={background} style={StyleSheet.absoluteFill} />
          <Image source={logo} style={styles.logo} contentFit="contain" />
        </View>
        <View style={[styles.caption, isPlaying && styles.captionPlaying]}>
          <Text style={styles.name} numberOfLines={1}>
            {stations[stationId].name}
          </Text>
          <Text style={styles.genre} numberOfLines={1}>
            {isPlaying ? `On now: ${track?.title ?? "live"}` : genre}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#3566a6",
  },
  background: {
    position: "absolute",
    // Lifts the figure's face clear of the welcome window.
    top: -90,
    right: 0,
    bottom: 0,
    left: 0,
  },
  content: {
    flexGrow: 1,
    justifyContent: "flex-end",
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  window: {
    backgroundColor: "#d0deef",
    borderWidth: 2,
    borderColor: "#2c4e70",
    borderRadius: 6,
    overflow: "hidden",
    boxShadow: "2px 2px 5px #121f0a",
  },
  titleBar: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 2,
    borderBottomColor: "#2c4e70",
  },
  title: {
    fontFamily: fonts.pressStart,
    fontSize: 12,
    lineHeight: 18,
    color: "#fff",
    textAlign: "center",
  },
  welcome: {
    fontFamily: fonts.vt323,
    fontSize: 19,
    lineHeight: 21,
    color: "#1a304a",
    textAlign: "center",
    padding: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  tile: {
    width: "48.3%",
    backgroundColor: "#2d557d",
    borderWidth: 3,
    borderColor: "#2c4e70",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "3px 3px 8px #121f0a",
  },
  artwork: {
    aspectRatio: 1.25,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: "76%",
    height: "82%",
  },
  caption: {
    backgroundColor: "#00183a",
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  captionPlaying: {
    backgroundColor: "#14539a",
  },
  name: {
    fontFamily: fonts.vt323,
    fontSize: 22,
    lineHeight: 23,
    color: "#fff",
  },
  genre: {
    fontFamily: fonts.vt323,
    fontSize: 16,
    lineHeight: 18,
    color: "#c8dcf2",
  },
});
