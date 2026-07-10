export interface NavLink {
  label: string;
  href: string;
}

export interface FeaturedItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export interface MenuLineItem {
  name: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuLineItem[];
}

export interface VipPackage {
  id: string;
  tier: string;
  title: string;
  price: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  className: string;
}
