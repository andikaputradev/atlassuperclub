import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { CustomCursor } from "@/components/layout/CustomCursor";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { NightClubStructuredData } from "@/components/seo/NightClubStructuredData";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  // Peningkatan: Tambahkan authors & generator untuk kredibilitas entitas
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  generator: "Next.js",
  alternates: {
    canonical: "/",
  },
  // Optimasi Mobile dan Appearance
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  themeColor: "#000000", // Menyesuaikan dengan bg-void
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507900/wedding_gallery_bulk/Untitled_design_13_ylvk82.png",
    apple: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507900/wedding_gallery_bulk/Untitled_design_13_ylvk82.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507891/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.47.11_cydchs.jpg",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["https://res.cloudinary.com/doacdf3gx/image/upload/v1783507891/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.47.11_cydchs.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "google-site-verification=KFuImd90h7FDUeZ5rhY6NqQR0tCD70TUR2ILR9jjaq4",
  },
  category: "nightlife",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <head>
        {/* Peningkatan: Preconnect lebih presisi untuk performa LCP/CLS */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        {/* Tambahkan DNS Prefetch untuk stabilitas eksternal */}
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="bg-void font-sans font-light text-white antialiased">
        <NightClubStructuredData />
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}