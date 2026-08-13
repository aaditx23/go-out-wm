import type { Metadata } from "next";
import { Antic_Didone, Montserrat } from "next/font/google";
import "./globals.css";

const anticDidone = Antic_Didone({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-antic",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "go-out-wm 👑",
  description: "A royal invitation for a most special Saturday.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anticDidone.variable} ${montserrat.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
