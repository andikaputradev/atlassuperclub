import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Diubah menjadi array untuk menargetkan User-Agent spesifik
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",       // Jangan biarkan bot merayapi file build internal
          "/admin/",       // Amankan rute admin dari mesin pencari
          "/private/",     // Amankan rute privat
          "/*.json$",      // Cegah index file data mentah
        ],
      },
      {
        // Karpet merah khusus untuk Googlebot
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/_next/"],
        crawlDelay: 1, // Opsional: Mencegah server overload jika di-crawl terlalu agresif
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}