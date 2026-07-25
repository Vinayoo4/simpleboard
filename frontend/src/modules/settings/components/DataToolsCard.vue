<template>
  <div class="space-y-6">
    <!-- Data Health Overview -->
    <div v-if="health" class="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center">
        <Activity class="w-5 h-5 mr-2 text-blue-500" />
        Data Health
      </h3>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div class="bg-gray-50 p-3 rounded text-center">
          <div class="text-2xl font-semibold text-gray-800">{{ health.totalSalesCount }}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wider">Sales</div>
        </div>
        <div class="bg-gray-50 p-3 rounded text-center">
          <div class="text-2xl font-semibold text-gray-800">{{ health.totalExpenseCount }}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wider">Expenses</div>
        </div>
        <div class="bg-gray-50 p-3 rounded text-center">
          <div class="text-2xl font-semibold text-gray-800">{{ health.totalCatalogCount }}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wider">Catalog</div>
        </div>
        <div class="bg-gray-50 p-3 rounded text-center">
          <div class="text-2xl font-semibold text-gray-800">{{ health.totalPartyCount }}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wider">Parties</div>
        </div>
      </div>

      <div v-if="health.warnings.length > 0" class="bg-amber-50 p-3 rounded border border-amber-200">
        <div class="flex items-start">
          <AlertTriangle class="w-5 h-5 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <h4 class="text-sm font-medium text-amber-800">Attention Needed</h4>
            <ul class="mt-1 list-disc list-inside text-sm text-amber-700">
              <li v-for="(warning, idx) in health.warnings" :key="idx">{{ warning }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div v-else class="text-sm text-green-600 flex items-center mt-2">
        <CheckCircle class="w-4 h-4 mr-1" />
        All data looks healthy.
      </div>
    </div>

    <!-- Export / Import -->
    <div class="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 class="text-lg font-medium text-gray-900 mb-4 flex items-center">
        <Database class="w-5 h-5 mr-2 text-gray-500" />
        Backup & Restore
      </h3>

      <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-4">
          <div class="mb-3 md:mb-0">
            <h4 class="text-sm font-medium text-gray-800">Export Backup</h4>
            <p class="text-xs text-gray-500 mt-1">Download a JSON package of all your business data.</p>
          </div>
          <button @click="emit('export')" :disabled="isLoading" class="flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 w-full md:w-auto">
            <Download class="w-4 h-4 mr-2" />
            Export Data
          </button>
        </div>

        <div class="flex flex-col md:flex-row md:items-center justify-between pb-2">
          <div class="mb-3 md:mb-0">
            <h4 class="text-sm font-medium text-gray-800">Import Backup</h4>
            <p class="text-xs text-gray-500 mt-1">Restore from a previous JSON package.</p>
          </div>
          <div class="flex items-center space-x-2 w-full md:w-auto">
            <select v-model="importMode" class="text-sm border-gray-300 rounded-md py-2 px-3 bg-white">
              <option value="merge">Merge</option>
              <option value="replace">Replace All</option>
            </select>
            <input type="file" ref="fileInput" accept=".json" class="hidden" @change="handleFileChange" />
            <button @click="triggerFileInput" :disabled="isLoading" class="flex-1 md:flex-none flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50">
              <Upload class="w-4 h-4 mr-2" />
              Import
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="bg-red-50 p-4 md:p-6 rounded-lg border border-red-100">
      <h3 class="text-lg font-medium text-red-800 mb-4 flex items-center">
        <Trash2 class="w-5 h-5 mr-2 text-red-600" />
        Danger Zone
      </h3>

      <p class="text-sm text-red-700 mb-4">Resetting data cannot be undone. Please ensure you have a backup before proceeding.</p>

      <div class="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3">
        <select v-model="resetScope" class="w-full sm:w-auto text-sm border-red-300 text-red-900 rounded-md py-2 px-3 bg-white focus:ring-red-500 focus:border-red-500">
          <option value="sales">Reset Sales Only</option>
          <option value="expenses">Reset Expenses Only</option>
          <option value="catalog">Reset Catalog Only</option>
          <option value="parties">Reset Parties Only</option>
          <option value="all">Reset ALL Business Data</option>
        </select>

        <button @click="confirmReset" :disabled="isLoading" class="w-full sm:w-auto flex justify-center items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 disabled:opacity-50">
          Execute Reset
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Download, Upload, Trash2, Activity, AlertTriangle, CheckCircle, Database } from 'lucide-vue-next';
import { DataHealthSummary } from '../types';

defineProps<{
  health: DataHealthSummary | null;
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'export'): void;
  (e: 'import', file: File, mode: 'merge' | 'replace'): void;
  (e: 'reset', scope: 'all' | 'sales' | 'expenses' | 'catalog' | 'parties'): void;
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const importMode = ref<'merge' | 'replace'>('merge');
const resetScope = ref<'all' | 'sales' | 'expenses' | 'catalog' | 'parties'>('sales');

const triggerFileInput = () => {
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    emit('import', target.files[0], importMode.value);
    target.value = ''; // Reset input
  }
};

const confirmReset = () => {
  const isAll = resetScope.value === 'all';
  const msg = isAll
    ? 'Are you absolutely sure you want to delete ALL business data? This action cannot be undone.'
    : `Are you sure you want to delete all ${resetScope.value}? This cannot be undone.`;

  if (window.confirm(msg)) {
    emit('reset', resetScope.value);
  }
};
</script>
