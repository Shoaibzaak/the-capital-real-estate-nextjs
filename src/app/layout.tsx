import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AiAssistant from "@/components/AiAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "The Capital Real Estate | Buy, Sell Property in Gujranwala",
  description:
    "The Capital Real Estate — buy, sell and invest in property in DHA Gujranwala and 6 more Gujranwala areas. Plots, files, houses and consultancy.",
  keywords: ["real estate Gujranwala", "DHA Gujranwala", "Ajwa City Gujranwala", "DC Colony Gujranwala", "Citi Housing Gujranwala", "buy property Pakistan"],
  openGraph: {
    title: "The Capital Real Estate | Buy, Sell Property in Gujranwala",
    description: "Buy, sell and invest in property in Gujranwala with The Capital Real Estate.",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Free AI chat assistant — answers from the site's static data, no API key needed */}
        <AiAssistant />
        {/* WhatsApp — floating bottom-left, opposite the chat assistant */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
