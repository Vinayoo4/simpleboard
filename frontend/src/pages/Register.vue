<template>
  <div class="auth-card">
    <h2>Register</h2>
    <form @submit.prevent="handleRegister" class="form">
      <div class="form-group">
        <label>Username</label>
        <input v-model="username" type="text" required class="input" />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input v-model="password" type="password" required class="input" />
      </div>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" class="btn btn-primary w-full">Register</button>
      <p class="text-center mt-4">
        Already have an account? <router-link to="/login">Login</router-link>
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import axios from 'axios';

const username = ref('');
const password = ref('');
const error = ref('');
const authStore = useAuthStore();
const router = useRouter();

const handleRegister = async () => {
  try {
    error.value = '';
    const response = await axios.post('/api/auth/register', {
      username: username.value,
      password: password.value
    });
    authStore.setUser(response.data.user, response.data.token);
    router.push('/');
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Registration failed';
  }
};
</script>

<style scoped>
.auth-card {
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  max-width: 400px;
  margin: 2rem auto;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.input {
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
}
.btn {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
  border: none;
}
.btn-primary {
  background: #3b82f6;
  color: white;
}
.w-full {
  width: 100%;
}
.error {
  color: #ef4444;
  font-size: 0.875rem;
}
.text-center {
  text-align: center;
}
.mt-4 {
  margin-top: 1rem;
}
</style>
