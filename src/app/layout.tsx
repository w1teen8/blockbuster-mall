import type { Metadata, Viewport } from "next";
import { Oswald, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MobileShell } from "@/components/layout/MobileShell";
import { Toaster } from "@/components/ui/sonner";

const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "cyrillic"], weight: ["500", "600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Blockbuster Mall",
  description: "Найбільший ТРЦ у Києві — магазини, розваги, акції та навігація в одному застосунку.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#ff5fa2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className={`${oswald.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="h-full">
        <ThemeProvider>
          <MobileShell>{children}</MobileShell>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--card)",
                color: "var(--card-foreground)",
                border: "1px solid var(--border)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
