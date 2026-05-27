export interface User {
  id: string;
  username: string;
  passwordHash: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface HashtagDictionary {
  topic: string;
  keywords: Record<string, string[]>; // Map keyword -> hashtags
}

export interface SuggestionHistory {
  id: string;
  userId: string;
  text: string;
  suggestedHashtags: string[];
  selectedHashtags: string[];
  createdAt: string;
}
