import { useFonts } from "expo-font";
import { SplashScreen } from "expo-router";
import { Tabs } from "expo-router/js-tabs";
import { useEffect } from "react";

import { fontAssets } from "@/components/fonts";
import { StationBar } from "@/components/station-bar";
import { RadioProvider } from "@/radio/radio-provider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <RadioProvider>
      <Tabs tabBar={(props) => <StationBar {...props} />} screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="index" />
        <Tabs.Screen name="underground" />
        <Tabs.Screen name="project-fm" />
        <Tabs.Screen name="rugged-raw" />
        <Tabs.Screen name="dogstar" />
      </Tabs>
    </RadioProvider>
  );
}
