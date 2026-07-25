import { BusinessProfile, AppSettings, DataHealthSummary } from '../types';

export interface GetSettingsResponse {
  settings: AppSettings | null;
}

export interface UpdateSettingsInput {
  settings: Partial<AppSettings>;
}

export interface UpdateSettingsResponse {
  success: boolean;
  settings: AppSettings;
}

export interface GetBusinessProfileResponse {
  profile: BusinessProfile | null;
}

export interface UpdateBusinessProfileInput {
  profile: Partial<BusinessProfile>;
}

export interface UpdateBusinessProfileResponse {
  success: boolean;
  profile: BusinessProfile;
}

export interface ExportDataInput {
  includeSales?: boolean;
  includeExpenses?: boolean;
  includeCatalog?: boolean;
  includeParties?: boolean;
}

export interface ExportDataResponse {
  success: boolean;
  data: string; // JSON string of DataExportPackage
  filename: string;
}

export interface ImportDataInput {
  data: string; // JSON string of DataExportPackage
  mode: 'merge' | 'replace';
}

export interface ImportDataResponse {
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface ResetDataInput {
  scope: 'all' | 'sales' | 'expenses' | 'catalog' | 'parties';
}

export interface ResetDataResponse {
  success: boolean;
  message?: string;
}

export interface DataHealthResponse {
  health: DataHealthSummary;
}
