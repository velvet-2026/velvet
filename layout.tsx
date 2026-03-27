import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import CustomCursor from "../components/CustomCursor";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Velvet Agency",
  description: "AI-powered design and printing solutions for businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className={`${montserrat.className} antialiased bg-[#0F0F0F] text-white`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
