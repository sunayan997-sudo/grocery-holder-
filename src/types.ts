export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  language: 'en' | 'hi';
  createdAt: any;
  updatedAt: any;
}

export type Priority = 'low' | 'medium' | 'high';

export interface GroceryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  note?: string;
  priority: Priority;
  isCompleted: boolean;
  addedBy: string;
  updatedAt: any;
}

export interface GroceryList {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  createdAt: any;
  updatedAt: any;
}

export interface PantryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate?: any;
  lowStockThreshold: number;
  updatedAt: any;
}

export interface Budget {
  id: string; // month-year format
  limit: number;
  spent: number;
  history: { category: string; amount: number; date: any }[];
  updatedAt: any;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: { name: string; quantity: number; unit: string }[];
  createdAt: any;
}

export type CategoryType = 
  | 'Vegetables'
  | 'Fruits'
  | 'Dairy'
  | 'Snacks'
  | 'Drinks'
  | 'Household'
  | 'Frozen'
  | 'Personal Care'
  | 'Other';

export const CATEGORIES: CategoryType[] = [
  'Vegetables',
  'Fruits',
  'Dairy',
  'Snacks',
  'Drinks',
  'Household',
  'Frozen',
  'Personal Care',
  'Other'
];
