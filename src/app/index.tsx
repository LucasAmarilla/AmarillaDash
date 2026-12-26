import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-4xl text-white">AmarillaDash</Text>
      <View className="flex flex-row">
        <Pressable
          focusable
          className="bg-zinc-800 rounded-xl p-4
             scale-90 focus:scale-100
             focus:bg-zinc-600"
          onPress={() => router.push("routes/main")}
        >
          <Text className="text-white focus:text-red-600">Main</Text>
        </Pressable>
        <Pressable
          focusable
          className="bg-zinc-800 rounded-xl p-4
             scale-90 focus:scale-100
             focus:bg-zinc-600"
        >
          <Text className="text-white">Configurações</Text>
        </Pressable>
      </View>
    </View>
  );
}
