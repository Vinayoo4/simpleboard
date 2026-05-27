import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { JSONStorage } from '../storage';
import { HashtagDictionary, SuggestionHistory } from '@shared/types';
import { authenticate } from '../middleware/auth';
import { getUserIdByToken } from './auth';

const router = Router();
const dictionaryStorage = new JSONStorage<HashtagDictionary & { id: string }>('dictionaries');
const historyStorage = new JSONStorage<SuggestionHistory>('history');

router.get('/dictionaries', async (req: Request, res: Response) => {
  try {
    const dicts = await dictionaryStorage.readAll();
    res.json(dicts);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/suggest', async (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const dicts = await dictionaryStorage.readAll();
    const suggestions = new Set<string>();

    const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];

    for (const word of words) {
      for (const dict of dicts) {
        if (dict.keywords[word]) {
          dict.keywords[word].forEach(tag => suggestions.add(tag));
        }
      }
    }

    res.json({ hashtags: Array.from(suggestions) });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/history', authenticate, async (req: Request, res: Response) => {
  try {
    const { text, suggestedHashtags, selectedHashtags } = req.body;
    const token = (req as any).token;
    const userId = await getUserIdByToken(token);

    if (!userId) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const historyEntry: SuggestionHistory = {
      id: uuidv4(),
      userId,
      text,
      suggestedHashtags,
      selectedHashtags,
      createdAt: new Date().toISOString()
    };

    await historyStorage.add(historyEntry);
    res.status(201).json(historyEntry);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
