import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import { createContext, use, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

import { RadioController } from "./radio-controller";

const RadioContext = createContext<RadioController | null>(null);

export function RadioProvider({ children }: { children: ReactNode }) {
  const player = useAudioPlayer(null, { updateInterval: 1000 });
  const [radio] = useState(() => new RadioController(player));

  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
    }).catch((error) => console.warn("Could not set the audio mode", error));
    return radio.connect();
  }, [radio]);

  return <RadioContext value={radio}>{children}</RadioContext>;
}

/** The radio's controls. Doesn't re-render when the state changes. */
export function useRadio() {
  const radio = use(RadioContext);
  if (!radio) throw new Error("useRadio must be used inside RadioProvider");
  return radio;
}

export function useRadioState() {
  const radio = useRadio();
  return useSyncExternalStore(radio.subscribe, radio.getState, radio.getState);
}
