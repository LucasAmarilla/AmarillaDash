import { useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { View } from "react-native";

export default function HlsLivePlayer() {
  const { handle } = useLocalSearchParams<{
    handle: string;
  }>();

  const player = useVideoPlayer(
    {
      uri: handle,
      contentType: "hls",
    },
    (player) => {
      player.play();
    },
  );

  return (
    <View className="flex-1 bg-black">
      <VideoView
        player={player}
        style={{ flex: 1 }}
        nativeControls={false}
        contentFit="contain"
      />
    </View>
  );
}
