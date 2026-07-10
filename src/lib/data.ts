import type {
  FeaturedItem,
  GalleryImage,
  MenuCategory,
  NavLink,
  Testimonial,
  VipPackage,
} from "@/types";

const IMAGE_COCKTAIL = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507882/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.19_tj7fih.jpg";
const IMAGE_SPIRIT = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507883/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.24_bjbtnh.jpg";
const IMAGE_CHAMPAGNE = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507885/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.30_faseo4.jpg";
const IMAGE_BOTTLE = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507887/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.36_ibehvt.jpg";
const IMAGE_HERO_BG = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783663400/wedding_gallery_bulk/restaurant_bg_ib6vrt.jpg";

export const HERO_BACKGROUND_IMAGE = IMAGE_HERO_BG;
export const HERO_VIDEO_SRC = "https://res.cloudinary.com/doacdf3gx/video/upload/v1783663396/wedding_gallery_bulk/cinematic_wsborv.mp4";
export const ABOUT_IMAGE = "https://res.cloudinary.com/doacdf3gx/image/upload/v1783507888/wedding_gallery_bulk/ChatGPT_Image_8_Jul_2026_17.46.44_vrguae.jpg";

export const NAV_LINKS: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "VIP Tables", href: "#vip" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
];

export const FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: "atlas-old-fashioned",
    name: "Atlas Old Fashioned",
    price: "Rp 185.000",
    description: "Barrel-aged bourbon, torched orange oleo, and a whisper of Balinese long pepper.",
    image: IMAGE_COCKTAIL,
  },
  {
    id: "golden-hour-spritz",
    name: "Golden Hour Spritz",
    price: "Rp 195.000",
    description: "Saffron-infused gin, yuzu, and prosecco, finished tableside with edible gold leaf.",
    image: IMAGE_SPIRIT,
  },
  {
    id: "dom-perignon-vintage",
    name: "Dom Pérignon Vintage",
    price: "Rp 4.850.000",
    description: "The house's flagship vintage, presented in a private ice-carved service.",
    image: IMAGE_CHAMPAGNE,
  },
  {
    id: "hennessy-paradis",
    name: "Hennessy Paradis",
    price: "Rp 13.500.000",
    description: "A rare cognac blend reserved for Atlas's most discerning guests, delivered with a sparkler procession.",
    image: IMAGE_BOTTLE,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-cocktails",
    title: "Signature Cocktails",
    items: [
      { name: "Atlas Old Fashioned", price: "Rp 185.000" },
      { name: "Golden Hour Spritz", price: "Rp 195.000" },
      { name: "Midnight Negroni", price: "Rp 175.000" },
      { name: "Smoke & Amber", price: "Rp 210.000" },
      { name: "Bali Sour", price: "Rp 165.000" },
    ],
  },
  {
    id: "premium-spirits",
    title: "Premium Spirits",
    items: [
      { name: "Hennessy Paradis", price: "Rp 13.500.000" },
      { name: "Louis XIII", price: "Rp 32.000.000" },
      { name: "Grey Goose Magnum", price: "Rp 3.750.000" },
      { name: "Belvedere", price: "Rp 3.200.000" },
    ],
  },
  {
    id: "champagne-reserves",
    title: "Champagne Reserves",
    items: [
      { name: "Dom Pérignon Vintage", price: "Rp 4.850.000" },
      { name: "Moët Ice Impérial", price: "Rp 3.400.000" },
      { name: "Armand de Brignac", price: "Rp 18.500.000" },
      { name: "Krug Grande Cuvée", price: "Rp 7.200.000" },
    ],
  },
];

export const VIP_PACKAGES: VipPackage[] = [
  {
    id: "backstage-vip",
    tier: "Tier I",
    title: "Backstage VIP",
    price: "Starting at Rp 25.000.000 / table",
    description: "Private backstage access with direct sightlines to the DJ booth and a dedicated bottle host.",
    features: [
      "Dedicated VIP host",
      "2 premium bottles included",
      "Direct DJ booth access",
      "Private entrance",
    ],
  },
  {
    id: "mainstage-sofa",
    tier: "Tier II",
    title: "Mainstage Sofa",
    price: "Starting at Rp 18.000.000 / table",
    description: "Front-row sofa seating on the mainstage floor, engineered for maximum energy.",
    features: [
      "Mainstage floor seating",
      "1 premium bottle included",
      "Dedicated service staff",
      "Up to 8 guests",
    ],
  },
  {
    id: "mezzanine-lounge",
    tier: "Tier III",
    title: "Mezzanine Lounge",
    price: "Starting at Rp 12.000.000 / table",
    description: "An elevated, semi-private lounge overlooking the entire club floor.",
    features: [
      "Elevated lounge seating",
      "Priority entry",
      "Bottle service menu access",
      "Up to 6 guests",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "kaito-reyes",
    quote:
      "Every set I've played at Atlas has felt like performing inside a film. The lighting rig reads the crowd better than most promoters do.",
    name: "Kaito Reyes",
    role: "Resident DJ, Ibiza Rocks Collective",
  },
  {
    id: "serena-alvez",
    quote:
      "Atlas is the rare club that photographs exactly as good as it feels to stand inside. Bali's skyline finally has a nightlife anchor worth the flight.",
    name: "Serena Alvez",
    role: "Editor-in-Chief, Nightlife Pulse Magazine",
  },
  {
    id: "marcus-odim",
    quote:
      "The sound system is tuned like a listening room, not a warehouse. I've asked my agent to book me back every season.",
    name: "Marcus Odim",
    role: "Touring DJ & Producer",
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "gallery-mainstage",
    src: IMAGE_HERO_BG,
    alt: "Atlas Super Club mainstage under full laser production",
    caption: "Mainstage energy",
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    id: "gallery-bottle-service",
    src: IMAGE_BOTTLE,
    alt: "VVIP bottle presentation with sparkler procession",
    caption: "VVIP bottle presentation",
    className: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: "gallery-champagne",
    src: IMAGE_CHAMPAGNE,
    alt: "Champagne reserve service at a VIP table",
    caption: "Champagne reserve service",
    className: "lg:col-span-1 lg:row-span-2",
  },
  {
    id: "gallery-cocktail",
    src: IMAGE_COCKTAIL,
    alt: "Signature cocktail preparation at the Atlas bar",
    caption: "Signature serves",
    className: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: "gallery-spirit",
    src: IMAGE_SPIRIT,
    alt: "Premium spirit pour under gold accent lighting",
    caption: "Gold hour pours",
    className: "lg:col-span-1 lg:row-span-1",
  },
];

export const RESERVATION_TIME_SLOTS: string[] = [
  "22:00",
  "22:30",
  "23:00",
  "23:30",
  "00:00",
  "00:30",
  "01:00",
  "01:30",
];
