# Skyglimaro

Ein 3D-Browsergame mit schwebenden Inseln, Münzshop und rollenden Gegnern.

## Spielstände

Skyglimaro speichert automatisch im Browser. Über „Spiel fortsetzen“ im Startmenü geht es vom letzten sicheren Punkt weiter. Gespeichert werden auch Herzen, Kristalle, Goldmünzen und Ausrüstung. Ein neues Spiel ersetzt den bisherigen Spielstand.

Die Speicherung gilt für diesen Browser auf diesem Gerät. Sie wird beim Löschen der Browserdaten ebenfalls gelöscht. Zwischen Geräten werden Spielstände nicht synchronisiert.

Zum Übertragen zwischen Adressen im Startmenü „Spielstand exportieren“ wählen und die JSON-Datei auf der neuen Seite über „Spielstand importieren“ laden. Ein vorhandener Spielstand wird nach Bestätigung ersetzt.

## Münzen und Shop

Kristalle werden automatisch in der Nähe eingesammelt und öffnen die Portale. Seltene Goldmünzen erscheinen etwa alle sechs Inseln und bleiben auf dem Konto, auch nach einem Tod. Mit ihnen kaufst du Sprungschuhe (60), Jetpack-Ladungen (12), Schutzschilde (20) einen dauerhaften Kristallmagneten (85) und den Kristall-Duplikator (120). Mit dem Duplikator bringt jede Goldmünze pro gesammeltem Rundenkristall eine zusätzliche Münze. Bei 5 Kristallen gibt eine Goldmünze also 6 Münzen. Schilde schützen vor Gegnertreffern. Stürze kosten weiterhin Herzen.

## Endloslauf

Der Endloslauf startet standardmäßig. Die Figur rennt automatisch und die Strecke wird laufend erweitert. Die Distanz und dein Rekord stehen rechts unten.

In der Pause kannst du den Lauf beenden und die gesammelten Kristalle behalten. Verlierst du alle Herzen, werden die Kristalle der laufenden Runde wie bisher abgezogen.

Im Startmenü lässt sich zu den festen Inselpfaden wechseln.

Am Computer steuerst du im Endloslauf mit A und D oder den Pfeiltasten die Spur. Die Leertaste springt, S löst einen Spurt aus oder lässt die Figur schneller fallen.

## Lokal spielen

`index.html` in einem Browser mit WebGL öffnen. Es werden keine externen Bibliotheken benötigt.

## Steuerung

- WASD oder Pfeiltasten zum Bewegen
- Leertaste zum Springen
- Shift für den Spurt
- J für das Jetpack in der Luft
- B für den Münzshop
- Escape für die Pause

Auf Touchgeräten erscheinen Bildschirmtasten.

## Handy mit Wischsteuerung

Auf Touchgeräten läuft die Figur im Wischmodus automatisch vorwärts.

- Links oder rechts wischen wechselt die Spur.
- Nach oben wischen oder antippen springt.
- Nach unten wischen löst einen Spurt aus oder lässt die Figur schneller fallen.
- Die Jet-Taste aktiviert eine gekaufte Jetpack-Ladung in der Luft.

Über die Pause oder das Startmenü lässt sich die Steuerung wechseln.

## Bearbeiten und veröffentlichen

Die gesamte Spielwelt, Grafik und Spiellogik stehen in `index.html`. Die Datei lässt sich im GitHub Editor oder einem lokalen Texteditor bearbeiten.

Für GitHub Pages im Repository unter Settings → Pages als Quelle „Deploy from a branch“ wählen, dann den Hauptbranch und `/ (root)`. Änderungen an `index.html` auf diesem Branch werden anschließend veröffentlicht.

Spielguthaben und Ausrüstung werden lokal im Browser gespeichert. Sie sind nicht zwischen Geräten synchronisiert.

## Hauptmenü und Online-Spiel

Einzelspieler funktioniert direkt auf GitHub Pages. Für Mehrspieler und die gemeinsame Rangliste ist der Node.js-Server erforderlich. Er startet mit `node server.cjs` im Projektordner auf Port 3000 (oder PORT). Auf einem öffentlich erreichbaren HTTPS-Host müssen index.html und server.cjs gemeinsam bereitgestellt werden. Im Hauptmenü die HTTPS-Adresse des Servers eintragen. Der Server speichert Rekorde in leaderboard.json. Für dauerhafte Ranglisten braucht der Host dauerhaften Speicher.

Mehrspieler zeigt andere verbundene Spieler als Figuren auf der Strecke. Die Rangliste sortiert nach längster im Endloslauf zurückgelegter Strecke. Die Namen sind frei wählbare Anzeigenamen. GitHub Pages allein führt den Server nicht aus.

Der öffentliche Render-Server ist unter https://skyglimaro-server.onrender.com voreingestellt. Der kostenlose Render-Dienst kann nach Inaktivität schlafen. Seine lokale Ranglistendatei geht bei Neustart oder Neuveröffentlichung verloren. Für dauerhafte Rekorde ist externer dauerhafter Speicher nötig.
