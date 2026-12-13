export interface MainSausageItem {
  id: string;
  name: string;
  price: number;
  isFavorite?: boolean;
  isVegan: boolean;
  dietary: 'veg' | 'non-veg';
  description: string;
  colorHex: string;
  wrapStyle: 'classic' | 'bacon' | 'egg' | 'vegan';
}

export interface SideMenuItem {
  id: string;
  name: string;
  pieceCount?: string;
  price: number;
  isFavorite?: boolean;
  isVegan: boolean;
  dietary: 'veg' | 'non-veg';
}

export interface SauceMenuItem {
  id: string;
  name: string;
  isFavorite?: boolean;
  isVegan: boolean;
  colorHex: string;
}

export interface ToppingMenuItem {
  id: string;
  name: string;
  price: number;
  isFavorite?: boolean;
  isVegan: boolean;
  dietary: 'veg' | 'non-veg';
  colorHex: string;
}

export interface SeasoningMenuItem {
  id: string;
  name: string;
  price: number;
  isVegan: boolean;
  colorHex: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  rating: number;
  quote: string;
  highlightTag: string;
}
