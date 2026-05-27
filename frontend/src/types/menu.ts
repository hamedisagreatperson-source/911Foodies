export interface MenuCategory {
  id: string;
  name: string;
  nameAr?: string;
  nameFr?: string;
  description?: string;
  image?: string;
  sortOrder: number;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  nameAr?: string;
  nameFr?: string;
  description?: string;
  descriptionAr?: string;
  images: string[];
  price: number;
  originalPrice?: number;
  calories?: number;
  prepTime?: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isNew: boolean;
  isSpicy: boolean;
  isVegetarian: boolean;
  isHalal: boolean;
  tags: string[];
  rating: number;
  ratingCount: number;
  category?: { id: string; name: string; nameAr?: string };
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  customizations?: Record<string, unknown>;
  notes?: string;
}
