const API_KEY = process.env.EXPO_PUBLIC_GNEWS_API_KEY;

export type News = {
    title: string;
    description: string;
    image: string | null;
    url: string;
    source: {
        name: string;
    };
};

export async function getNews(): Promise<News[]> {
    const res = await fetch(
        `https://gnews.io/api/v4/top-headlines?category=general&lang=pt&country=br&apikey=${API_KEY}`
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(JSON.stringify(data));
    }

    return data.articles;
}