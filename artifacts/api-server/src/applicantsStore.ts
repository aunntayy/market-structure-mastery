import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const storageFile = path.join(__dirname, '..', 'data', 'applications.json');

export interface ApplicationRecord {
  name: string;
  email: string;
  tradingExperience: string;
  goals: string;
  challenges: string;
  whyJoin: string;
  status: 'pending' | 'approved';
  submittedAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

class ApplicantsStore {
  private cache: Map<string, ApplicationRecord> | null = null;

  private async ensureLoaded(): Promise<Map<string, ApplicationRecord>> {
    if (this.cache) return this.cache;

    try {
      await mkdir(path.dirname(storageFile), { recursive: true });
      const raw = await readFile(storageFile, 'utf8');
      const parsed = JSON.parse(raw) as Record<string, ApplicationRecord>;
      this.cache = new Map(Object.entries(parsed));
    } catch {
      this.cache = new Map();
      await this.persist();
    }

    return this.cache;
  }

  private async persist(): Promise<void> {
    const data = Object.fromEntries((this.cache ?? new Map()).entries());
    await mkdir(path.dirname(storageFile), { recursive: true });
    await writeFile(storageFile, JSON.stringify(data, null, 2), 'utf8');
  }

  async getAll(): Promise<ApplicationRecord[]> {
    const store = await this.ensureLoaded();
    return Array.from(store.values()).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }

  async get(email: string): Promise<ApplicationRecord | undefined> {
    const store = await this.ensureLoaded();
    return store.get(email.toLowerCase());
  }

  async set(email: string, application: ApplicationRecord): Promise<void> {
    const store = await this.ensureLoaded();
    store.set(email.toLowerCase(), application);
    await this.persist();
  }
}

export const applicantsStore = new ApplicantsStore();
