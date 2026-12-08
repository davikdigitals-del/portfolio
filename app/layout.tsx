import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PreloaderWrapper from "@/components/PreloaderWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Website Designer, Developer & Google Ads Manager | Ajibola Gbenga Joseph",
  description: "Ajibola Gbenga Joseph designs and develops custom websites and manages Google Ads campaigns to help businesses reach customers, generate enquiries, and grow online. Based in Nigeria, working worldwide.",
  keywords: "website designer, website developer, Google Ads manager, Google Ads management, Google Ads campaigns, website design, website development, web designer, web developer, freelance website designer, freelance website developer, custom website design, custom website development, website designer Nigeria, website developer Nigeria, Google Ads specialist Nigeria, e-commerce website designer, landing page designer, responsive website designer, WordPress website designer, React website developer, website redesign",
  authors: [{ name: "Ajibola Gbenga Joseph" }],
  openGraph: {
    siteName: "Ajibola Gbenga Joseph",
    title: "Website Designer, Developer & Google Ads Manager | Ajibola Gbenga Joseph",
    description: "Custom website design and development, plus Google Ads campaign management to reach customers and grow your business. Based in Nigeria, serving clients worldwide.",
    url: "https://ajibolagbengajoseph.site/",
    images: [
      {
        url: "https://ajibolagbengajoseph.site/me.webp",
        alt: "Ajibola Gbenga Joseph — Website Designer & Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Designer, Developer & Google Ads Manager | Ajibola Gbenga Joseph",
    description: "Website design, development, and Google Ads management for businesses worldwide.",
    images: ["https://ajibolagbengajoseph.site/me.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <PreloaderWrapper>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </PreloaderWrapper>
      </body>
    </html>
  );
}
