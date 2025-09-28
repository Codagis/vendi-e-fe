// Define the page type for better type safety
export type PageType = 
  | 'dashboard'
  | 'plans'
  | 'companies'
  | 'stores'
  | 'people'
  | 'profiles'
  | 'segments'
  | 'products'
  | 'batches'
  | 'inventory'
  | 'orders'
  | 'suppliers'
  | 'purchases'
  | 'analytics'
  | 'website'
  | 'notifications';

// Common component props interfaces
export interface MenuItem {
  id: PageType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface MenuSection {
  section: string;
  items: MenuItem[];
}

// Dashboard specific types
export interface KPIData {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}
