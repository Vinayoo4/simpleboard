import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import axios from 'axios';

axios.defaults.baseURL = import.meta.env.VITE_API_URL || '';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// Initialize token from store
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
if (authStore.token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${authStore.token}`;
}

app.mount('#app');
