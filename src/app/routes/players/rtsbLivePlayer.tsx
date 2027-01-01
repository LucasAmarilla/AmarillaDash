import { useLocalSearchParams } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { useState, useEffect, useRef } from "react";
import { VLCPlayer } from "react-native-vlc-media-player";

export default function RtsbLivePlayer() {
  const { handle } = useLocalSearchParams<{
    handle: string;
  }>();

  const [showInfo, setShowInfo] = useState(false);
  const [title, setTitle] = useState("");

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function getInfo() {
    const res = await fetch(`http://192.168.1.20:${handle}/now.json`);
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
      <VLCPlayer
        style={{ flex: 1 }}
        source={{
          uri: `rtsp://192.168.1.20:8554/${handle}`,
          initType: 2,
          initOptions: ["--rtsp-tcp", "--network-caching=5500"],
        }}
        paused={false}
        onError={(error) => console.log("RTSP Error:", error)}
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
