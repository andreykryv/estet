import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ЭстетАвтоПлюс — кузовной ремонт и покраска в Минске",
  description:
    "Кузовной ремонт, восстановление автомобилей после ДТП, удаление вмятин и покраска. Минск, ул. Максима Горецкого, 95, корп. 3.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "ЭстетАвтоПлюс — центр восстановления кузова",
    description:
      "Инженерный центр кузовного восстановления автомобилей в Минске. Предварительная оценка по фотографиям.",
    type: "website",
    locale: "ru_BY"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
