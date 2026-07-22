import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import PostHogInit from "./posthog-init";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "QuadKitchen — Join the Waitlist",
  description:
    "QuadKitchen coordinates the cook your quad already shares. Join the waitlist to be first to run your quad on QuadKitchen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <PostHogInit />
        {children}
      </body>
    </html>
  );
}
