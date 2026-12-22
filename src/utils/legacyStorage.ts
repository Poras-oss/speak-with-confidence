// One-time move of browser data saved under the product's earlier name, so
// settings, history and streaks survive the rename. Safe to delete once every
// returning browser has loaded the app at least once.
const OLD_PREFIX = ["vox", "mind:"].join("");
const NEW_PREFIX = "mockaloud:";

export function migrateLegacyStorage(): void {
  if (typeof window === "undefined") return;
  try {
    const oldKeys = Object.keys(localStorage).filter((k) => k.startsWith(OLD_PREFIX));
    for (const key of oldKeys) {
      const next = NEW_PREFIX + key.slice(OLD_PREFIX.length);
      const value = localStorage.getItem(key);
      if (value !== null && localStorage.getItem(next) === null) localStorage.setItem(next, value);
      localStorage.removeItem(key);
    }
  } catch {
    // Storage unavailable: nothing to move.
  }
}

migrateLegacyStorage();
