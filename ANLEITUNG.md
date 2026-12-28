# Kulturkirche Beuthen e.V. – Webseiten einrichten

Es gibt zwei Webseiten:

| Ordner | Was | Wer ändert es? |
|---|---|---|
| `hauptseite/` | Startseite mit Geschichte der Kirche, Verein, Besuch & Kontakt, Impressum, Datenschutz. Zeigt automatisch die nächsten 4 Termine. | Nur wer Zugriff auf das GitHub-Repository hat (fester Inhalt). |
| `termine/` | Terminseite mit den Reitern **Aktuell** und **Rückblick** (mit Jahresfilter und Suche). | Vereinsmitglieder, bequem im Browser über **Pages CMS**. |

Ob ein Termin „aktuell“ oder „vergangen“ ist, ergibt sich automatisch aus dem Datum. Niemand muss Termine verschieben.

## Warum diese Lösung?

- **Kostenlos und wartungsarm:** Beide Seiten sind reine HTML-Dateien ohne Datenbank, ohne WordPress, ohne Updates und ohne Sicherheitslücken in Plugins.
- **Hosting:** GitHub Pages (kostenlos). Eine eigene Adresse wie `kulturkirche-beuthen.de` lässt sich verbinden (Domain kostet ca. 5–15 € im Jahr).
- **Terminverwaltung:** [Pages CMS](https://pagescms.org) ist ein kostenloses Bearbeitungsprogramm im Browser. Mitglieder werden per E-Mail eingeladen und brauchen **kein GitHub-Konto**. Sie sehen nur ein Formular mit Titel, Datum, Uhrzeit, Ort, Beschreibung und Bild, das Aussehen der Seite können sie nicht verändern.
- **Datenschutz:** Keine Cookies, kein Tracking, keine Google-Schriften.

## Einrichtung (einmalig, ca. 30–45 Minuten)

### 1. GitHub-Konto und zwei Repositories
1. Auf [github.com](https://github.com) ein Konto für den Verein anlegen (oder ein vorhandenes nutzen).
2. Zwei **öffentliche** Repositories anlegen, z. B. `kulturkirche-hauptseite` und `kulturkirche-termine`.
3. Den Inhalt von `hauptseite/` bzw. `termine/` jeweils hochladen („Add file → Upload files“). Wichtig: Bei `termine/` auch die versteckte Datei `.pages.yml` und den Ordner `bilder/` mit hochladen.

### 2. GitHub Pages einschalten
In jedem Repository: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
Nach 1–2 Minuten sind die Seiten erreichbar, z. B.
`https://kulturkirche-beuthen.de` und `https://termine.kulturkirche-beuthen.de` (eigene Domain bei IONOS, DNS zeigt auf GitHub Pages).

### 3. Die beiden Seiten verbinden
- In `hauptseite/assets/einstellungen.js` die Adresse der Termine-Seite eintragen.
- In `termine/assets/einstellungen.js` die Adresse der Hauptseite eintragen.

### 4. Terminverwaltung einrichten
1. Auf [app.pagescms.org](https://app.pagescms.org) mit GitHub anmelden.
2. Die Pages-CMS-App für das Repository `kulturkirche-termine` installieren und das Repository öffnen.
3. Unter **Veranstaltungen** erscheinen die Beispieltermine. Diese löschen und echte Termine eintragen.
4. Unter **Collaborators → Invite collaborator** die E-Mail-Adressen der Mitglieder eintragen, die Termine pflegen sollen.

Nach dem Speichern ist eine Änderung nach etwa einer Minute auf beiden Seiten sichtbar.

### 5. Eigene Domain (optional)
Domain bei einem Anbieter kaufen, dann in GitHub unter **Settings → Pages → Custom domain** eintragen (z. B. `www.kulturkirche-beuthen.de` für die Hauptseite, `termine.kulturkirche-beuthen.de` für die Termine) und beim Domain-Anbieter die DNS-Einträge setzen, die GitHub anzeigt.

## Bearbeiter-Zugänge: wenige Verwalter, alle anderen per E-Mail

**Verwalter** (Ben und ein bis zwei weitere Personen) können neue Bearbeiter freischalten. Alle anderen pflegen nur Termine und brauchen dafür nur ihre E-Mail-Adresse.

**Weiteren Verwalter hinzufügen (einmalig, Ben):**
1. Die Person legt ein kostenloses GitHub-Konto an.
2. Ben öffnet das Repository `kulturkirche-termine` → **Settings → Collaborators → Add people** und lädt die Person ein.
3. Die Person nimmt die Einladung an und meldet sich bei [app.pagescms.org](https://app.pagescms.org) mit „Mit GitHub anmelden“ an.

**Neuen Bearbeiter freischalten (jeder Verwalter):**
In Pages CMS das Projekt öffnen → **Collaborators → Invite collaborator** → E-Mail-Adresse eintragen. Die Person bekommt eine E-Mail und meldet sich mit genau dieser Adresse an. Ein GitHub-Konto braucht sie nicht.

**Zugang entziehen:** In Pages CMS unter **Collaborators** entfernen. Bei Verwaltern zusätzlich in GitHub unter **Settings → Collaborators**.

Tipp: Mindestens zwei Verwalter, damit der Verein nie ausgesperrt ist. Alle Änderungen bleiben mit Datum in der Versionsgeschichte und lassen sich rückgängig machen.

## Feste Texte bearbeiten (Hauptseite)

Auch die Texte der Hauptseite lassen sich in Pages CMS bearbeiten:
1. [app.pagescms.org](https://app.pagescms.org) öffnen, mit GitHub anmelden.
2. Falls nötig: **Install / Add repository** und **kulturkirche-hauptseite** freigeben.
3. Das Repository **kulturkirche-hauptseite** öffnen und links **Texte der Webseite** wählen.
4. Felder ausfüllen (z. B. Vorstand, IBAN) und **Save** klicken. Nach etwa 1 Minute ist alles online.

Leere Felder zeigen weiter den gelben Platzhalter. Wenn alles ausgefüllt ist, den Haken bei **Gelbe Hinweiskästen anzeigen** entfernen.

## Vor dem Start bitte ausfüllen
In `hauptseite/index.html`, `impressum.html` und `datenschutz.html` sind alle offenen Angaben **gelb markiert** (`class="platzhalter"`). Wenn alles ausgefüllt ist, die gelben Hinweiskästen (`class="entwurf"`) löschen.
Der Geschichtstext ist ein Entwurf auf Grundlage der Angaben der Stadt Trebbin und sollte vom Verein geprüft werden.

## Für Mitglieder: Termin eintragen
1. Einladungs-E-Mail öffnen und mit genau dieser E-Mail-Adresse anmelden.
2. **Veranstaltungen** öffnen → neuen Eintrag hinzufügen.
3. Titel und Datum sind Pflicht. Alles andere ist freiwillig. Bilder am besten im Querformat.
4. **Speichern.** Fertig.

Einen Termin vorübergehend ausblenden: Haken bei „Auf der Webseite anzeigen“ entfernen.
