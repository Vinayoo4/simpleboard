<template>
  <div class="space-y-6">
    <!-- Business Profile Card -->
    <div class="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Business Profile</h3>

      <form @submit.prevent="submitProfile" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
            <input v-model="profileForm.businessName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="My Business" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Owner Name</label>
            <input v-model="profileForm.ownerName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input v-model="profileForm.phone" type="tel" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input v-model="profileForm.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input v-model="profileForm.address" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input v-model="profileForm.city" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">State / Region</label>
            <input v-model="profileForm.state" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
            <input v-model="profileForm.pincode" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Currency Code</label>
            <input v-model="profileForm.currencyCode" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="USD" />
          </div>
        </div>
        <div class="flex justify-end pt-2">
          <button type="submit" :disabled="isLoading" class="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
            Save Profile
          </button>
        </div>
      </form>
    </div>

    <!-- App Settings Card -->
    <div class="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Module Defaults</h3>

      <form @submit.prevent="submitSettings" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Default Payment Mode</label>
            <select v-model="settingsForm.defaultPaymentMode" class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="UPI">UPI</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div class="flex items-center space-x-3 mt-1 md:mt-6">
            <input type="checkbox" id="allowSplit" v-model="settingsForm.allowSplitPayments" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
            <label for="allowSplit" class="text-sm text-gray-700">Allow Split Payments</label>
          </div>
          <div class="flex items-center space-x-3">
            <input type="checkbox" id="allowCustom" v-model="settingsForm.allowCustomItems" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
            <label for="allowCustom" class="text-sm text-gray-700">Allow Custom Items in Sales</label>
          </div>
          <div class="flex items-center space-x-3">
            <input type="checkbox" id="lowStock" v-model="settingsForm.lowStockWarnings" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
            <label for="lowStock" class="text-sm text-gray-700">Enable Low Stock Warnings</label>
          </div>
          <div class="flex items-center space-x-3">
            <input type="checkbox" id="compact" v-model="settingsForm.compactMode" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
            <label for="compact" class="text-sm text-gray-700">Compact List Views</label>
          </div>
        </div>
        <div class="flex justify-end pt-2">
          <button type="submit" :disabled="isLoading" class="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50">
            Save Defaults
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { BusinessProfile, AppSettings } from '../types';

const props = defineProps<{
  profile: BusinessProfile | null;
  settings: AppSettings | null;
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'saveProfile', profile: Partial<BusinessProfile>): void;
  (e: 'saveSettings', settings: Partial<AppSettings>): void;
}>();

const profileForm = ref<Partial<BusinessProfile>>({
  businessName: '',
  ownerName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  currencyCode: 'USD',
  locale: 'en-US'
});

const settingsForm = ref<Partial<AppSettings>>({
  defaultPaymentMode: 'Cash',
  allowSplitPayments: false,
  allowCustomItems: true,
  lowStockWarnings: true,
  compactMode: false
});

watch(() => props.profile, (newProfile) => {
  if (newProfile) {
    profileForm.value = { ...newProfile };
  }
}, { immediate: true });

watch(() => props.settings, (newSettings) => {
  if (newSettings) {
    settingsForm.value = { ...newSettings };
  }
}, { immediate: true });

const submitProfile = () => {
  emit('saveProfile', profileForm.value);
};

const submitSettings = () => {
  emit('saveSettings', settingsForm.value);
};
</script>
