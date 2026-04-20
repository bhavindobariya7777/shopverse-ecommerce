// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  zip?: string;
  createdAt: string;
  loginTime?: string;
}

export interface AuthState {
  userInfo: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Product and Cart Types
export interface Product {
  _id: string | number;
  productName: string;
  price: number | string;
  des: string;
  category?: string;
  img: string;
  quantity?: number;
  color?: string;
  badge?: boolean;
  isNew?: boolean;
  isOld?: boolean;
}

export interface CartState {
  products: Product[];
}

// Redux Store Type
export interface RootState {
  shopverseReducer: AuthState & CartState;
}

// Redux Dispatch Type
export type AppDispatch = any; // Will be properly typed from store

// Navigation Types
export interface NavigationItem {
  _id: number;
  title: string;
  link: string;
}

// Form Validation Types
export interface FormErrors {
  clientName?: string;
  email?: string;
  phone?: string;
  password?: string;
  address?: string;
  city?: string;
  country?: string;
  zip?: string;
}

// API Response Types (for future backend integration)
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignUpData {
  name: string;
  email: string;
  phone?: string;
  password: string;
  address?: string;
  city?: string;
  country?: string;
  zip?: string;
}
