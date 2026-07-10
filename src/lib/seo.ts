
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.atlassuperclub.com";

export const SITE_URL = rawSiteUrl.replace(/\/$/, "");
export const SITE_NAME = "Atlas Super Club";
export const SITE_TITLE = "Atlas Super Club Bali | Redefining Bali's Ultimate Nightlife Experience";
export const SITE_DESCRIPTION =
  "Atlas Super Club is Bali's premier super club in Seminyak: world-class resident and touring DJs, VVIP bottle service, and a cinematic mainstage production every week.";

export const SITE_KEYWORDS = [
  "Atlas Super Club",
  "Bali nightclub",
  "Seminyak nightclub",
  "Bali super club",
  "VIP table Bali",
  "bottle service Bali",
  "Bali nightlife",
  "best nightclub in Bali",
  "EDM club Bali",
  "Canggu Seminyak nightlife",
  "Bali VIP clubbing experience",
  "luxury nightclub Bali",
  "Bali DJ events today",
  "exclusive party Bali",
  "Atlas Beach Fest club",
  "nightclub near Petitenget",
  "best bottle service Seminyak"
];

export const BUSINESS_INFO = {
  legalName: "Atlas Super Club",
  telephone: "+62-857-2833-7030",
  email: "wahyuandikaputra.co.id@gmail.com",
  streetAddress: "Jl. Petitenget",
  addressLocality: "Seminyak",
  addressRegion: "Bali",
  postalCode: "80361",
  addressCountry: "ID",
  latitude: -8.6858,
  longitude: 115.1561,
  priceRange: "$$$$",
  openingHours: [
    { day: "Tuesday", opens: "22:00", closes: "04:00" },
    { day: "Wednesday", opens: "22:00", closes: "04:00" },
    { day: "Thursday", opens: "22:00", closes: "04:00" },
    { day: "Friday", opens: "22:00", closes: "05:00" },
    { day: "Saturday", opens: "22:00", closes: "05:00" },
    { day: "Sunday", opens: "22:00", closes: "04:00" },
  ],
  logo: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507900/wedding_gallery_bulk/Untitled_design_13_ylvk82.png", 
  image: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507888/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.44_vrguae.jpg",
  paymentAccepted: "Cash, Credit Card, Debit Card, QRIS",
  currenciesAccepted: "IDR",
  hasMap: "https://maps.app.goo.gl/AmUigTfvnHrh2KR7A", 
  maximumAttendeeCapacity: 2000,
  isAccessibleForFree: false,
};

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/w.andikaputraa",
  facebook: "https://www.facebook.com/atlassuperclub", 
  tiktok: "https://www.tiktok.com/@atlassuperclub",
  youtube: "https://www.youtube.com/@atlassuperclub",
  tripAdvisor: "https://www.tripadvisor.com/Profile/atlassuperclub"
};


export const SEO_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export const OPEN_GRAPH = {
  type: "website",
  locale: "en_US",
  alternateLocale: ["id_ID"],
  url: SITE_URL,
  siteName: SITE_NAME,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  images: [
    {
      url: "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507891/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.47.11_cydchs.jpg", // Buat gambar resolusi 1200x630
      width: 1200,
      height: 630,
      alt: "Atlas Super Club Bali Mainstage",
    },
  ],
};

export const TWITTER_CARD = {
  card: "summary_large_image",
  site: "@atlassuperclub", 
  creator: "@atlassuperclub",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  images: ["https://res.cloudinary.com/doacdf3gx/image/upload/v1783507891/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.47.11_cydchs.jpg"],
};


export const generateNightClubSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": ["NightClub", "EntertainmentBusiness"], 
    "@id": `${SITE_URL}/#business`,
    "name": BUSINESS_INFO.legalName,
    "description": SITE_DESCRIPTION,
    "url": SITE_URL,
    "logo": BUSINESS_INFO.logo,
    "image": BUSINESS_INFO.image,
    "telephone": BUSINESS_INFO.telephone,
    "email": BUSINESS_INFO.email,
    "priceRange": BUSINESS_INFO.priceRange,
    "paymentAccepted": BUSINESS_INFO.paymentAccepted,
    "currenciesAccepted": BUSINESS_INFO.currenciesAccepted,
    "hasMap": BUSINESS_INFO.hasMap,
    "maximumAttendeeCapacity": BUSINESS_INFO.maximumAttendeeCapacity,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_INFO.streetAddress,
      "addressLocality": BUSINESS_INFO.addressLocality,
      "addressRegion": BUSINESS_INFO.addressRegion,
      "postalCode": BUSINESS_INFO.postalCode,
      "addressCountry": BUSINESS_INFO.addressCountry,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_INFO.latitude,
      "longitude": BUSINESS_INFO.longitude,
    },
    "openingHoursSpecification": BUSINESS_INFO.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": `https://schema.org/${hours.day}`,
      "opens": hours.opens,
      "closes": hours.closes,
    })),
    "sameAs": Object.values(SOCIAL_LINKS).filter(Boolean), 
  };
};