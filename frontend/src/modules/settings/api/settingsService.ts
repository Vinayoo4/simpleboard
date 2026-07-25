import { SettingsServiceContract } from './contracts';
import {
  GetSettingsResponse,
  UpdateSettingsInput,
  UpdateSettingsResponse,
  GetBusinessProfileResponse,
  UpdateBusinessProfileInput,
  UpdateBusinessProfileResponse,
  ExportDataInput,
  ExportDataResponse,
  ImportDataInput,
  ImportDataResponse,
  ResetDataInput,
  ResetDataResponse,
  DataHealthResponse
} from './dto';
import { settingsRepository } from '../services/settingsRepository';
import { settingsDomain } from '../services/settingsDomain';
import { AppSettings, BusinessProfile } from '../types';
import { format } from 'date-fns';

class SettingsService implements SettingsServiceContract {
  async getSettings(): Promise<GetSettingsResponse> {
    const settings = await settingsRepository.getAppSettings();
    return { settings };
  }

  async updateSettings(input: UpdateSettingsInput): Promise<UpdateSettingsResponse> {
    const normalized = settingsDomain.normalizeSettingsInput(input.settings);
    const existing = await settingsRepository.getAppSettings();
    const finalSettings = { ...existing, ...normalized } as AppSettings;
    await settingsRepository.updateAppSettings(finalSettings);
    return { success: true, settings: finalSettings };
  }

  async getBusinessProfile(): Promise<GetBusinessProfileResponse> {
    const profile = await settingsRepository.getBusinessProfile();
    return { profile };
  }

  async updateBusinessProfile(input: UpdateBusinessProfileInput): Promise<UpdateBusinessProfileResponse> {
    const validated = settingsDomain.validateBusinessProfile(input.profile);
    const existing = await settingsRepository.getBusinessProfile();
    const finalProfile = { ...existing, ...validated } as BusinessProfile;
    await settingsRepository.updateBusinessProfile(finalProfile);
    return { success: true, profile: finalProfile };
  }

  async exportData(input?: ExportDataInput): Promise<ExportDataResponse> {
    const profile = await settingsRepository.getBusinessProfile();
    const settings = await settingsRepository.getAppSettings();

    let sales, expenses, catalog, parties;
    if (input?.includeSales !== false) sales = await settingsRepository.getAllSales();
    if (input?.includeExpenses !== false) expenses = await settingsRepository.getAllExpenses();
    if (input?.includeCatalog !== false) catalog = await settingsRepository.getAllCatalog();
    if (input?.includeParties !== false) parties = await settingsRepository.getAllParties();

    const packageData = settingsDomain.buildExportPackage(profile, settings, sales, expenses, catalog, parties);
    const jsonString = JSON.stringify(packageData, null, 2);

    // Save last export date to localstorage for health tracking as it's metadata
    localStorage.setItem('saltedhash_last_export', new Date().toISOString());

    const timestamp = format(new Date(), 'yyyyMMdd_HHmmss');
    const safeName = profile?.businessName?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'business';

    return {
      success: true,
      data: jsonString,
      filename: `${safeName}_backup_${timestamp}.json`
    };
  }

  async importData(input: ImportDataInput): Promise<ImportDataResponse> {
    try {
      const data = JSON.parse(input.data);
      const validation = settingsDomain.validateImportPackage(data);

      if (!validation.valid) {
        return { success: false, errors: validation.errors };
      }

      if (data.businessProfile) {
        await settingsRepository.updateBusinessProfile(data.businessProfile);
      }
      if (data.appSettings) {
        await settingsRepository.updateAppSettings(data.appSettings);
      }

      if (input.mode === 'replace') {
        if (data.sales) await settingsRepository.clearAndSetSales(data.sales);
        if (data.expenses) await settingsRepository.clearAndSetExpenses(data.expenses);
        if (data.catalog) await settingsRepository.clearAndSetCatalog(data.catalog);
        if (data.parties) await settingsRepository.clearAndSetParties(data.parties);
      } else if (input.mode === 'merge') {
        if (data.sales) await settingsRepository.mergeSales(data.sales);
        if (data.expenses) await settingsRepository.mergeExpenses(data.expenses);
        if (data.catalog) await settingsRepository.mergeCatalog(data.catalog);
        if (data.parties) await settingsRepository.mergeParties(data.parties);
      }

      return { success: true, message: 'Import successful' };
    } catch (e) {
      return { success: false, errors: ['Failed to parse JSON file'] };
    }
  }

  async resetData(input: ResetDataInput): Promise<ResetDataResponse> {
    await settingsRepository.resetScope(input.scope);
    return { success: true, message: `Successfully reset ${input.scope} data.` };
  }

  async getDataHealth(): Promise<DataHealthResponse> {
    const profile = await settingsRepository.getBusinessProfile();
    const counts = await settingsRepository.getCounts();
    const lastExportAt = localStorage.getItem('saltedhash_last_export') || undefined;

    const health = settingsDomain.buildDataHealthSummary(profile, counts, lastExportAt);
    return { health };
  }
}

export const settingsService = new SettingsService();
