import { View, Text } from "react-native";
type Props = {
  currency: string;
  buy: string;
  sell: string;
};

export default function CurrencyBox(props: Props) {
  return (
    <View className="w-40 h-24 bg-zinc-600/80 opacity-80 justify-center items-center rounded-xl">
      <Text className="text-white font-extrabold mb-1">{props.currency}</Text>
      <Text className="text-white">Buy: {props.buy} </Text>
      <Text className="text-white">Sell: {props.sell}</Text>
    </View>
  );
}
