export class ThemeManager {
  private static readonly THEME_KEY = "arp-theme";

  static init() {
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      this.setDark(true);
    } else {
      this.setDark(false);
    }

    // Listen for system changes
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!localStorage.getItem(this.THEME_KEY)) {
        this.setDark(e.matches);
      }
    });
  }

  static toggle() {
    const isDark = document.documentElement.classList.contains("dark");
    this.setDark(!isDark);
    localStorage.setItem(this.THEME_KEY, !isDark ? "dark" : "light");
  }

  static setDark(isDark: boolean) {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  static isDark(): boolean {
    return document.documentElement.classList.contains("dark");
  }
}

export default function initTheme() {
  ThemeManager.init();
  
  // Create theme toggle button if it doesn't exist (optional, or handle in index.html)
  // For now we just initialize.
}
