import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";
import TopLoader from "@/components/ui/TopLoader";
import Announcement from "@/components/ui/AnnouncementSection";
import HeaderServer from "@/components/ui/HeaderServer";
// import Header from "@/components/ui/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "New Sauna App",
  description:
    "Enjoy an effortless experience with fully equipped DIY sauna packages, designed to fit your lifestyle at home",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="hydrated">
      <body>
        <TopLoader />
        {/*Announcement Section */}
        <Announcement />
        {/* Header */}
        {/* <Header /> */}
        <HeaderServer />
        {children}
      </body>
    </html>
  );
}
