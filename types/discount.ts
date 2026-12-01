export interface DiscountItem {
  id: string;
  title: string;
  priceNote: string;
  badge?: string;
  image: string;
  linkText: string;
  linkUrl: string;
  isActive: boolean;
}

export interface DiscountSettings {
  isEnabled: boolean;
  headline: string;
  viewAllText: string;
  viewAllLink: string;
  items: DiscountItem[];
}

