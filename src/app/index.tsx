import { View, Text, Pressable, Image, ScrollView } from "react-native";
import { router } from "expo-router";
import NewsScroll from "../components/ChannelScroll";
import ChannelScroll from "../components/ChannelScroll";
import {
  myComedyChannels,
  newsChannels,
  scienceChannels,
} from "../utils/Channels";

export default function Home() {
  return (
    <View className="flex-1 absolute inset-0 mt-4">
      <View className="flex-row justify-between items-center px-8">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-48 h-28"
          resizeMode="contain"
        />

        <Pressable
          focusable
          className="bg-zinc-800 rounded-xl p-4
        scale-90 focus:scale-100 focus:bg-zinc-600"
          onPress={() => router.push("routes/dashboard")}
        >
          <Text className="text-white">Dashboard</Text>
        </Pressable>
      </View>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={false}
      >
        <ChannelScroll title="Noticias ao vivo" channels={newsChannels} />
        <ChannelScroll title="Ciencia" channels={scienceChannels} />
        <ChannelScroll title="My Comedy" channels={myComedyChannels} />
      </ScrollView>
    </View>
  );
}
