import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ЭстетАвтоПлюс — кузовной ремонт и покраска в Минске",
  description: "Кузовной ремонт, покраска автомобилей, ремонт бамперов, удаление вмятин, сварочные работы, полировка и антикор в Минске.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "ЭстетАвтоПлюс — кузовной ремонт и покраска",
    description: "Предварительная оценка ремонта по фото. Минск, ул. Максима Горецкого, 95, корп. 3.",
    type: "website",
    locale: "ru_BY"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
