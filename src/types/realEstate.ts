export type PropertyType =
  | 'Condominium'
  | 'House & Lot'
  | 'Townhouse'
  | 'Residential Lot';

export type PropertyStatus = 'Available' | 'Pre-Selling' | 'Reserved';

export type LocationSlug = 'lipa-city' | 'batangas' | 'laguna' | 'cavite' | 'metro-manila';

export type BlueprintMode =
  | 'condo-plan'
  | 'residence-plan'
  | 'townhome-elevation'
  | 'site-plan';

export interface PropertyGalleryFrame {
  id: string;
  label: string;
  caption: string;
  imageSrc?: string;
  blueprintMode?: BlueprintMode;
}

export interface PropertyItem {
  slug: string;
  name: string;
  locationLabel: string;
  locationSlug: LocationSlug;
  provinceGroup: 'lipa-city' | 'batangas' | 'laguna' | 'cavite';
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  floorAreaSqm: number;
  lotAreaSqm?: number;
  featured: boolean;
  primaryImage?: string;
  primaryBlueprint: BlueprintMode;
  summary: string;
  description: string[];
  specifications: { label: string; value: string }[];
  amenities: string[];
  nearbyEstablishments: { name: string; distance: string; category: string }[];
  vicinityHighlights: string;
  gallery: PropertyGalleryFrame[];
}

export interface LocationGuide {
  slug: 'lipa-city' | 'batangas' | 'laguna' | 'cavite';
  name: string;
  regionLabel: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  localInsights: { title: string; body: string }[];
  recommendedCategories: PropertyType[];
  nearbyEstablishments: string[];
  heroImage?: string;
  heroBlueprint: BlueprintMode;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  isoDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  featuredImage?: string;
  blueprintMode: BlueprintMode;
  sections: { heading: string; paragraphs: string[] }[];
  keyTakeaways: string[];
}

export interface SampleTestimonial {
  id: string;
  name: string;
  role: string;
  context: string;
  quote: string;
}

export type AnalyticsEventName =
  | 'property_view'
  | 'property_inquiry_click'
  | 'contact_form_submit'
  | 'whatsapp_click'
  | 'messenger_click'
  | 'phone_click'
  | 'schedule_viewing_submit';
