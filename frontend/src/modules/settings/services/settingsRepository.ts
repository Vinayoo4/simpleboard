import { db } from './db';
import { BusinessProfile, AppSettings } from '../types';

const SINGLETON_ID = 'singleton';

export const settingsRepository = {
  async getBusinessProfile(): Promise<BusinessProfile | null> {
    const profile = await db.businessProfile.get(SINGLETON_ID);
    return profile || null;
  },

  async updateBusinessProfile(profile: BusinessProfile): Promise<BusinessProfile> {
    await db.businessProfile.put({ ...profile, id: SINGLETON_ID } as any);
    return profile;
  },

  async getAppSettings(): Promise<AppSettings | null> {
    const settings = await db.appSettings.get(SINGLETON_ID);
    return settings || null;
  },

  async updateAppSettings(settings: AppSettings): Promise<AppSettings> {
    await db.appSettings.put({ ...settings, id: SINGLETON_ID } as any);
    return settings;
  },

  // Export all module data - hooks for DataHealth & Export
  async getAllSales(): Promise<any[]> {
    return db.sales.toArray();
  },

  async getAllExpenses(): Promise<any[]> {
    return db.expenses.toArray();
  },

  async getAllCatalog(): Promise<any[]> {
    return db.catalog.toArray();
  },

  async getAllParties(): Promise<any[]> {
    return db.parties.toArray();
  },

  // Import all module data (Replace)
  async clearAndSetSales(items: any[]) {
    await db.transaction('rw', db.sales, async () => {
      await db.sales.clear();
      if (items && items.length > 0) await db.sales.bulkAdd(items);
    });
  },

  async clearAndSetExpenses(items: any[]) {
    await db.transaction('rw', db.expenses, async () => {
      await db.expenses.clear();
      if (items && items.length > 0) await db.expenses.bulkAdd(items);
    });
  },

  async clearAndSetCatalog(items: any[]) {
    await db.transaction('rw', db.catalog, async () => {
      await db.catalog.clear();
      if (items && items.length > 0) await db.catalog.bulkAdd(items);
    });
  },

  async clearAndSetParties(items: any[]) {
    await db.transaction('rw', db.parties, async () => {
      await db.parties.clear();
      if (items && items.length > 0) await db.parties.bulkAdd(items);
    });
  },

  // Import module data (Merge)
  async mergeSales(items: any[]) {
    if (items && items.length > 0) await db.sales.bulkPut(items);
  },
  async mergeExpenses(items: any[]) {
    if (items && items.length > 0) await db.expenses.bulkPut(items);
  },
  async mergeCatalog(items: any[]) {
    if (items && items.length > 0) await db.catalog.bulkPut(items);
  },
  async mergeParties(items: any[]) {
    if (items && items.length > 0) await db.parties.bulkPut(items);
  },

  // Counts for health summary
  async getCounts() {
    return {
      sales: await db.sales.count(),
      expenses: await db.expenses.count(),
      catalog: await db.catalog.count(),
      parties: await db.parties.count()
    };
  },

  async resetScope(scope: 'all' | 'sales' | 'expenses' | 'catalog' | 'parties') {
    if (scope === 'all' || scope === 'sales') await db.sales.clear();
    if (scope === 'all' || scope === 'expenses') await db.expenses.clear();
    if (scope === 'all' || scope === 'catalog') await db.catalog.clear();
    if (scope === 'all' || scope === 'parties') await db.parties.clear();
    if (scope === 'all') {
      await db.businessProfile.clear();
      await db.appSettings.clear();
    }
  }
};
