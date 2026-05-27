import * as fs from 'fs/promises';
import * as path from 'path';

const DATA_DIR = path.resolve(__dirname, '../../../data');

export class JSONStorage<T extends { id?: string | number, [key: string]: any }> {
  private collectionPath: string;

  constructor(collectionName: string) {
    this.collectionPath = path.join(DATA_DIR, `${collectionName}.json`);
  }

  private async ensureFile() {
    try {
      await fs.access(this.collectionPath);
    } catch {
      await fs.mkdir(path.dirname(this.collectionPath), { recursive: true });
      await fs.writeFile(this.collectionPath, JSON.stringify([]));
    }
  }

  async readAll(): Promise<T[]> {
    await this.ensureFile();
    const data = await fs.readFile(this.collectionPath, 'utf-8');
    return JSON.parse(data) as T[];
  }

  async writeAll(data: T[]): Promise<void> {
    await this.ensureFile();
    await fs.writeFile(this.collectionPath, JSON.stringify(data, null, 2));
  }

  async find(predicate: (item: T) => boolean): Promise<T | undefined> {
    const items = await this.readAll();
    return items.find(predicate);
  }

  async add(item: T): Promise<T> {
    const items = await this.readAll();
    items.push(item);
    await this.writeAll(items);
    return item;
  }
}
