import { Analytics } from "@vercel/analytics/next";
import { cookies } from "next/headers";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/auth/theme-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll"; // استدعاء Lenis
import "./globals.css";
import { CartProvider } from "@/store/cart-context";
import { Navbar } from "@/components/layout/navbar";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { LuxuryCursorGlow } from '@/components/ui/cinematic-motion';
export const metadata: Metadata = {
  title: "VELORA | Beauty, softly made magical",
  description:
    "Join VELORA for a little more glow. Sign up or sign in to your beauty club account.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff0f4" },
    { media: "(prefers-color-scheme: dark)", color: "#080a2c" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storedTheme = (await cookies()).get("velora-theme")?.value;
  const initialTheme = storedTheme === "dark" ? "dark" : "light";

  return (
    <html lang="en" data-theme={initialTheme}>
      <body className="antialiased">
        <ThemeProvider initialTheme={initialTheme}>
          <CartProvider>
            <LuxuryCursorGlow />
            <SmoothScroll>
              <Navbar />
              {children}
            </SmoothScroll>
            <CartDrawer />
          </CartProvider>
          {process.env.NODE_ENV === "production" && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  );
}
