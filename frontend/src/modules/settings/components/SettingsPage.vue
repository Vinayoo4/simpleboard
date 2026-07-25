<template>
  <div class="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-semibold text-gray-900">Settings & Data</h1>
        <p class="mt-1 text-sm text-gray-500">Manage your business profile, preferences, and data backups.</p>
      </div>
    </div>

    <!-- Status Messages -->
    <div v-if="error" class="mb-6 rounded-md bg-red-50 p-4 border border-red-200">
      <div class="flex">
        <div class="flex-shrink-0">
          <AlertCircle class="h-5 w-5 text-red-400" aria-hidden="true" />
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">Error</h3>
          <div class="mt-2 text-sm text-red-700">
            <p>{{ error }}</p>
          </div>
        </div>
        <div class="ml-auto pl-3">
          <div class="-mx-1.5 -my-1.5">
            <button @click="clearMessages" type="button" class="inline-flex rounded-md bg-red-50 p-1.5 text-red-500 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-red-50">
              <span class="sr-only">Dismiss</span>
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="successMessage" class="mb-6 rounded-md bg-green-50 p-4 border border-green-200">
      <div class="flex">
        <div class="flex-shrink-0">
          <CheckCircle2 class="h-5 w-5 text-green-400" aria-hidden="true" />
        </div>
        <div class="ml-3">
          <p class="text-sm font-medium text-green-800">{{ successMessage }}</p>
        </div>
        <div class="ml-auto pl-3">
          <div class="-mx-1.5 -my-1.5">
            <button @click="clearMessages" type="button" class="inline-flex rounded-md bg-green-50 p-1.5 text-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50">
              <span class="sr-only">Dismiss</span>
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column: Forms -->
      <div class="lg:col-span-2 space-y-6">
        <BusinessProfileForm
          :profile="businessProfile"
          :settings="appSettings"
          :is-loading="isLoading"
          @save-profile="saveBusinessProfile"
          @save-settings="saveAppSettings"
        />
      </div>

      <!-- Right Column: Data Tools & Health -->
      <div class="lg:col-span-1">
        <DataToolsCard
          :health="health"
          :is-loading="isLoading"
          @export="exportData"
          @import="importData"
          @reset="resetData"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSettings } from '../composables/useSettings';
import BusinessProfileForm from './BusinessProfileForm.vue';
import DataToolsCard from './DataToolsCard.vue';
import { AlertCircle, X, CheckCircle2 } from 'lucide-vue-next';

const {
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
} = useSettings();

</script>
