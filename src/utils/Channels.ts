export const playerRoutes = {
    YT: "/routes/players/ytLivePlayer",
    HLS: "/routes/players/hlsLivePlayer",

} as const;


export type Channel = {
    name: string;
    handle: string;
    type: keyof typeof playerRoutes;
    country?: string;
    thumbnail: string;
};
const base =
    "https://raw.githubusercontent.com/tv-logo/tv-logos/main/countries";



export const newsChannels: Channel[] = [
    {
        name: "CNN Brasil",
        handle: "@CNNBrasil",
        type: "YT",
        country: "🇧🇷",
        thumbnail: `${base}/brazil/cnn-brasil-br.png`,
    },
    {
        name: "Band News",
        handle: "@RadioBandNewsFM",
        type: "YT",
        country: "🇧🇷",
        thumbnail:
            "https://img.band.com.br/image/2026/06/25/logo-bandnews-fm-10043.png",
    },
    {
        name: "SBT News",
        handle: "channel/UC376n347Ob5Lwzq2WGzF1AA",
        type: "YT",
        country: "🇧🇷",
        thumbnail: `${base}/brazil/sbt-news-br.png`,
    },
    {
        name: "Jovem Pan News",
        handle: "@jovempannews",
        type: "YT",
        country: "🇧🇷",
        thumbnail: `${base}/brazil/jovem-pan-news-br.png`,
    },
    {
        name: "Record News",
        handle: "https://rnw-rn.otteravision.com/rnw/rn/rnw_rn.m3u8",
        type: "HLS",
        country: "🇧🇷",
        thumbnail: `${base}/brazil/record-news-br.png`,
    },
    {
        name: "NBC News",
        handle: "@NBCNews",
        type: "YT",
        country: "🇺🇸",
        thumbnail: `${base}/united-states/nbc-news-now-us.png`,
    },
    {
        name: "ABC News",
        handle: "@ABCNews",
        type: "YT",
        country: "🇺🇸",
        thumbnail: `${base}/united-states/abc-news-live-us.png`,
    },
    {
        name: "Sky News",
        handle: "@SkyNews",
        type: "YT",
        country: "🇬🇧",
        thumbnail: `${base}/united-kingdom/sky-news-uk.png`,
    },

];

export const scienceChannels: Channel[] = [
    {
        name: "NASA Live",
        handle: "@NASA",
        type: "YT",
        country: "🇺🇸",
        thumbnail: "https://www.nasa.gov/wp-content/uploads/2023/12/nasainsigniargb150px.png",
    },
    {
        name: "Asahi Astro",
        handle: "@astroasahi",
        type: "YT",
        country: "🇯🇵",
        thumbnail: "https://subarutelescope.org/en/news/topics/2025/02/03/fig1e-20250103-topics.jpg",
    },
    {
        name: "USGS Volcanoes",
        handle: "@USGS",
        type: "YT",
        country: "🇺🇸",
        thumbnail: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/medium/public/media/images/multimediaFile-3776.jpg?itok=HWZwnHyM",
    },
    {
        name: "Explore Nature",
        handle: "@ExploreLiveNatureCams",
        type: "YT",
        thumbnail: "https://explore.org/ExploreShareImage.jpg",
    },
    {
        name: "Monterey Bay Aquarium",
        handle: "@MontereyBayAquarium",
        type: "YT",
        country: "🇺🇸",
        thumbnail: "https://rebrandlog.com/dl/monterey-bay-aquarium-new-logo-2024.png",
    },
];

export const myComedyChannels: Channel[] = [
    {
        name: "SouthPark Channel",
        handle: "http://192.168.1.20:9000/live.m3u8",
        type: "HLS",
        thumbnail: "https://c.files.bbci.co.uk/11C6/production/_119805540_mgid_arc_content_shared.southpark.jpg",
        country: "🇺🇸"
    },
    {
        name: "FamilyGuy Channel",
        handle: "http://192.168.1.20:9001/live.m3u8",
        type: "HLS",
        thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiExP5-Ve9I4-yINh_ct_ZrbN0TBHUKGyjWZ1jv7qLoA&s",
        country: "🇺🇸"
    },
    {
        name: "TBBT",
        handle: "http://192.168.1.20:9002/live.m3u8",
        type: "HLS",
        thumbnail: "https://streamlogos.com/images/tv-shows/the-big-bang-theory/the-big-bang-theory-logo-transparent-800w.png",
        country: "🇺🇸"
    },
    {
        name: "ModernFamily",
        handle: "http://192.168.1.20:9003/live.m3u8",
        type: "HLS",
        thumbnail: "https://streamlogos.com/images/tv-shows/modern-family/modern-family-logo-transparent-800w.png",
        country: "🇺🇸"
    }
];