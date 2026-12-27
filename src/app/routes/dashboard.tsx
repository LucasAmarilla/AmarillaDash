import { View, Text } from "react-native";
import { getCambio } from "../../services/cambios_api";
import { useEffect, useState } from "react";
import CurrencyBox from "../../components/CurrencyBox";
import NewsCarousel from "../../components/NewsCarousel";
import WeatherBox from "../../components/WeatherBox";

export default function Dashboard() {
  const [cambio, setCambio] = useState<Awaited<
    ReturnType<typeof getCambio>
  > | null>(null);

  useEffect(() => {
    getCambio().then(setCambio).catch(console.error);
  }, []);

  return (
    <View className="flex-1 p-8 relative">
      <View className="absolute top-7 left-7 z-50">
        <Text className="text-3xl text-white font-semibold">AmarillaDash</Text>
        <WeatherBox />
      </View>

      <NewsCarousel />

      <View className="absolute bottom-8 right-2 p-4">
        <View className="flex flex-row gap-3">
          <CurrencyBox
            currency="PYG x BRL"
            buy={cambio?.purchaseBrl || "carregando..."}
            sell={cambio?.sellBrl || "carregando..."}
          />
          <CurrencyBox
            currency="PYG x USD"
            buy={cambio?.purchaseUsd || "carregando..."}
            sell={cambio?.sellUsd || "carregando..."}
          />
          <CurrencyBox
            currency="BRL x USD"
            buy={cambio?.purchaseUsdBrl || "carregando..."}
            sell={cambio?.sellUsdBrl || "carregando..."}
          />
        </View>
      </View>
    </View>
  );
}
