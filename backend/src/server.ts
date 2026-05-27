import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import hashtagRoutes from './routes/hashtags';
import { seedDictionaries } from './seed/hashtags';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/hashtags', hashtagRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

seedDictionaries().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(console.error);
