import { inTauri } from "./platform";
import type { Settings } from "./types";

export type Theme = Settings["theme"];

const STORAGE_KEY = "notiz.theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

let current: Theme = readCached();

/** Letztes Theme, damit beim Start nichts aufblitzt. Massgebend ist settings_get. */
function readCached(): Theme {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === "light" || value === "dark" ? value : "system";
}

function paint() {
  const dark = current === "dark" || (current === "system" && systemDark.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  void paintWindow(dark);
}

/**
 * Hauptfenster: Die Titelleiste ist durchsichtig (titleBarStyle "Transparent")
 * und zeigt die Fensterfarbe. Farbe und Titeltext folgen dem gewählten Theme.
 * Quick Capture bleibt durchsichtig.
 */
async function paintWindow(dark: boolean) {
  if (!inTauri || document.documentElement.dataset.route === "capture") return;
  try {
    const { getCurrentWindow } = await import("@tauri-apps/api/window");
    const win = getCurrentWindow();
    await win.setTheme(current === "system" ? null : current);
    await win.setBackgroundColor(dark ? "#191919" : "#F7F6F3");
  } catch {
    // Nicht kritisch: dann bleibt die Titelleiste in der Systemfarbe.
  }
}

export function applyTheme(theme: Theme) {
  current = theme;
  localStorage.setItem(STORAGE_KEY, theme);
  paint();
}

export function initTheme() {
  paint();
  systemDark.addEventListener("change", paint);
}
