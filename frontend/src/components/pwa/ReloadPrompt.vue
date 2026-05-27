<template>
  <div v-if="needRefresh" class="pwa-toast" role="alert">
    <div class="message">
      <span>New content available, click on reload button to update.</span>
    </div>
    <div class="buttons">
      <button @click="updateServiceWorker()" class="btn btn-primary">Reload</button>
      <button @click="close" class="btn btn-outline">Close</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue';

const { needRefresh, updateServiceWorker } = useRegisterSW();

const close = () => {
  needRefresh.value = false;
};
</script>

<style scoped>
.pwa-toast {
  position: fixed;
  right: 0;
  bottom: 0;
  margin: 16px;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  z-index: 100;
  text-align: left;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  background-color: white;
}
.message {
  margin-bottom: 8px;
  font-size: 0.875rem;
}
.buttons {
  display: flex;
  gap: 8px;
}
.btn {
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
}
.btn-primary {
  background: #3b82f6;
  color: white;
  border: none;
}
.btn-outline {
  background: transparent;
  border: 1px solid #d1d5db;
  color: #374151;
}
</style>
