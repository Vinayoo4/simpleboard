import Dexie, { Table } from 'dexie';
import { BusinessProfile, AppSettings } from '../types';

export class SettingsDatabase extends Dexie {
  businessProfile!: Table<BusinessProfile, string>;
  appSettings!: Table<AppSettings, string>;

  // Future expansion tables can be defined here (sales, expenses, etc. would normally be in their own modules,
  // but if we are in a central database, they could be here. For now, Settings controls these two tables.)
  // We'll mock the integration with other module's tables to allow clearing data and calculating health.

  // Minimal definitions for health check and reset (if they share the same dexie instance).
  // Assuming a centralized DB named 'SaltedHashDB'
  sales!: Table<any, number>;
  expenses!: Table<any, number>;
  catalog!: Table<any, number>;
  parties!: Table<any, number>;

  constructor() {
    super('SaltedHashDB');
    this.version(1).stores({
      businessProfile: 'id', // 'id' will be a constant like 'singleton'
      appSettings: 'id',     // 'id' will be a constant like 'singleton'
      sales: '++id, date',
      expenses: '++id, date',
      catalog: '++id, name',
      parties: '++id, name'
    });
  }
}

export const db = new SettingsDatabase();
