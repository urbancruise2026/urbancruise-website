import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NotFound from "./not-found";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "404 - Page Not Found | Urban Cruise",
  description: "The page you are looking for does not exist or has been moved.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#F5F2E9]`}>
        <NotFound />
      </body>
    </html>
  );
}
