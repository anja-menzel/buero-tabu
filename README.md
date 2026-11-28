# Büro-Tabu

Tabu-Kartenspiel fürs Smartphone: Kategorie wählen, eine Karte sehen, zur Seite wischen für die nächste. Läuft nach dem ersten Aufruf komplett offline und lässt sich auf dem Startbildschirm installieren.

## Dateien

| Datei / Ordner | Zweck |
|---|---|
| `index.html` | Das Spiel mit allen Karten |
| `config.js` | Zugangsdaten für den gemeinsamen Kartenspeicher (Supabase) |
| `supabase-setup.sql` | Einrichtung der Datenbank, einmal in Supabase ausführen |
| `manifest.webmanifest` | Name, Farben und Symbol für „Zum Startbildschirm hinzufügen“ |
| `sw.js` | Offline-Speicher (Service Worker) |
| `icons/` | App-Symbole |
| `fonts/` | Schrift Rubik (SIL Open Font License, siehe `OFL-LICENSE.txt`) |
| `.nojekyll` | Sagt GitHub Pages, die Dateien unverändert auszuliefern |

## Auf GitHub Pages veröffentlichen

1. Bei github.com anmelden (oder kostenlos registrieren).
2. Oben rechts **+ → New repository**. Name z. B. `buero-tabu`, Sichtbarkeit **Public**, dann **Create repository**.
3. Auf der leeren Repository-Seite **uploading an existing file** anklicken. Den **Inhalt** dieses Ordners hineinziehen (nicht den Ordner selbst), sodass `index.html` ganz oben liegt. Mit **Commit changes** speichern.
   Hinweis: `.nojekyll` ist eine versteckte Datei. Wird sie beim Hochladen nicht mitgenommen, ist das kein Problem.
4. **Settings → Pages**. Unter *Build and deployment* bei *Source* **Deploy from a branch** wählen, dann Branch **main** und Ordner **/ (root)**, **Save**.
5. Nach ein bis zwei Minuten erscheint oben die Adresse, z. B.
   `https://DEIN-NAME.github.io/buero-tabu/`

## Auf dem Handy installieren (optional)

- **iPhone (Safari):** Teilen-Symbol → **Zum Home-Bildschirm**
- **Android (Chrome):** Menü ⋮ → **App installieren** bzw. **Zum Startbildschirm hinzufügen**

Einmal geöffnet, funktioniert das Spiel danach auch ohne Internet.

## Karten ändern

1. `index.html` im Repository öffnen, auf den Stift klicken und die Karten im Abschnitt `const DATA = …` bearbeiten. Oder eine neue `index.html` hochladen.
2. In `sw.js` die Zeile `const CACHE = "buero-tabu-v1";` hochzählen (`v2`, `v3`, …). Sonst zeigen bereits installierte Handys weiter die alte Fassung.
3. Speichern. Nach ein bis zwei Minuten ist die neue Version online. Auf den Handys erscheint sie beim nächsten Öffnen mit Internet.

## Eigene Karten von Mitspielenden (Supabase)

Damit Mitspielende eigene Karten anlegen und mit allen teilen können, nutzt das Spiel einen kostenlosen Supabase-Speicher. Ohne diese Einrichtung läuft das Spiel trotzdem, nur der Button „Eigene Karte hinzufügen“ fehlt.

1. Auf **supabase.com** kostenlos registrieren und **New project** anlegen. Name z. B. `buero-tabu`, ein Datenbank-Passwort vergeben und eine Region in der EU wählen (z. B. Frankfurt).
2. Links **SQL Editor** öffnen, den kompletten Inhalt von `supabase-setup.sql` einfügen und **Run** klicken. Es sollte „Success“ erscheinen.
3. **Project Settings → API Keys**: den **Publishable key** (`sb_publishable_…`) kopieren. Unter **Data API** (bzw. „Project URL“) die Adresse `https://….supabase.co` kopieren.
4. Beide Werte in `config.js` eintragen und die Datei auf GitHub hochladen bzw. dort bearbeiten.
5. In `sw.js` die Versionsnummer hochzählen (siehe „Karten ändern“).

**So funktioniert es für die Spielenden:** Unter den Kategorien gibt es „Eigene Karte hinzufügen“. Kategorie wählen, Begriff und drei Tabu-Wörter eingeben, speichern. Die Karte ist danach bei allen spielbar. Beim Öffnen der Kategorieauswahl werden neue Karten automatisch geladen. Jede Person kann ihre eigenen Karten auf dem Gerät, auf dem sie sie angelegt hat, wieder löschen.

**Moderation:** Unpassende Karten löschst du in Supabase unter **Table Editor → cards**: Zeile markieren und **Delete**.

**Sicherheit:** Der Publishable Key ist für den Browser gedacht und darf öffentlich im Repository stehen. Die Datenbank erlaubt damit nur Lesen und Anlegen von Karten, nicht Ändern oder fremdes Löschen. Den **Secret Key** oder das Datenbank-Passwort niemals in `config.js` eintragen. Jeder mit dem Link kann Karten anlegen. Deshalb gibt es eine Obergrenze von 2000 Karten.

**Hinweis Supabase Free:** Kostenlose Projekte werden nach etwa einer Woche ohne Aktivität pausiert. Dann im Supabase-Dashboard auf **Restore** klicken. Die eingebauten Karten funktionieren auch währenddessen.

## Gut zu wissen

- Ein öffentliches Repository ist für alle im Internet sichtbar, auch die Kartentexte.
- Spielerkarten werden auf jedem Handy zwischengespeichert und sind danach auch offline spielbar. Zum Anlegen und Löschen braucht man Internet.
- Es werden keine Namen oder Konten gespeichert, nur die Kartentexte.
