export type Weather = {
    temperature: number,
    feelsLike: number,
    humidity: number,
    weatherCode: number,
    windSpeed: number
}

export async function getWeather(): Promise<Weather> {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-22.54&longitude=-55.73&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto");

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
    }

    const { current } = await res.json();

    return {
        temperature: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        weatherCode: current.weather_code,
        windSpeed: current.wind_speed_10m
    }
}