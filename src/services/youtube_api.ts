function findLive(data: any): string | null {
    if (!data || typeof data !== "object") return null;

    const video =
        data.videoRenderer ??
        data.gridVideoRenderer ??
        data.lockupViewModel;

    if (video) {
        const id = video.videoId ?? video.contentId;
        const json = JSON.stringify(video);

        const isLive =
            json.includes('"style":"LIVE"') ||
            json.includes("BADGE_STYLE_TYPE_LIVE_NOW") ||
            json.includes("THUMBNAIL_OVERLAY_BADGE_STYLE_LIVE");

        if (isLive && id && /^[\w-]{11}$/.test(id)) {
            return id;
        }
    }

    for (const value of Object.values(data)) {
        const id = findLive(value);
        if (id) return id;
    }

    return null;
}

export async function getLiveYt(handle: string): Promise<string | null> {
    const url = `https://www.youtube.com/${handle}/streams`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`YouTube HTTP ${res.status}`);
    }

    const html = await res.text();

    const match = html.match(
        /var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/
    );

    if (!match) {
        throw new Error("ytInitialData não encontrado");
    }

    const data = JSON.parse(match[1]);
    const videoId = findLive(data);

    console.log("Canal:", handle);
    console.log("Live encontrada:", videoId);

    return videoId;
}