# 6 aus 49 – Lottosimulator

Eine installierbare, statische und responsive Web-App zur Simulation einer 6-aus-49-Ziehung.

## Funktionen

- Auswahl von genau sechs Zahlen zwischen 1 und 49
- Zufällige Tippauswahl
- Kryptografisch zufällige Ziehung mit sechs unterschiedlichen Zahlen
- Animation und Audio-Feedback mit optionalem Ton
- Anzeige der Treffer sowie Tastatur- und Screenreader-Unterstützung
- Responsive Darstellung für Desktop und Mobilgeräte
- Installation als eigenständige Progressive Web App
- Offline-Unterstützung nach dem ersten Laden

## Lokal starten

Ein lokaler HTTP-Server wird empfohlen:

```bash
python3 -m http.server 8080
```

Danach ist die App unter `http://localhost:8080` erreichbar.

## Als App installieren

1. Die App über einen aktuellen Browser aufrufen.
2. Im Browsermenü „Zum Startbildschirm hinzufügen“ oder „App installieren“ wählen.
3. Die Anwendung erscheint anschließend wie eine eigenständige App auf dem Gerät.

Einige Browser zeigen die Installationsoption nur an, wenn die Seite über HTTPS ausgeliefert wird.

## Produktion

Die App benötigt keinen Build-Prozess und keine Server-Abhängigkeiten. Für GitHub Pages oder einen anderen statischen Host können alle Dateien direkt veröffentlicht werden:

- `index.html`
- `styles.css`
- `script.js`
- `manifest.webmanifest`
- `icon.svg`
- `sw.js`

Die App ist eine Unterhaltungssimulation und berücksichtigt weder Superzahl noch reale Gewinnquoten.
