import { BusinessProfile, AppSettings, DataExportPackage, DataHealthSummary } from '../types';

export const settingsDomain = {
  validateBusinessProfile(profile: Partial<BusinessProfile>): BusinessProfile {
    return {
      businessName: profile.businessName?.trim() || 'My Business',
      ownerName: profile.ownerName?.trim(),
      phone: profile.phone?.trim(),
      email: profile.email?.trim(),
      address: profile.address?.trim(),
      city: profile.city?.trim(),
      state: profile.state?.trim(),
      pincode: profile.pincode?.trim(),
      tagline: profile.tagline?.trim(),
      currencyCode: profile.currencyCode?.trim().toUpperCase() || 'USD',
      locale: profile.locale?.trim() || 'en-US',
      updatedAt: new Date().toISOString()
    };
  },

  normalizeSettingsInput(settings: Partial<AppSettings>): AppSettings {
    return {
      defaultPaymentMode: settings.defaultPaymentMode,
      allowSplitPayments: settings.allowSplitPayments ?? false,
      allowCustomItems: settings.allowCustomItems ?? true,
      lowStockWarnings: settings.lowStockWarnings ?? true,
      compactMode: settings.compactMode ?? false,
      themeMode: settings.themeMode || 'light',
      updatedAt: new Date().toISOString()
    };
  },

  buildExportPackage(
    businessProfile: BusinessProfile | null,
    appSettings: AppSettings | null,
    sales?: any[],
    expenses?: any[],
    catalog?: any[],
    parties?: any[]
  ): DataExportPackage {
    return {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      businessProfile,
      appSettings,
      sales,
      expenses,
      catalog,
      parties,
      metadata: {
        origin: 'SALTEDHASH Business OS',
        description: 'Local Business Data Export'
      }
    };
  },

  validateImportPackage(data: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    if (!data || typeof data !== 'object') {
      errors.push('Invalid JSON structure');
      return { valid: false, errors };
    }

    if (data.version !== '1.0') {
      errors.push('Unsupported export version');
    }

    if (!data.metadata || data.metadata.origin !== 'SALTEDHASH Business OS') {
      errors.push('Unrecognized origin metadata');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  },

  buildDataHealthSummary(
    profile: BusinessProfile | null,
    counts: { sales: number; expenses: number; catalog: number; parties: number },
    lastExportAt?: string
  ): DataHealthSummary {
    const warnings: string[] = [];
    if (!profile || !profile.businessName || profile.businessName === 'My Business') {
      warnings.push('Business profile is incomplete.');
    }

    if (lastExportAt) {
      const daysSinceExport = (Date.now() - new Date(lastExportAt).getTime()) / (1000 * 60 * 60 * 24);
      if (daysSinceExport > 30) {
        warnings.push('It has been more than 30 days since your last backup.');
      }
    } else {
      warnings.push('You have never exported a backup.');
    }

    return {
      lastExportAt,
      totalSalesCount: counts.sales,
      totalExpenseCount: counts.expenses,
      totalCatalogCount: counts.catalog,
      totalPartyCount: counts.parties,
      hasBusinessProfile: !!profile,
      warnings
    };
  }
};
