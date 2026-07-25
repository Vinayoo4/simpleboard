export interface BusinessProfile {
  businessName: string;
  ownerName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  tagline?: string;
  currencyCode: string;
  locale: string;
  updatedAt: string;
}

export interface AppSettings {
  defaultPaymentMode?: string;
  allowSplitPayments: boolean;
  allowCustomItems: boolean;
  lowStockWarnings: boolean;
  compactMode: boolean;
  themeMode?: string;
  updatedAt: string;
}

export interface DataExportPackage {
  version: string;
  exportedAt: string;
  businessProfile: BusinessProfile | null;
  appSettings: AppSettings | null;
  sales?: any[]; // Keep any for now as this integrates with other modules
  expenses?: any[];
  catalog?: any[];
  parties?: any[];
  metadata: {
    origin: string;
    description: string;
  };
}

export interface DataHealthSummary {
  lastExportAt?: string;
  totalSalesCount: number;
  totalExpenseCount: number;
  totalCatalogCount: number;
  totalPartyCount: number;
  hasBusinessProfile: boolean;
  warnings: string[];
}
