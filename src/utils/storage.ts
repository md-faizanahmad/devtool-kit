const isExtensionEnvironment =
  typeof chrome !== 'undefined' &&
  typeof chrome.storage !== 'undefined' &&
  typeof chrome.storage.local !== 'undefined';

export const storage = {
  async get<T>(key: string): Promise<T | undefined> {
    if (isExtensionEnvironment) {
      const result = await chrome.storage.local.get(key);
      return result[key] as T | undefined;
    }

    const value = localStorage.getItem(key);

    if (value === null) return undefined;

    try {
      return JSON.parse(value) as T;
    } catch {
      return undefined;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    if (isExtensionEnvironment) {
      await chrome.storage.local.set({ [key]: value });
      return;
    }

    localStorage.setItem(key, JSON.stringify(value));
  },

  async remove(key: string): Promise<void> {
    if (isExtensionEnvironment) {
      await chrome.storage.local.remove(key);
      return;
    }

    localStorage.removeItem(key);
  },
};
