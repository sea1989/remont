import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import ruRU from "antd/locale/ru_RU";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ремонт квартир в Москве под ключ - РемонтПро",
  description: "Профессиональный ремонт квартир в Москве под ключ. Косметический и капитальный ремонт, дизайн интерьера. Гарантия качества. Цены от 3500 руб/м².",
  keywords: "ремонт квартир москва, ремонт под ключ москва, косметический ремонт, дизайн интерьера москва",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} antialiased`}>
        <AntdRegistry>
          <ConfigProvider
            locale={ruRU}
            theme={{
              token: {
                colorPrimary: "#1890ff",
                fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                borderRadius: 8,
              },
            }}
          >
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
