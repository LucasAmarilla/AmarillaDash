import "./global.css";
import { useState } from "react";
import { View, Text, Pressable } from "react-native";

export default function App() {
  const [focused, setFocused] = useState(false);

  return (
    <View className="flex-1 items-center justify-center bg-zinc-950">
      <Text className="text-5xl font-bold text-white">TVApp</Text>

      <Pressable
        hasTVPreferredFocus
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPress={() => console.log("Selecionado")}
        className={`mt-8 rounded-xl px-10 py-5 ${
          focused ? "bg-blue-600" : "bg-zinc-800"
        }`}
      >
        <Text className="text-2xl font-bold text-white">Assistir</Text>
      </Pressable>
    </View>
  );
}
