import type { Metadata } from "next";
import { Rajdhani } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
});

export const metadata: Metadata = {
  title: "ML5v5 | Professional Tournament Platform",
  description: "Join 5v5 Mobile Legends tournaments, host your own matches, and claim your glory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#6A1B9A",
          colorBackground: "#020617",
          colorText: "#ffffff",
        },
      }}
    >
      <html lang="en" className="dark">
        <body className={`${rajdhani.variable} font-sans antialiased bg-background`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
