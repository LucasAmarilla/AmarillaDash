import { Image, View, Text } from "react-native";
import { getNews, type News } from "../services/news_api";
import { useEffect, useState } from "react";

export default function NewsCarousel() {
  const [news, setNews] = useState<News[]>([]);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const atualizar = async () => {
      try {
        const data = await getNews();

        if (data?.length) {
          setNews(data);
          setIndex(0);
          setError("");
        }
      } catch (err) {
        setError(String(err));
      }
    };

    atualizar();

    const timer = setInterval(atualizar, 20 * 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (news.length <= 1) return;

    const timer = setInterval(
      () => {
        setIndex((i) => (i + 1) % news.length);
      },
      2 * 60 * 1000,
    );

    return () => clearInterval(timer);
  }, [news.length]);

  const article = news?.[index];

  if (!article) {
    return (
      <Text className="text-white">
        {error || "Nenhuma notícia disponível"}
      </Text>
    );
  }

  return (
    <View className="absolute inset-0 bg-zinc-950">
      {article.image && (
        <Image
          source={{ uri: article.image }}
          className="absolute inset-0 w-full h-full"
          resizeMode="cover"
        />
      )}

      <View
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
      />

      <View className="absolute bottom-8 left-8 w-5/12">
        <Text className="text-lg text-zinc-300">{article.source.name}</Text>

        <Text className="text-3xl font-bold text-white">{article.title}</Text>

        <Text className="text-lg text-zinc-200 mt-3">
          {article.description}
        </Text>
      </View>
    </View>
  );
}
