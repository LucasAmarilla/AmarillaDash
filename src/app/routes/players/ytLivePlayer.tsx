import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import { getLiveYt } from "../../../services/youtube_api";
import { useLocalSearchParams } from "expo-router";

export default function YtLivePlayer() {
  const { handle } = useLocalSearchParams<{
    handle: string;
  }>();
  const [videoId, setVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const atualizar = () => {
      getLiveYt(handle)
        .then((id) => {
          if (id) setVideoId(id);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    };

    atualizar();
    const timer = setInterval(atualizar, 5 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);
  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-zinc-950">
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }
  return (
    <View className="flex-1 bg-zinc-950">
      {videoId ? (
        <WebView
          key={videoId}
          source={{
            uri: `https://www.youtube.com/embed/${videoId}?autoplay=1`,
            headers: {
              Referer: "https://site.lamarilla.amarilladash3",
            },
          }}
          style={{ flex: 1 }}
          javaScriptEnabled
          domStorageEnabled
          allowsFullscreenVideo
          mediaPlaybackRequiresUserAction={false}
        />
      ) : (
        <View className="flex-1 items-center justify-center bg-zinc-950">
          <Text className="text-white text-2xl font-bold">
            Canal fora do ar
          </Text>

          <Text className="text-zinc-400 mt-2">
            Nenhuma transmissão ao vivo no momento.
          </Text>
        </View>
      )}
    </View>
  );
}
