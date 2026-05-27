<template>
  <AppLayout>
    <router-view></router-view>
    <ReloadPrompt />
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from "@/components/layout/AppLayout.vue";
import ReloadPrompt from "@/components/pwa/ReloadPrompt.vue";
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background-color: #f9fafb;
  color: #111827;
}
* {
  box-sizing: border-box;
}
</style>
