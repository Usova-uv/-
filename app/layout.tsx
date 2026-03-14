import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Курсы коррекции и ретуши | Ирина Данелия",
  description: "Научитесь профессионально обрабатывать фото и создавать красивый контент",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

 