//! Autostart beim Anmelden (Einstellung `launchAtLogin`, Standard an).
//! Ohne Autostart funktioniert Quick Capture erst nach dem ersten Start.

use tauri::{AppHandle, Runtime};
use tauri_plugin_autostart::ManagerExt;

/// Argument, mit dem das System die App beim Anmelden startet.
/// Dann bleibt das Hauptfenster zu, nur Tray und Shortcut laufen.
pub const ARG: &str = "--autostart";

pub fn plugin<R: Runtime>() -> tauri::plugin::TauriPlugin<R> {
    tauri_plugin_autostart::Builder::new().arg(ARG).build()
}

/// Gestartet vom System beim Anmelden?
pub fn launched_at_login() -> bool {
    std::env::args().any(|arg| arg == ARG)
}

/// Meldet die App beim System an oder ab. In Entwicklungs-Builds nur ein
/// Log-Eintrag, sonst würde das Debug-Binary als Anmeldeobjekt eingetragen.
pub fn apply<R: Runtime>(app: &AppHandle<R>, enabled: bool) -> Result<(), String> {
    if cfg!(debug_assertions) {
        log::info!("Autostart {} (im Dev-Build nicht angewendet)", if enabled { "an" } else { "aus" });
        return Ok(());
    }
    let manager = app.autolaunch();
    if manager.is_enabled().unwrap_or(false) == enabled {
        return Ok(());
    }
    let result = if enabled { manager.enable() } else { manager.disable() };
    result.map_err(|e| format!("Autostart lässt sich nicht ändern: {e}"))
}
