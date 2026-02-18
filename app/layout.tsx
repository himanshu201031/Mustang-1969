import type { Metadata } from "next";
import { Anton, Roboto_Slab } from "next/font/google"; // Using Google Fonts directly instead of fontsource for Next.js opt
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: "1969 Mustang | The Legend",
  description: "Experience the golden age of American Muscle.",
};

import { LoadingProvider } from "@/components/LoadingProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${robotoSlab.variable} antialiased bg-charcoal text-vintage-white`}
      >
        <LoadingProvider>
          {children}
        </LoadingProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
