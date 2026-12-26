export function getWeatherEmoji(code: number): string {
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;

    switch (code) {
        case 0:
            return isNight ? "🌙" : "☀️";

        case 1:
        case 2:
            return isNight ? "☁️" : "🌤️";

        case 3:
            return "☁️";

        case 45:
        case 48:
            return "🌫️";

        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
            return isNight ? "🌧️" : "🌦️";

        case 61:
        case 63:
        case 65:
        case 66:
        case 67:
        case 80:
        case 81:
        case 82:
            return "🌧️";

        case 71:
        case 73:
        case 75:
        case 77:
        case 85:
        case 86:
            return "❄️";

        case 95:
        case 96:
        case 99:
            return "⛈️";

        default:
            return "❓";
    }
}