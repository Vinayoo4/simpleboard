import { defineStore } from 'pinia';
import { HashtagDictionary } from '@shared/types';
import axios from 'axios';

export const useHashtagStore = defineStore('hashtags', {
  state: () => ({
    draftText: localStorage.getItem('draftText') || '',
    suggestions: [] as string[],
    selected: [] as string[],
    dictionaries: JSON.parse(localStorage.getItem('dictionaries') || '[]') as HashtagDictionary[]
  }),
  actions: {
    updateDraft(text: string) {
      this.draftText = text;
      localStorage.setItem('draftText', text);
    },
    async fetchDictionaries() {
      try {
        const response = await axios.get('/api/hashtags/dictionaries');
        this.dictionaries = response.data;
        localStorage.setItem('dictionaries', JSON.stringify(this.dictionaries));
      } catch (error) {
        console.error('Failed to fetch dictionaries', error);
      }
    },
    async fetchSuggestions() {
      if (!this.draftText) {
        this.suggestions = [];
        return;
      }

      const suggestionsSet = new Set<string>();
      const words = this.draftText.toLowerCase().match(/\b(\w+)\b/g) || [];

      for (const word of words) {
        for (const dict of this.dictionaries) {
          if (dict.keywords[word]) {
            dict.keywords[word].forEach((tag: string) => suggestionsSet.add(tag));
          }
        }
      }

      this.suggestions = Array.from(suggestionsSet);
    },
    toggleSelection(tag: string) {
      const index = this.selected.indexOf(tag);
      if (index === -1) {
        this.selected.push(tag);
      } else {
        this.selected.splice(index, 1);
      }
    },
    clearSelection() {
      this.selected = [];
    }
  }
});
