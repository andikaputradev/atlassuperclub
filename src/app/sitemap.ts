import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Gunakan satu referensi waktu untuk konsistensi seluruh rute saat sitemap di-generate
  const currentDate = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: currentDate,
      // Ubah dari "weekly" ke "always" atau "daily" karena klub sering update event/flyer
      changeFrequency: "daily", 
      priority: 1.0, // Prioritas absolut tertinggi
    },
    // ====================================================================
    // TAMBAHAN PRESISI: Rute standar untuk Super Club 
    // Hapus, biarkan, atau sesuaikan jika rute ini belum ada di aplikasi
    // ====================================================================
    {
      url: `${SITE_URL}/events`,
      lastModified: currentDate,
      changeFrequency: "daily", // Halaman event paling sering berubah
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/vip-tables`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8, // Halaman konversi utama
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}