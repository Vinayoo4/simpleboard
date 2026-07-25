import { ref, onMounted } from 'vue';
import { settingsService } from '../api/settingsService';
import { BusinessProfile, AppSettings, DataHealthSummary } from '../types';

export function useSettings() {
  const businessProfile = ref<BusinessProfile | null>(null);
  const appSettings = ref<AppSettings | null>(null);
  const health = ref<DataHealthSummary | null>(null);

  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const successMessage = ref<string | null>(null);

  const clearMessages = () => {
    error.value = null;
    successMessage.value = null;
  };

  const loadAll = async () => {
    isLoading.value = true;
    clearMessages();
    try {
      const [profileRes, settingsRes, healthRes] = await Promise.all([
        settingsService.getBusinessProfile(),
        settingsService.getSettings(),
        settingsService.getDataHealth()
      ]);

      businessProfile.value = profileRes.profile;
      appSettings.value = settingsRes.settings;
      health.value = healthRes.health;
    } catch (err: any) {
      error.value = err.message || 'Failed to load settings';
    } finally {
      isLoading.value = false;
    }
  };

  const saveBusinessProfile = async (profile: Partial<BusinessProfile>) => {
    isLoading.value = true;
    clearMessages();
    try {
      const res = await settingsService.updateBusinessProfile({ profile });
      businessProfile.value = res.profile;
      successMessage.value = 'Business profile updated.';
      await refreshHealth();
    } catch (err: any) {
      error.value = err.message || 'Failed to save profile';
    } finally {
      isLoading.value = false;
    }
  };

  const saveAppSettings = async (settings: Partial<AppSettings>) => {
    isLoading.value = true;
    clearMessages();
    try {
      const res = await settingsService.updateSettings({ settings });
      appSettings.value = res.settings;
      successMessage.value = 'Settings updated.';
    } catch (err: any) {
      error.value = err.message || 'Failed to save settings';
    } finally {
      isLoading.value = false;
    }
  };

  const refreshHealth = async () => {
    const res = await settingsService.getDataHealth();
    health.value = res.health;
  };

  const exportData = async () => {
    isLoading.value = true;
    clearMessages();
    try {
      const res = await settingsService.exportData();
      if (res.success) {
        const blob = new Blob([res.data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = res.filename;
        a.click();
        URL.revokeObjectURL(url);
        successMessage.value = 'Export downloaded successfully.';
        await refreshHealth();
      }
    } catch (err: any) {
      error.value = err.message || 'Export failed';
    } finally {
      isLoading.value = false;
    }
  };

  const importData = async (file: File, mode: 'merge' | 'replace') => {
    isLoading.value = true;
    clearMessages();
    try {
      const text = await file.text();
      const res = await settingsService.importData({ data: text, mode });
      if (res.success) {
        successMessage.value = 'Import successful. Reloading data...';
        await loadAll();
      } else {
        error.value = res.errors?.join(', ') || 'Import failed.';
      }
    } catch (err: any) {
      error.value = 'Invalid file or structure.';
    } finally {
      isLoading.value = false;
    }
  };

  const resetData = async (scope: 'all' | 'sales' | 'expenses' | 'catalog' | 'parties') => {
    isLoading.value = true;
    clearMessages();
    try {
      const res = await settingsService.resetData({ scope });
      if (res.success) {
        successMessage.value = res.message || 'Reset complete.';
        await loadAll();
      }
    } catch (err: any) {
      error.value = err.message || 'Reset failed';
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadAll();
  });

  return {
    businessProfile,
    appSettings,
    health,
    isLoading,
    error,
    successMessage,
    saveBusinessProfile,
    saveAppSettings,
    exportData,
    importData,
    resetData,
    clearMessages
  };
}
