import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { getWeather, Weather } from "../services/wheater_api";
import { getWeatherEmoji } from "../utils/weatherEmoji";

export default function WeatherBox() {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const atualizar = async () => {
      try {
        const data = await getWeather();
        setWeather(data);
      } catch (error) {
        console.error(error);
      }
    };

    atualizar();

    const timer = setInterval(atualizar, 15 * 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View className="w-fit flex gap-3 flex-row bg-zinc-800/80 opacity-85 justify-center p-2 rounded-xl">
      <Text className="text-3xl font-bold text-white">
        {weather?.temperature ?? "--"} °C
      </Text>
      <Text className="text-3xl">
        {getWeatherEmoji(weather?.weatherCode || 0)}
      </Text>
    </View>
  );
}
