import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Toaster } from "sonner";
import { ErrorBoundary } from "@/components/error-boundary";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { AuthSessionProvider } from "@/components/session-provider";
import { LayoutWrapper } from "@/components/layout-wrapper";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anteiku — Café de especialidad de tueste reciente",
    template: "%s | Anteiku",
  },
  description:
    "Café de especialidad de tueste reciente: Bourbon e Italian Blend en 250g ($24.000), 500g ($36.000) y 1kg ($58.000), molienda a tu medida. Retiro o envío coordinado por WhatsApp.",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    siteName: "Anteiku",
    title: "Anteiku — Café de especialidad de tueste reciente",
    description:
      "Café de especialidad de tueste reciente: Bourbon e Italian Blend en 250g ($24.000), 500g ($36.000) y 1kg ($58.000), molienda a tu medida. Retiro o envío coordinado por WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anteiku — Café de especialidad de tueste reciente",
    description:
      "Café de especialidad de tueste reciente: Bourbon e Italian Blend en 250g, 500g y 1kg, molienda a tu medida. Retiro o envío en CABA y Zona Sur.",
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#b91c1c" },
    { media: "(prefers-color-scheme: dark)", color: "#dc2626" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <AuthSessionProvider>
          <ThemeProvider>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-background focus:text-foreground">
              Saltar al contenido
            </a>
            <LayoutWrapper>
              <main id="main-content" className="flex-1">
                <ErrorBoundary>{children}</ErrorBoundary>
              </main>
            </LayoutWrapper>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--background)",
                  border: "1px solid var(--muted)",
                  color: "var(--foreground)",
                },
              }}
            />
          </ThemeProvider>
        </AuthSessionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
