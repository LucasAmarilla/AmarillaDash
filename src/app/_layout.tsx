import "../../global.css";
import { Slot } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function RootLayout() {
  return (
    <LinearGradient
      colors={["#3f3f46", "#27272a", "#18181b"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <Slot />
    </LinearGradient>
  );
}
