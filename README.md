# Wildvorrat – Fleischvorräte im Griff

App für Jäger, um die eigenen Wildfleisch-Vorräte zu verwalten: Packungen mit Tierart, Teilstück, Verarbeitung (ausgelöst, mit Knochen, Wurst, Schinken …), Gewicht und Einfrierdatum erfassen und jeder Packung einen Lagerplatz zuweisen.

Lagerplätze sind entweder frei benannte Orte oder gezeichnete Tiefkühlschränke, Tiefkühltruhen und Tiefkühlkammern mit eigenen Bereichen (Schubladen, Körbe). Kühlkammern werden als Draufsicht gezeigt: Regale an den Wänden, Boxen in der Mitte, oben die Tür. Warenarten (Wurst, Schinken …) lassen sich selbst anlegen und in Sorten unterteilen, z. B. Wurst → Salsiccia, Bratwurst. Die Übersicht zeigt den Gesamtvorrat nach Tierart, die Suche findet jede Packung – ein Tipp zeigt genau, in welcher Schublade sie liegt.

## APK herunterladen (Android)

Bei jedem Push auf `main` baut GitHub Actions automatisch eine neue APK:

- **Releases** (rechte Seitenleiste im Repo) → neueste Version → `Wildvorrat-1.0.X.apk`
- oder **Actions** → „APK bauen“ → letzter Lauf → Artefakt

Auf dem Handy die APK öffnen und „Installation aus unbekannten Quellen“ für den Browser bzw. Dateimanager erlauben. Neue Versionen lassen sich direkt über die alte installieren – die Daten bleiben erhalten.

## iPhone (Web-App)

Die App läuft auf dem iPhone als Web-App aus `web/`, veröffentlicht über GitHub Pages:
**https://jacqueline1606.github.io/Vorratskammer/**

1. Adresse in **Safari** öffnen
2. Teilen-Symbol → **„Zum Home-Bildschirm“**
3. App über das neue Symbol starten

Die Web-App funktioniert nach dem ersten Öffnen auch ohne Empfang (z. B. im Keller). Bei jeder Änderung in `web/` wird die Seite automatisch neu veröffentlicht (Workflow „Web-App veröffentlichen“).

## Etiketten, Haltbarkeit & QR-Code

- Jede Packung bekommt ein **Haltbarkeitsdatum** (Vorschlag aus Einfrierdatum: Wild 12 Monate, Wildschwein/Federwild 8, Wurst/Geräuchertes 6, Hack/Innereien/Gegartes 4 – änderbar). Bald fällige Packungen werden markiert.
- **Etikett** (bei der Packung oder direkt nach dem Anlegen): Logo, Wildart mit Bild, Gewicht, Einfrier- und Haltbarkeitsdatum, QR-Code und 6-stelliger Code. Größen: 76×50, 76×76, 62×29, 50×30 mm.
- **Drucken** über den Druckdialog des Handys (AirPrint am iPhone, Android-Druckdienst) – oder als Bild speichern/teilen und in der App des Druckerherstellers drucken.
- Eigenes **Logo** und eine **Zusatzzeile** stellt man unter dem Datenbank-Symbol ein.
- **QR scannen:** Scan-Knopf neben der Suche öffnet die Kamera; das Etikett öffnet direkt die Packung. Alternativ den Code vom Etikett eintippen oder den QR-Code mit der Kamera-App scannen.

## Konto & gemeinsame Lagerorte

Mit einem Konto (E-Mail + Passwort) sind die Daten auf allen Geräten gleich – Android und iPhone. Gespeichert wird in Firebase (Projekt `vorratskammer-5f669`, Standort Frankfurt); die App funktioniert auch ohne Empfang und gleicht später ab.

- **Lagerort teilen:** Lager → beim Lagerort auf „Teilen“ → „Einladungscode erstellen“. Der Code ist 7 Tage gültig.
- **Beitreten:** Lager → „Mit Code beitreten“ → Code eingeben.
- Alle Mitglieder sehen und ändern die Packungen im geteilten Lagerort. Der Besitzer kann Mitglieder entfernen, jedes Mitglied kann selbst austreten.
- Ohne Konto bleiben die Daten nur auf dem Gerät. Beim ersten Anmelden werden sie ins Konto übernommen.

Die Zugriffsregeln stehen in `firestore.rules` und müssen in der Firebase-Konsole unter Firestore → Regeln eingefügt werden.

## Sicherung

Über das Datenbank-Symbol oben rechts lässt sich eine Sicherung kopieren bzw. als Datei speichern und wieder einspielen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `web/index.html` | Die eigentliche App (HTML/JS), läuft auch im Browser über https |
| `web/sw.js` | Offline-Zwischenspeicher für die Web-App |
| `firestore.rules` | Zugriffsregeln für Firebase (in der Konsole einfügen) |
| `web/fb/` | Firebase-SDK, wird beim Build automatisch geladen (nicht im Repo) |
| `app/` | Android-Hülle (WebView), lädt `web/` als App-Inhalt |
| `.github/workflows/build-apk.yml` | Baut die APK und erstellt ein Release |
| `.github/workflows/pages.yml` | Veröffentlicht `web/` auf GitHub Pages |

Änderungen an der App macht man in `web/index.html` – nach dem Push entsteht automatisch eine neue APK.

## Hinweis zur Signatur

Die APK wird mit einem festen Debug-Schlüssel (`app/debug.keystore`, Passwort `android`) signiert, damit Updates ohne Deinstallation möglich sind. Für eine Veröffentlichung im Play Store wäre ein eigener, geheimer Schlüssel nötig.
