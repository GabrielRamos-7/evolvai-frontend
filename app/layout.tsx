export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ChatDrawer } from "./_components/chat-drawer";
import { ThemeProvider } from "./_components/theme-provider";
import { TimezoneSync } from "./_components/timezone-sync";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Evolv",
  description: "Seus treinos, com um personal trainer de IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <NuqsAdapter>
            {children}
            <ChatDrawer />
            <TimezoneSync />
          </NuqsAdapter>
        </ThemeProvider>
      </body>
    </html>
  );
}
