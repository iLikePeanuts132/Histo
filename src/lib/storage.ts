/** localStorage that never throws (private mode, blocked storage, quota). */
export const storage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* storage unavailable: the app still works, it just won't remember */
    }
  },
  /** Removes every key that starts with the prefix (all of Histo's data on this device). */
  clear(prefix: string) {
    try {
      const ls = window.localStorage;
      for (const k of Object.keys(ls)) if (k.startsWith(prefix)) ls.removeItem(k);
    } catch {
      /* nothing stored, or storage blocked: nothing to erase */
    }
  },
};
