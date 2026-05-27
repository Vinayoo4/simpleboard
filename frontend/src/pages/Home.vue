<template>
  <div class="home">
    <div class="card">
      <h2>Draft Your Post</h2>
      <textarea
        v-model="draftText"
        @input="onInput"
        placeholder="Enter your post caption here..."
        class="input-box"
        rows="5"
      ></textarea>

      <div class="actions">
        <button @click="getSuggestions" :disabled="!draftText" class="btn btn-primary">
          Generate Hashtags
        </button>
      </div>
    </div>

    <div v-if="hashtagStore.suggestions.length > 0" class="card suggestions-card">
      <h3>Suggested Hashtags</h3>
      <div class="tags">
        <span
          v-for="tag in hashtagStore.suggestions"
          :key="tag"
          :class="['tag', { selected: hashtagStore.selected.includes(tag) }]"
          @click="hashtagStore.toggleSelection(tag)"
        >
          {{ tag }}
        </span>
      </div>

      <div class="actions-footer" v-if="hashtagStore.selected.length > 0">
        <button @click="copySelected" class="btn btn-secondary">
          Copy Selected ({{ hashtagStore.selected.length }})
        </button>
        <button @click="saveHistory" class="btn btn-outline" v-if="authStore.user">
          Save History
        </button>
      </div>
    </div>
    <div v-else-if="searched && hashtagStore.suggestions.length === 0" class="card">
      <p>No hashtags found for these keywords. Try adding topics like "react", "startup", or "design".</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useHashtagStore } from '@/stores/hashtags';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';

const hashtagStore = useHashtagStore();
const authStore = useAuthStore();
const searched = ref(false);

onMounted(async () => {
  await hashtagStore.fetchDictionaries();
});

const draftText = computed({
  get: () => hashtagStore.draftText,
  set: (val) => hashtagStore.updateDraft(val)
});

const onInput = () => {
  searched.value = false;
};

const getSuggestions = async () => {
  await hashtagStore.fetchSuggestions();
  searched.value = true;
};

const copySelected = () => {
  const text = hashtagStore.selected.join(' ');
  navigator.clipboard.writeText(text);
  alert('Copied to clipboard!');
};

const saveHistory = async () => {
  if (!authStore.user) return;
  try {
    await axios.post('/api/hashtags/history', {
      text: hashtagStore.draftText,
      suggestedHashtags: hashtagStore.suggestions,
      selectedHashtags: hashtagStore.selected
    });
    alert('Saved to history!');
  } catch (error) {
    alert('Failed to save history');
  }
};
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.input-box {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  font-family: inherit;
  resize: vertical;
}
.actions {
  display: flex;
  justify-content: flex-end;
}
.btn {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
  border: none;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-primary {
  background: #3b82f6;
  color: white;
}
.btn-secondary {
  background: #10b981;
  color: white;
}
.btn-outline {
  background: transparent;
  border: 1px solid #d1d5db;
  color: #374151;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}
.tag {
  background: #f3f4f6;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  cursor: pointer;
  user-select: none;
  font-size: 0.875rem;
}
.tag:hover {
  background: #e5e7eb;
}
.tag.selected {
  background: #3b82f6;
  color: white;
}
.actions-footer {
  margin-top: 1.5rem;
  display: flex;
  gap: 1rem;
}
</style>
