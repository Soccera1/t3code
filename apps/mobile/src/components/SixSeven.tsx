import { earnedGoldSticker, sixSevenJoke } from "@t3tools/client-runtime/six-seven";
import { Image } from "expo-image";
import { useMessages } from "gt-react-native";
import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { AppText as Text } from "./ui/AppText";

export function SixSevenPrint() {
  return (
    <Image
      source={require("../../assets/six-seven-print.png")}
      pointerEvents="none"
      accessible={false}
      contentFit="cover"
      style={StyleSheet.absoluteFill}
    />
  );
}

export function SixSevenHero() {
  const m = useMessages();
  const [joke, setJoke] = useState(0);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => setJoke((previous) => previous + 1)}
      className="mb-4 items-center px-4"
    >
      <Image
        source={
          earnedGoldSticker(joke)
            ? require("../../assets/six-seven-gold.png")
            : require("../../assets/six-seven.png")
        }
        style={{ width: 216, height: 90, transform: [{ rotate: joke % 2 ? "6deg" : "-7deg" }] }}
      />
      <Text
        className="rounded-lg px-3 py-1 text-center text-sm font-t3-bold"
        style={{ color: "#1b122a", backgroundColor: joke % 2 ? "#b49aff" : "#c4ff39" }}
      >
        {m(sixSevenJoke(joke))}
      </Text>
    </Pressable>
  );
}
