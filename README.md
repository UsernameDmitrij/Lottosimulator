# 6 aus 49 – Lottosimulator

Eine kleine, statische und responsive Web-App zur Simulation einer 6-aus-49-Ziehung.

## Funktionen

- Auswahl von genau sechs Zahlen zwischen 1 und 49
- Zufällige Tippauswahl
- Kryptografisch zufällige Ziehung mit sechs unterschiedlichen Zahlen
- Animation und Audio-Feedback mit optionalem Ton
- Anzeige der Treffer sowie Tastatur- und Screenreader-Unterstützung
- Responsive Darstellung für Desktop und Mobilgeräte

## Lokal starten

Ein lokaler HTTP-Server wird empfohlen:

```bash
python3 -m http.server 8080
```

Danach ist die App unter `http://localhost:8080` erreichbar.

Alternativ kann `index.html` direkt im Browser geöffnet werden.

## Produktion

Die App benötigt keinen Build-Prozess und keine Server-Abhängigkeiten. Für GitHub Pages oder einen anderen statischen Host können die Dateien direkt veröffentlicht werden:

- `index.html`
- `styles.css`
- `script.js`

Vor einem Release sollten Browserkonsole, reduzierte Bewegung und Mobile-Ansichten geprüft werden. Die App ist eine Unterhaltungssimulation und berücksichtigt weder Superzahl noch reale Gewinnquoten.
