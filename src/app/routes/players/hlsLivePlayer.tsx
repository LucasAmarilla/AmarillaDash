import { useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { View, Text, Pressable } from "react-native";
import { useState, useEffect, useRef } from "react";

export default function HlsLivePlayer() {
  const { handle } = useLocalSearchParams<{
    handle: string;
  }>();

  const [showInfo, setShowInfo] = useState(false);
  const [title, setTitle] = useState("");

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const player = useVideoPlayer(
    {
      uri: handle,
      contentType: "hls",
    },
    (player) => {
      player.play();
    },
  );

  async function getInfo() {
    const url = handle.split(/[?#]/)[0].replace(/[^/]+$/, "now.json");
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    setTitle(data.title);
  }

  function mostrarInfo() {
    setShowInfo(true);

    getInfo().catch(() => {
      setTitle("Programação indisponível");
    });

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      setShowInfo(false);
    }, 5000);
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <View className="flex-1 bg-black">
      <VideoView
        player={player}
        style={{ flex: 1 }}
        nativeControls={false}
        contentFit="contain"
      />

      <Pressable
        focusable
        hasTVPreferredFocus
        className="absolute inset-0"
        onPress={mostrarInfo}
      >
        {showInfo && (
          <View className="absolute bottom-0 w-full bg-black/80 px-10 py-6">
            <Text className="text-red-500 text-sm font-bold mb-2">
              ● AO VIVO
            </Text>

            <Text className="text-zinc-400 text-base">Agora</Text>

            <Text className="text-white text-xl font-bold">
              {title || "Carregando..."}
            </Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}
