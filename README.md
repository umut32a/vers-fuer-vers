# Vers für Vers

Lese-App für den Koran: jeden Tag ein paar Verse mit Arabisch, türkischer Lautschrift, Türkisch und Deutsch, Erklärungen am Ende jeder Sure.

Die Übersetzungstexte sind nicht Teil dieses Repos. Sie werden beim ersten Start aus einer lokalen Datei (`koran-daten.json`) geladen und nur auf dem Gerät gespeichert.

Arabischer Text in türkischer Schreibweise: Diyanet-Mushaf über [alperenugus/Kuran](https://github.com/alperenugus/Kuran) (CC BY 4.0). Die Shaikh-Hamdullah-Schrift (Diyanet) ist nicht im Repo, sie steckt in der lokalen Inhaltsdatei.

Schriften im Repo: Amiri Quran und Scheherazade New (SIL OFL). Die Schriften von Diyanet und King Fahd Complex sind nicht im Repo, sie kommen aus der lokalen Inhaltsdatei.

## Kibla-Kompass

Eigene App im Ordner [`kibla/`](kibla/): fragt den Standort ab und zeigt per Kompass die Richtung zur Kaaba. Deutsch und Türkisch, funktioniert offline, der Standort bleibt auf dem Gerät.

Öffnen: https://umut32a.github.io/vers-fuer-vers/kibla/

- `kern.js`: Großkreis-Richtung, Entfernung, Missweisung (World Magnetic Model 2025, gültig bis Ende 2029, NOAA/BGS) und Sonnenstand
- `orte.txt`: Städte für Ortsname und Suche aus [GeoNames](https://www.geonames.org/) (CC BY 4.0, gefiltert, deutsche und türkische Namen ergänzt)
- Schrift: Alegreya Sans (SIL OFL, siehe `kibla/fonts/OFL.txt`)
