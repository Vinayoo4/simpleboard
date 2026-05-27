import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { JSONStorage } from '../storage';
import { hashPassword, comparePassword } from '../auth';
import { User } from '@shared/types';

const router = Router();
const userStorage = new JSONStorage<User>('users');
const tokenStorage = new JSONStorage<{id: string, token: string, userId: string}>('tokens');

export const getUserIdByToken = async (token: string): Promise<string | null> => {
  const tokenEntry = await tokenStorage.find(t => t.token === token);
  return tokenEntry ? tokenEntry.userId : null;
};

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const existingUser = await userStorage.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const passwordHash = await hashPassword(password);

    const newUser: User = {
      id: uuidv4(),
      username,
      passwordHash,
      role: 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await userStorage.add(newUser);

    const token = uuidv4();
    await tokenStorage.add({ id: uuidv4(), token, userId: newUser.id });

    res.status(201).json({ user: { id: newUser.id, username: newUser.username }, token });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const user = await userStorage.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = uuidv4();
    await tokenStorage.add({ id: uuidv4(), token, userId: user.id });

    res.json({ user: { id: user.id, username: user.username }, token });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
