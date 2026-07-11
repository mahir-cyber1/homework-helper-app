export default function manifest() {
  return {
    name: "Hausaufgaben-Hilfe",
    short_name: "Hausaufgaben",
    description: "Hausaufgaben erkennen, erklären und Lösungen prüfen",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#1976d2",
    icons: [{ src: "/icon2.png", sizes: "512x512", type: "image/png" }],
  };
}
