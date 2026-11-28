import type { Metadata } from "next";
import { Space_Grotesk, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sandeep Kumar | AI Engineer & Full-Stack Developer",
  description:
    "Premium portfolio of Sandeep Kumar, AI Engineer and Full-Stack Developer building intelligent products with modern web technologies.",
  keywords: [
    "Sandeep Kumar",
    "AI Engineer",
    "Full-Stack Developer",
    "Next.js portfolio",
    "FastAPI",
    "RAG",
    "LangGraph",
  ],
  openGraph: {
    title: "Sandeep Kumar | AI Engineer & Full-Stack Developer",
    description:
      "Building intelligent systems and crafting digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
