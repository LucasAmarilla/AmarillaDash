import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { ImageBackground } from "react-native";
import { Channel, newsChannels } from "../utils/Channels";

type Props = {
  channels: Channel[];
  title: string;
};

export default function ChannelScroll({ channels, title }: Props) {
  const [focused, setFocused] = useState<number | null>(null);

  return (
    <View className="p-5">
      <Text className="text-white text-2xl mb-2">{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {channels.map((channel, index) => (
          <Pressable
            key={channel.handle}
            focusable
            onFocus={() => setFocused(index)}
            onBlur={() => setFocused(null)}
            onPress={() =>
              router.push({
                pathname: "/routes/players/ytLivePlayer",
                params: {
                  handle: channel.handle,
                },
              })
            }
            className={`w-48 h-28 mr-4 rounded-xl border-2 overflow-hidden ${
              focused === index
                ? "bg-zinc-600 border-white"
                : "bg-zinc-800 border-transparent"
            }`}
          >
            <ImageBackground
              source={{
                uri: channel.thumbnail,
                headers: {
                  "User-Agent":
                    "Mozilla/5.0 (Linux; Android 12; Android TV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                },
              }}
              style={{
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
              imageStyle={{
                width: "75%",
                height: "75%",
                top: "10%",
                left: "10%",
              }}
              resizeMode="contain"
              onError={(err) => {
                console.log(channel.name, err.nativeEvent.error);
              }}
            ></ImageBackground>
            <View className="absolute bottom-0 w-full p-2">
              <Text className="text-white text-right">{channel.country}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
