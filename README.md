# 6 aus 49 – Lottosimulator

Eine kleine, responsive Web-App zur Simulation einer 6-aus-49-Ziehung.

## Funktionen

- Auswahl von genau sechs Zahlen zwischen 1 und 49
- Zufällige Tippauswahl
- Zufällige Ziehung von sechs unterschiedlichen Zahlen
- Anzeige der Treffer
- Responsive Darstellung für Desktop und Mobilgeräte
- Optionaler Ton mit dezentem Web-Audio-Sound

## Lokaler Start

Öffne `index.html` in einem Browser oder starte einen lokalen Server:

```bash
python3 -m http.server 8080
```

Danach ist die App unter `http://localhost:8080` erreichbar.

## Produktionsbereitstellung

Für GitHub Pages oder einen beliebigen statischen Host werden nur die Dateien `index.html`, `styles.css` und `script.js` benötigt.

Die statische Seite benötigt keine Build-Schritte, Datenbank oder Laufzeitumgebung. Der enthaltene Release-Snapshot `LOTTO6aus49_2021.xlsx` ist nicht für den Betrieb der App erforderlich.

## Hinweis

Dies ist eine reine Simulation. Die Anwendung vergleicht sechs Zahlen, berücksichtigt keine Superzahl und zeigt keine echten Gewinnansprüche an.
