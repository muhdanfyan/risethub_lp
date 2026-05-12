import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Risethub Indonesia | Strategic Research & AI Consultancy",
  description: "Decoding Human Complexity into Strategic Clarity. 10 Years of Research Excellence in Human-Centered Sensemaking and AI Transformation.",
  keywords: ["Strategic Research", "AI Consultancy", "Human-Centered Design", "Sensemaking", "Indonesia AI", "Risethub"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-navy">
        {children}
      </body>
    </html>
  );
}

