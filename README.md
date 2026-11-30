<div align="center">

# notiz<span>.</span>

**Schnell hinschreiben. Später wiederfinden.**

Eine ruhige Notizen-App für macOS und Windows. Du schreibst in plain text, ohne Titel und ohne Ordner,
und findest später alles wieder, indem du einfach fragst. Die KI hilft nur, wenn du sie darum bittest.

[Download](../../releases/latest) · [Features](#features) · [Installieren](#installieren) · [Entwickeln](#entwickeln)

<br>

<img src="docs/design/1A-startseite-karten.png" alt="notiz. – Startseite mit allen Notizen als Karten" width="900">

</div>

<br>

## Features

### Einfach losschreiben
Kein Titel, kein Ordner, keine Pflichtfelder. Tippen, und die Notiz ist gespeichert. Die erste Zeile wird automatisch zum Titel.

### Frag deine Notizen
„Wo hab ich das mit der Heizung notiert?“: notiz. sucht nach Wörtern **und** nach Bedeutung und gibt dir eine kurze Antwort mit Quellen. Jede Aussage zeigt, aus welcher Notiz sie kommt.

<img src="docs/design/4-suche.png" alt="Suche in natürlicher Sprache mit Kurzantwort und Quellen" width="900">

### KI nur auf Befehl
Text markieren → **Verbessern**, **Korrigieren**, **Zusammenfassen** oder eine eigene Anweisung. Du siehst jede Änderung vorher und entscheidest selbst. Rückgängig geht immer.

<table>
  <tr>
    <td><img src="docs/design/2-ki-menue.png" alt="KI-Menü auf markiertem Text"></td>
    <td><img src="docs/design/3-ki-vorschau-diff.png" alt="Vorschau der KI-Änderungen als Diff"></td>
  </tr>
</table>

### Quick Capture, von überall
Ein Tastenkürzel, egal in welchem Programm: Gedanke rein, Enter, weg. Funktioniert auch, wenn das Hauptfenster zu ist.

<img src="docs/design/5-quick-capture.png" alt="Quick-Capture-Fenster über einem anderen Programm" width="900">

### Mehrere Notizen auf einmal, hell oder dunkel
Mehrere Notizen auswählen und zusammenfassen oder überarbeiten. Hell, Dunkel oder automatisch wie das System.

<img src="docs/design/6-dark-mode-mehrfachauswahl.png" alt="Dark Mode mit mehreren ausgewählten Notizen" width="900">

<br>

## Deine Daten bleiben bei dir

- Alle Notizen liegen **lokal** auf deinem Rechner (SQLite). Kein Account, kein Server.
- Die Bedeutungssuche rechnet **lokal**. Das Such-Model wird beim ersten Start einmalig geladen (ca. 470 MB).
- Text geht nur an die Claude-API, wenn **du** einen KI-Befehl auslöst oder eine Frage stellst.
- Dein API-Key liegt im Schlüsselbund (macOS) bzw. in der Anmeldeinformationsverwaltung (Windows), nie in einer Datei.

> Mac und Windows haben je ihre eigene Datenbank. Sync zwischen Geräten gibt es (noch) nicht.

<br>

## Installieren

Die neueste Version gibt's unter **[Releases](../../releases/latest)**:

| System | Datei |
|---|---|
| macOS (Apple Silicon) | `notiz_x.y.z_aarch64.dmg` |
| Windows 10/11 (64-Bit) | `notiz_x.y.z_x64-setup.exe` |

Die App ist (noch) nicht signiert. Darum beim ersten Start:

- **macOS:** Die App in den Programme-Ordner ziehen und mit Rechtsklick → **Öffnen** starten.
- **Windows:** Bei „Der Computer wurde durch Windows geschützt“ auf **Weitere Informationen** → **Trotzdem ausführen** klicken.

Danach in den Einstellungen deinen [Claude-API-Key](https://console.anthropic.com/) eintragen. Ohne Key funktionieren Schreiben, Quick Capture und die Suche trotzdem, nur die KI-Funktionen nicht.

<br>

## Tastenkürzel

| Aktion | macOS | Windows |
|---|---|---|
| Neue Notiz | `⌘N` | `Ctrl+N` |
| Suchen / Fragen | `⌘K` | `Ctrl+K` |
| Quick Capture (überall) | `⌥ Space` | `Ctrl+Shift+Space` |
| KI-Befehl im Menü | `1` `2` `3` | `1` `2` `3` |
| Vorschau annehmen / verwerfen | `↵` / `esc` | `Enter` / `Esc` |
| Rückgängig | `⌘Z` | `Ctrl+Z` |
| Mehrere auswählen | `⌘`-Klick / `⇧`-Klick | `Ctrl`-Klick / `Shift`-Klick |

<br>

## Entwickeln

**Stack:** [Tauri 2](https://tauri.app) (Rust) · React + TypeScript + Vite · Tailwind CSS · SQLite (FTS5) · fastembed (lokale Embeddings) · Claude API

**Voraussetzungen:**

- Node.js 20.19+ oder 22.12+
- Rust 1.90+ (<https://rustup.rs>)
- macOS: Xcode Command Line Tools (`xcode-select --install`)
- Windows: Microsoft C++ Build Tools und WebView2 (bei Windows 11 schon dabei)

```sh
npm install
npm run tauri dev     # Desktop-App mit Hot Reload
npm run dev           # nur das Frontend im Browser (mit Mock): http://localhost:1420
npm run tauri build   # fertige App für das aktuelle System
cd src-tauri && cargo test
```

**Mock oder echtes Backend:** `VITE_USE_MOCK` in `.env.development` (Standard `true`, Fake-Daten im Speicher). Für das echte Backend `.env.development.local` mit `VITE_USE_MOCK=false` anlegen. Produktions-Builds nutzen immer das echte Backend.

### Projektstruktur

| Pfad | Inhalt |
|---|---|
| `src/` | Frontend (React) |
| `src-tauri/src/` | Backend (Rust): Datenbank, Suche, KI, Quick Capture |
| `CONTRACT.md` | Schnittstelle Backend ↔ Frontend |
| `docs/BRIEF.md` | Komplette Produktbeschreibung |
| `docs/design/` | Design-Referenz |
| `AGENTS.md`, `prompts/`, `OPEN_QUESTIONS.md` | Arbeitsweise mit Coding-Agents |

### Neue Version veröffentlichen

1. Version in `package.json`, `src-tauri/tauri.conf.json` und `src-tauri/Cargo.toml` hochzählen und committen
2. Tag pushen:
   ```sh
   git tag v0.2.0
   git push origin v0.2.0
   ```
3. GitHub Actions baut den Mac- und den Windows-Installer (ca. 20–30 Min.) und legt einen **Release-Entwurf** an
4. Unter Releases prüfen und auf **Publish** klicken

Jeder Pull Request baut die Installer ebenfalls. Du findest sie im PR unter **Checks → Build → Artifacts**, zum Testen vor dem Merge.

<br>

## Lizenz

[MIT](LICENSE) © 2026 Nicola Anghileri
