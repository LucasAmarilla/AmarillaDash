export async function getLiveYt(channel: string): Promise<string | null> {
    const res = await fetch(
        `https://www.youtube.com/${channel}/live`
    );

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text();
    const canonical = html.match(
        /<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i
    )?.[1];

    const match = canonical?.match(/[?&]v=([\w-]{11})/);

    return match?.[1] ?? null;
}
