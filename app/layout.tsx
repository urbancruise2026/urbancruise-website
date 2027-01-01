import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import DeferredFooter from "./components/DeferredFooter";
import { LocationProvider } from "./context/LocationContext";
import SocialMedia from "./components/social-media/SocialMedia";
import OfferPopup from "./components/shared/OfferPopup";
import JsonLdScript from "./components/seo/JsonLdScript";
import ChatWidgetEmbed from "./components/ChatWidgetEmbed";
import BackToTop from "./components/shared/BackToTop";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { createSiteMetadata } from "@/lib/seo";
import { getAvailableLocations } from "@/app/lib/location";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = createSiteMetadata();

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const locations = await getAvailableLocations();

  return (
    <html lang="en">
      <head>
        <JsonLdScript data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body className={`${inter.className} flex flex-col min-h-screen bg-[#F5F2E9]`}>
        <LocationProvider initialLocations={locations}>
          <Navbar />
          {/* <main className="flex-grow pt-28 md:pt-32"> */}
          <main className="flex-grow">
            {children}
          </main>
          <DeferredFooter />
          <SocialMedia />
          <OfferPopup />
          <ChatWidgetEmbed />
          <BackToTop />
        </LocationProvider>
      </body>
    </html>
  );
}
