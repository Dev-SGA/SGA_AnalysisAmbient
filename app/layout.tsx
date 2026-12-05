import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { LangProvider } from "@/components/LangProvider";
import { getLang } from "@/lib/lang-server";
import "./globals.css";
import "./app.css";

export const metadata: Metadata = {
  title: "SGA Hub",
  description: "SGA Performance internal hub for player analysis, dashboards, references and performance services.",
};

export const viewport: Viewport = {
  themeColor: "#072334",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.cdnfonts.com/css/good-times-2" rel="stylesheet" />
      </head>
      <body>
        <LangProvider lang={lang}>
          <AppShell>{children}</AppShell>
        </LangProvider>
      </body>
    </html>
  );
}
