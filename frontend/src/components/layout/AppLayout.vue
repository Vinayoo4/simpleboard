<template>
  <div class="layout">
    <header class="header">
      <div class="logo" @click="$router.push('/')">#Hashtager</div>
      <nav v-if="authStore.user" class="nav">
        <span class="username">@{{ authStore.user.username }}</span>
        <router-link to="/settings" class="link">Settings</router-link>
        <button @click="logout" class="btn btn-sm">Logout</button>
      </nav>
      <nav v-else class="nav">
        <router-link to="/settings" class="link">Settings</router-link>
        <router-link to="/login" class="link">Login</router-link>
        <router-link to="/register" class="link">Register</router-link>
      </nav>
    </header>
    <main class="main">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: white;
  border-bottom: 1px solid #e5e7eb;
}
.logo {
  font-weight: bold;
  font-size: 1.25rem;
  cursor: pointer;
  color: #3b82f6;
}
.nav {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.link {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
}
.link:hover {
  color: #3b82f6;
}
.username {
  color: #6b7280;
  font-size: 0.875rem;
}
.btn {
  background: #f3f4f6;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
}
.btn:hover {
  background: #e5e7eb;
}
.main {
  flex: 1;
  padding: 1rem;
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}
</style>
