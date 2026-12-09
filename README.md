# NETZMISSION · Lernkurs 1 · Version 2

Selbstlernkurs Informatik, Gymnasium, Jahrgang 13: Nutzen und Eigenschaften vernetzter Informations- und Kommunikationssysteme, Klassifikation von Netzwerken, TCP/IP-Referenzmodell. Roter Faden: fiktive schulische Medienwerkstatt Campus Media. Kurs 2 (IP-Adressaufbau und DNS) ist nicht enthalten.

## 1. Deployment auf GitHub und Netlify

1. ZIP **entpacken**. Die darin enthaltenen Dateien und Ordner unverändert in das Wurzelverzeichnis eines neuen GitHub-Repositorys kopieren. Insbesondere `netlify.toml`, `package.json`, `public/` und `netlify/` müssen auf derselben Ebene liegen. Nicht die ZIP selbst als einzige Datei hochladen. Es wird ein GitHub-Repository als Quelle für den Netlify-Build benötigt (nicht nur manueller statischer Drag-and-drop-Deploy).
2. In Netlify ein neues Projekt aus Git importieren, GitHub auswählen und das Repository verbinden. Die Konfiguration in `netlify.toml` setzt Build-Befehl `npm run build`, Publish-Verzeichnis `public`, Functions-Verzeichnis `netlify/functions`. Node.js 22 oder neuer verwenden; keine zusätzliche Base directory setzen. Die Abhängigkeit `@netlify/blobs` wird beim Build installiert. Ein Lockfile konnte hier mangels npm-Netzwerkzugriff nicht generiert werden; nach erfolgreichem `npm install` kann es eingecheckt werden.
3. Unter **Project configuration → Environment variables** (UI-Bezeichnungen können variieren) die Variable `TEACHER_CODE` anlegen. Als Wert einen langen zufälligen, geheimen Code wählen (z. B. aus einem Passwortmanager, mindestens 20 Zeichen empfohlen). Die Variable muss für den Produktionskontext und Netlify Functions verfügbar sein. Wert niemals in das GitHub-Repository schreiben. Speichern und erneut deployen, falls das Projekt bereits veröffentlicht wurde.
4. Deployment auslösen. Netlify Blobs wird aus der Function beim ersten Zugriff automatisch verwendet (`getStore` mit Namen `netzmission-kurs1`). Es sind keine SQL-Tabellen, kein Supabase-Konto, keine `AUTH`-Variable und kein zusätzlicher Blob-Schlüssel nötig. Netlify stellt den Blob-Kontext der Function bereit.
5. Produktions-URL öffnen. Zuerst eine Lehrkraft mit Rolle Lehrkraft, Klassenbezeichnung, Nickname, Passwort und `TEACHER_CODE` registrieren. Die Lehrkraft legt damit kein globales Admin-Konto an, sondern einen klassenbezogenen Zugang. Die Klassenbezeichnung wird ohne Beachtung der Groß-/Kleinschreibung und mit entfernten Rand-Leerzeichen zugeordnet (z. B. `13A` und `13a`; `13 A` ist eine andere Klasse). Schüler registrieren sich mit Rolle Schüler/Schülerin, derselben Klassenbezeichnung, Nickname und Passwort.

Bei Netlify-Diensten gelten die Konditionen und Kontingente des eigenen Tarifs. Die Anwendung benötigt für Online-Konten Internet und eine erfolgreiche Function-Ausführung. Bei einer reinen statischen Vorschau funktionieren Inhalte, Aufgaben, lokaler Gastfortschritt und Galerie; die Anmeldung erfordert den Netlify-Backenddienst.

## Aktualisierung von Version 1

Bei einem bestehenden GitHub-/Netlify-Projekt die Dateien aus dieser ZIP im gleichen Repository ersetzen/ergänzen und erneut deployen. `TEACHER_CODE`, Blob-Store, alte Aufgaben-IDs und Gast-Speicherschlüssel bleiben unverändert. Der zusätzliche Test ist freiwillig; der Pflichtfortschritt bleibt bei 40 Aufgaben. Bestehende Konten und Fortschritte sollen dadurch erhalten bleiben; vor produktiver Aktualisierung Testkonto prüfen und ggf. Datensicherung nach dem schulischen Lösch-/Sicherungskonzept durchführen. Neue Aufgaben können zusätzlich XP bringen.

## 2. Unterricht und Materialien

- 4 nummerierte Kapitel mit 12 Unterkapiteln, 8 interaktiven Schaubildern, Definitionen, Beispielen, Glossar.
- 32 reguläre Übungen, 16 freiwillige Vertiefungsaufgaben, 16 Bonusaufgaben, 8 reguläre Testaufgaben und 8 freiwillige Extra-Testaufgaben (80 Aufgaben insgesamt). Alle 80 Aufgaben verfügen über individuelle Hinweise. Alle 12 Unterkapitel enthalten zusätzliche farbige Alltagsbeispiele. Jedes Unterkapitel hat 4 Übungen (1 AFB I, 2 AFB II, 1 AFB III). Die 64 Nicht-Bonus-Aufgaben inkl. beider Tests sind 25/50/25 verteilt. Der Pflichtfortschritt umfasst 40 Aufgaben (32 Übungen + 8 Testaufgaben). Der Kurs enthält keine Bearbeitungszeitvorgaben. Umfangreiche offene Aufgaben und freiwillige Übungen können nach Bedarf genutzt werden; die Lehrkraft sollte die Passung zum verfügbaren Unterrichtsumfang vorab prüfen.
- Aufgaben: Single Choice, Multiple Choice, Richtig/Falsch, Zuordnung, Reihenfolge per Drag-and-drop sowie Tasten für Touch und Tastatur, Freitext, FILIUS-Labore. Automatische Prüfung für geschlossene Aufgaben; Freitext mit Musterlösung und Selbstkontrolle. Hinweise sind unabhängig von der Musterlösung aufklappbar und kosten keine XP. Musterlösungen sind nach Rückfrage sichtbar. Beide Tests sind Selbsttests, keine sichere Prüfung.
- 3 Labore: A Sternnetz/Ping, B Client-Server, C HTTP und TCP/IP. Alle drei Labore und zwei freiwillige Erweiterungsversuche haben aufklappbare Schritt-für-Schritt-Anleitungen. Die drei Hauptlabore enthalten Original-Vorlagen und Vergleichstopologien unter `public/filius/`. Die Dateien enthalten nur Geräte, IP-Adressen und Kabel; Programme werden gemäß Arbeitsauftrag in FILIUS installiert und gestartet. Kein automatischer Import oder Bewertung von Schüler-FLS-Dateien. Die Lösung enthält zusätzlich ausführliche erwartete Beobachtungen. Dateien werden mit `tests/generate_filius.py` reproduzierbar erzeugt. Die Archive sind auf ZIP-Integrität, wohlgeformtes JavaBean-XML und konsistente Referenzen geprüft. Die Datei-Kompatibilität in einer tatsächlichen FILIUS-Installation ist **noch zu testen**. Der Kurs enthält eine manuelle Ausweichanleitung, falls das Öffnen nicht klappt.
- Die Website ist responsiv gestaltet; FILIUS-Desktop-Anwendung muss auf einem geeigneten Rechner ausgeführt werden. Auf Smartphones können Inhalte und Browserübungen bearbeitet werden. Die Labore können am Rechner fortgesetzt werden.
- XP werden einmal je erfolgreich geprüfter/selbst bestätigter Aufgabe gutgeschrieben, bleiben auch bei nachträglicher Überarbeitung bestehen und können für kosmetische Gegenstände ausgegeben werden. Fortschritt und XP sind Lernmotivation, keine objektive Benotung. 11 Galeriegegenstände (inkl. Standardavatar), Level, sichtbare Avatare, Haustiere, Accessoires, Kapitelabzeichen. Keine Bestenliste und keine kostenpflichtigen Käufe.
- Acht Selbsteinschätzungen auf einer Skala 1–5, getrennte offene/erledigte Liste, rückgängig machbar. Antwortdokument über `Antworten / PDF` → `PDF / Drucken`, dann im Browser-/Systemdruckdialog „Als PDF speichern“ oder entsprechende mobile Teilen-/Druckfunktion wählen. Keine zusätzliche PDF-Bibliothek.
- Der Gastmodus speichert im Browser (localStorage); Kontofortschritt und Gastfortschritt bleiben bewusst getrennt. Es gibt keine automatische Migration. Wer geräteübergreifend arbeiten möchte, meldet sich vor der Bearbeitung an. Änderungen am Online-Konto werden sequenziell an die Function gesendet. Gleichzeitige Bearbeitung auf zwei Geräten kann zu einem Konflikt führen: Der Serverstand wird geladen, nicht bestätigte Änderungen können verloren gehen. Nach Fehlern Antworten erneut prüfen. Kein Offline-Cloud-Sync.

## 3. Lehrkraftfunktionen

- Klassenliste mit absolviertem Pflichtumfang, XP und einzelnen Antworten inkl. Selbstkontrolle.
- Einzelne Schülerfortschritte oder gesamten Klassenfortschritt zurücksetzen (inkl. XP, Galerie, Selbstcheck); Konten bleiben erhalten.
- Schülerkonten entfernen; vorhandene Sitzungen werden dadurch ungültig. Eine erneute Registrierung mit demselben Namen ist möglich.
- Vorläufiges zufälliges Passwort vergeben. Alle alten Sitzungen werden ungültig; beim nächsten Login muss das Passwort geändert werden. Vorläufiges Passwort sicher und individuell weitergeben. Es wird nicht dauerhaft im Klartext gespeichert und ist nur direkt nach Rücksetzung sichtbar.
- Lehrkraft-Passwort lässt sich nach Login ändern. Für vergessene Lehrkraftpasswörter gibt es keinen automatischen Wiederherstellungsdienst: bei Bedarf neuen Lehrkraftzugang mit geheimem Code und anderem Nicknamen in derselben Klasse registrieren; alte Konten administrativ über Netlify Blobs entfernen.

Der gemeinsame Lehrkraft-Code dient nur zur Registrierung. Er gewährt bei Kenntnis die Registrierung als Lehrkraft für beliebige Klassenbezeichnungen. Deshalb niemals an Schüler weitergeben. Ein Wechsel des Codes sperrt bestehende Lehrkraftkonten nicht. Schüler geben ihre Klasse selbst an; es erfolgt keine zusätzliche schulische Identitätsprüfung. Bei einem öffentlichen Link können Außenstehende Schülerkonten anlegen. Für einen vertraulichen Schulbetrieb ggf. vorgeschalteten Zugangsschutz bzw. weitere Registrierungskontrollen ergänzen.

## 4. Technische Architektur, Datenschutz und Betrieb

- Statische Website in `public/`, keine Frameworks, Tracking-Skripte oder externen Fonts. HTML/CSS/JavaScript, SVG-Diagramme und System-Emoji.
- `netlify/functions/api.mjs` ist die Netlify-Function, `netlify/handler.mjs` die testbare Serverlogik. Site-weite Blob-Speicherung, starke Konsistenz und atomare Schreibbedingungen. Die Logik prüft serverseitig Rollen, Klasse und Revision, objektive Antwortschlüssel und Käufe. Passwörter werden mit zufälligem Salt und scrypt gehasht, Sitzungstoken zufällig erzeugt und serverseitig gehasht gespeichert, Cookies HttpOnly/Secure/SameSite. Einfache Rate-Limits auf Authentifizierungsendpunkte. Diese Maßnahmen ersetzen kein professionelles Sicherheits-Audit.
- Blob-Schlüssel: `u/` Konten (inkl. Fortschritt), `s/` Sitzungen (14 Tage Gültigkeit), `rate/` technische Rate-Limit-Datensätze. Passwortänderung, Rücksetzung oder Kontolöschung invalidieren frühere Sitzungen. Abgelaufene Sitzungs- und Rate-Limit-Datensätze sind nicht automatisch physisch gelöscht. Betreiber müssen im Rahmen des schulischen Löschkonzepts den Store regelmäßig prüfen/aufräumen (abgelaufene Sitzungen anhand `expires`, Rate-Limits anhand `start`; keine gültigen Konten versehentlich löschen). Das Löschen des gesamten Stores entfernt alle Konten und Fortschritte.
- Keine Klarnamen, keine E-Mail-Adressen erforderlich. Lehrkräfte können die Antworten ihrer Klasse lesen. Vor produktivem Einsatz schulische Freigabe, Rechtsgrundlage, Netlify-Auftragsverarbeitung, mögliche Drittlandübermittlung, Speicherregion, Datenschutzerklärung, Impressum und Löschfristen prüfen. Die Website enthält einen technischen Datenschutzhinweis als Ausgangspunkt; Verantwortliche/Kontakt und die erforderlichen Pflichtangaben müssen durch die Schule ergänzt werden. Der KI-Nachweis ist so formuliert, dass die abschließende fachliche Prüfung noch durch die Lehrkraft erfolgt.

## 5. Prüfprotokoll und Abnahme vor dem Unterricht

Erfolgreich ausgeführt: `npm run build` (Syntaxprüfung); `npm test` (Antwortlogik, Aufgabenverteilung, XP/Galerie, Selbsteinschätzung sowie Klassenisolation, Registrierung, Passwortprüfung, Revisionskonflikt, Reset, Löschung und Passwortwechsel gegen einen simulierten Blob-Speicher). Sechs FLS-ZIP/XML-Dateien validiert. Version 2: sieben automatisierte Tests bestanden, einschließlich Vorlagenrendering mit simuliertem DOM (alle 80 Hinweise, Alltagsbeispiele, FILIUS-Anleitungen und beide Tests). Ein erneuter Chromium-Smoke-Test wurde versucht, lieferte jedoch innerhalb des Testzeitlimits keine DOM-Ausgabe. Ein echter visueller Browser-Test steht daher noch aus. Kein echter Netlify-Deploy, kein npm-Download, kein FILIUS-Lauf und kein Android-/iOS-/Safari-Gerätetest in der Erstellungsumgebung möglich. Daher ist das Projekt ein vollständiger, für Netlify vorbereiteter **Abnahmekandidat**, nicht eine bereits im realen Betrieb validierte Plattform.

Vor Schülerfreigabe bitte folgende Schritte auf der echten Netlify-URL durchführen:

- Gastmodus öffnen, Aufgabe lösen, Seite neu laden, Antwortbericht drucken/PDF speichern. Smartphone-Ansicht und Touch-Bedienung (Reihenfolge über Pfeile) prüfen.
- Zwei Test-Schülerkonten derselben Klasse und ein Konto einer anderen Klasse registrieren, Lehrkraft registrieren. Bei Schüler A Aufgaben lösen, abmelden und auf anderem Gerät anmelden. Lehrkraft muss nur ihre Klasse sehen. Reset und Löschung an Testkonten prüfen; Passwort zurücksetzen und Änderung erzwingen.
- Alle sechs FLS-Dateien in der schuleigenen FILIUS-Version öffnen; A Ping, B einfacher Client/Echo-Server, C HTTP/Datenaustausch praktisch nachvollziehen. Gegebenenfalls mit der schulischen Version neu speichern.
- Datenschutz, Impressum, KI-Nachweis, Aufgaben und Musterlösungen redaktionell freigeben. Testkonten entfernen und den Kurslink erst danach an die Klasse weitergeben.

## 6. Fachliche/technische Grundlagen und Links

Die fachliche Grundlage ist der im Auftrag genannte Lehrplanabschnitt samt vorausgehender Unterrichtsplanung. Zusätzliche Skripte oder Präsentationen lagen nicht vor. Inhalte, Fallbeispiele und Schaubilder wurden eigenständig erstellt.

- FILIUS: https://www.lernsoftware-filius.de/ ; Quellprojekt: https://gitlab.com/filius1/filius
- Dateiformat-Referenz (JavaBean-Aufbau der FLS-Archive): https://gitea.mdg-hamburg.de/julian.kiedaisch/mdg-filius/commit/314f69651502ff8dc6c16b2758fa9adf36533fed ; die mitgelieferten FLS-Topologien wurden eigenständig erzeugt, nicht als fremde Beispieldateien kopiert.
- TCP: RFC 9293 https://www.rfc-editor.org/rfc/rfc9293 ; UDP: RFC 768 https://www.rfc-editor.org/rfc/rfc768 ; IPv4: RFC 791 https://www.rfc-editor.org/rfc/rfc791 .
- Netlify Blobs: https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- Netlify Functions / Variablen: https://docs.netlify.com/build/functions/environment-variables/
- KI-Kennzeichnung: https://www.uni-hamburg.de/lehre-navi/lehrende/orientierungsrahmen-gki

- FILIUS-Bedienung (Echo-Server, einfacher Client und Datenaustauschanzeige): https://fachportal.lernnetz.de/sh/faecher/informatik/aktuelles/erste-schritte-mit-filius.html


## Neuerungen in Version 2.1

- Neues Abschlusskapitel **Lernübersichten**
- Umfassende Zusammenfassungen zu allen vier fachlichen Missionen
- Zusätzliche interaktive Wiederholungsschaubilder
- Kompetenzorientierter Schnellcheck zur Testvorbereitung
- Direkte Sprungmöglichkeiten zurück in die passenden Kapitel

## Prüfhinweis

Auch in dieser Version wurden die automatisierten Tests erfolgreich ausgeführt. Nicht praktisch getestet werden konnten weiterhin das echte Netlify-Deployment in Ihrer Zielumgebung sowie das Öffnen der `.fls`-Dateien in einer lokal installierten FILIUS-Version. Prüfen Sie diese Punkte bitte vor dem Einsatz mit einer Lerngruppe.
