import { JSONStorage } from './index';

async function test() {
  const storage = new JSONStorage<{id: string, name: string}>('test_collection');
  await storage.add({ id: '1', name: 'Test' });
  const all = await storage.readAll();
  console.log('Storage OK:', all.length > 0);
}
test();
