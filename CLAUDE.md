# SommerHaus

Haushalts- und Familienplaner für zwei Personen: Kalender mit wiederkehrenden Aufgaben, Einkauf mit Angeboten, Überblick mit Ausgaben, Ausflüge.

Dieses Repo ist öffentlich. Hier steht deshalb nur Technik, nichts Persönliches. Den aktuellen Stand hält `STAND.md` fest.

## So läuft die App

- Live: https://8gcbdy8y5g-cyber.github.io/SommerHaus/ (GitHub Pages, Branch `main`)
- Alles Wesentliche steckt in `index.html`. Kein Build, kein Framework.
- `sh-firebase.js`: Anmeldung und gemeinsamer Speicher (Firebase Firestore). `firestore.rules` regelt den Zugriff.
- `sw.js`: holt erst aus dem Netz, ohne Netz die gespeicherte Datei. Neue Dateien in `DATEIEN` eintragen und `CACHE` hochzählen.

## Dateien, die sich von selbst ändern

| Datei | Woher |
|---|---|
| `favoriten.json` | GitHub-Workflow, sonntags |
| `muell.json` | GitHub-Workflow, sonntags früh |
| `angebote.json` | Claude-Aufgabe, sonntags abends |

Vor jedem Push deshalb `git pull --rebase`. Diese drei Dateien nie von Hand überschreiben.

## Weitere Ordner

- `wegweiser/`: eigene Reise-App, erste Reise ist Mallorca 2027
- `mallorca/`: Rundflug zum Teilen ohne Anmeldung
- `louis/`: Karten für den Wochenplan
- `scripts/`: Erinnerungen, Favoriten, Müllkalender

## Ändern und veröffentlichen

1. Änderung zuerst als Vorschau zeigen, mit Bild im Chat.
2. Auf iPhone (390 × 844) und iPad prüfen, von Anfang bis Ende. Erst dann „funktioniert“ sagen.
3. Vor dem Veröffentlichen fragen. Ausnahme: `angebote.json` darf ohne Rückfrage hoch.
4. Danach kurz sagen, was vorher war und was jetzt ist, und den Link mitschicken.

## Reiter Rezepte (Thermomix)

- Ablauf: gewünscht, prüfen, freigegeben, in Cookidoo. „Freigeben“ drückt nur ein Mensch, nie Claude.
- Claude legt ein Rezept so ab: Reiter öffnen, Wunsch antippen, „Rezept einfügen“, JSON einsetzen. Das Format steht in `index.html` über `REZ_MAX`.
- Ein Wunsch kann einen Link zum Original haben. Mengen übernehmen, Schritte in eigenen Worten für den Thermomix schreiben. Ist der Link nicht lesbar, nachfragen statt raten.
- Nur freigegebene Rezepte in Cookidoo eintragen (Chrome auf dem Mac), danach „Ist in Cookidoo“ drücken. Höchstens 10 gleichzeitig.
- Alles liegt in einem Dokument (`settings/rezepte`) und wird erst beim Öffnen des Reiters gelesen. Rezepte gehören nicht ins Repo.

## Gestaltung

- Warmes Terrakotta passend zum Logo „Wochenlatten“, Logo-Schrift Jost. Akzentfarbe je Gerät wählbar.
- Das Aussehen bleibt, wie es ist. Nicht ungefragt umgestalten.
- Reihenfolge der Reiter: Kalender, Einkauf, Überblick, Ausflüge, Rezepte.

## Vorsicht

- Firestore hat im Gratis-Tarif ein Tageslimit für Lesezugriffe. Ende Oktober fielen deshalb die Erinnerungen aus (Fehler 429). Neue Funktionen sparsam lesen lassen.
- Keine Schlüssel, Adressen, Kassenzettel oder Fotos von Personen ins Repo.
