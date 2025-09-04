import { type UserAnalytics } from "@shared/schema";

export interface IStorage {
  getCachedUserAnalytics(username: string): Promise<UserAnalytics | undefined>;
  setCachedUserAnalytics(username: string, analytics: UserAnalytics): Promise<void>;
  clearCache(): Promise<void>;
}

export class MemStorage implements IStorage {
  private cache: Map<string, { data: UserAnalytics; timestamp: number }>;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  constructor() {
    this.cache = new Map();
  }

  async getCachedUserAnalytics(username: string): Promise<UserAnalytics | undefined> {
    const cached = this.cache.get(username.toLowerCase());
    if (!cached) return undefined;

    const now = Date.now();
    if (now - cached.timestamp > this.CACHE_DURATION) {
      this.cache.delete(username.toLowerCase());
      return undefined;
    }

    return cached.data;
  }

  async setCachedUserAnalytics(username: string, analytics: UserAnalytics): Promise<void> {
    this.cache.set(username.toLowerCase(), {
      data: analytics,
      timestamp: Date.now(),
    });
  }

  async clearCache(): Promise<void> {
    this.cache.clear();
  }
}

export const storage = new MemStorage();
