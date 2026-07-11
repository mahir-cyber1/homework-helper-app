import { Geist, Geist_Mono } from "next/font/google";
import AppNavigation from "./components/AppNavigation";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://homework-helper-psi.vercel.app"
  ),
  title: "Hausaufgaben-Hilfe",
  description: "KI-Unterstützung zum Erkennen, Erklären und Prüfen von Hausaufgaben",
  applicationName: "Hausaufgaben-Hilfe",
  icons: { icon: "/icon2.png", apple: "/icon2.png" },
  openGraph: {
    title: "Hausaufgaben-Hilfe",
    description: "Hausaufgaben erkennen, erklären und Lösungen prüfen",
    images: ["/icon2.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <AppNavigation />
      </body>
    </html>
  );
}
