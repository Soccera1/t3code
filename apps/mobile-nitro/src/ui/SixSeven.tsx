import { earnedGoldSticker, sixSevenJoke } from "@t3tools/client-runtime/six-seven";
import { Image, Text, View } from "nitro-ui-renderer";
import { useState } from "react";
import sticker from "../../../mobile/assets/six-seven.png";
import gold from "../../../mobile/assets/six-seven-gold.png";
import wallpaper from "../../../mobile/assets/six-seven-print.png";
import { useMessages } from "../i18n/messages.ts";
import { Pressable } from "./Pressable.tsx";

export function SixSevenPrint() {
  return (
    <Image
      image={wallpaper}
      resizeMode="cover"
      isUserInteractionEnabled={false}
      layout={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }}
    />
  );
}

export function SixSevenHero() {
  const m = useMessages();
  const [joke, setJoke] = useState(0);
  return (
    <Pressable
      onPress={() => setJoke((previous) => previous + 1)}
      layout={{ alignItems: "center", marginBottom: 12 }}
    >
      <Image
        image={earnedGoldSticker(joke) ? gold : sticker}
        resizeMode="contain"
        layout={{ width: 216, height: 90 }}
      />
      <View
        style={{ background: joke % 2 ? "#b49aff" : "#c4ff39", cornerRadius: 8 }}
        layout={{ padding: 6 }}
      >
        <Text fontSize={14} fontWeight="bold" textAlign="center" color="#1b122a" numberOfLines={0}>
          {m(sixSevenJoke(joke))}
        </Text>
      </View>
    </Pressable>
  );
}
