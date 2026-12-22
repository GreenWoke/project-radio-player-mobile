import { Image, type ImageStyle } from "expo-image";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { useRadioState } from "@/radio/radio-provider";

type Props = {
  style?: StyleProp<ViewStyle>;
  artStyle?: StyleProp<ImageStyle>;
  titleStyle: StyleProp<TextStyle>;
  artistStyle: StyleProp<TextStyle>;
};

/** Album art, title and artist for whatever the station is playing now. */
export function TrackInfo({ style, artStyle, titleStyle, artistStyle }: Props) {
  const { track, playback } = useRadioState();

  return (
    <View style={[styles.row, style]}>
      <Image source={track?.artUrl} style={[styles.art, artStyle]} />
      <View style={styles.text}>
        <Text style={titleStyle} numberOfLines={2}>
          {track?.title ?? "Loading…"}
        </Text>
        {playback === "error" ? (
          <Text style={artistStyle}>Can’t reach the station. Press play to try again.</Text>
        ) : (
          !!track?.artist && (
            <Text style={artistStyle} numberOfLines={1}>
              {track.artist}
            </Text>
          )
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  art: {
    width: 80,
    height: 80,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  text: {
    flex: 1,
    gap: 2,
  },
});
