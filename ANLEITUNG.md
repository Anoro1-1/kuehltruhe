# Kühltruhe-Scanner – aufs Handy bringen

Die App besteht aus 5 Dateien in diesem Ordner:
`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`.

Die Kamera funktioniert im Handy-Browser nur über **https**. Deshalb muss der Ordner
einmal auf einen kostenlosen Webspace mit https geladen werden.

## Weg A: GitHub Pages (kostenlos, dauerhaft)

1. Auf github.com ein Konto anlegen und ein neues, öffentliches Repository erstellen,
   z. B. `kuehltruhe`.
2. Im Repository auf „Add file“ → „Upload files“ klicken und die 5 Dateien hineinziehen,
   dann „Commit changes“.
3. Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
4. Nach ca. 1 Minute ist die App erreichbar unter
   `https://<dein-name>.github.io/kuehltruhe/`.

## Weg B: Netlify Drop

1. app.netlify.com/drop öffnen, mit einem kostenlosen Konto anmelden.
2. Den ganzen Ordner `Kuehltruhe-Scanner` auf die Seite ziehen.
3. Netlify zeigt eine https-Adresse an.

## Auf dem Handy installieren

- **Android (Chrome):** Adresse öffnen → Menü ⋮ → „Zum Startbildschirm hinzufügen“ / „App installieren“.
- **iPhone (Safari):** Adresse öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.

Beim ersten Scan fragt das Handy nach der Kamera-Erlaubnis – zulassen.

## Welche Handys?

- **Android:** Chrome, Samsung Internet, Firefox, Edge – ab etwa Android 8.
- **iPhone/iPad:** Safari ab iOS 14.3 (auch als App vom Home-Bildschirm).
- Hat das Handy einen eingebauten Barcode-Leser (Chrome auf Android), wird er genutzt;
  sonst (iPhone, Firefox) eine mitgelieferte Scanner-Bibliothek. Beides liest EAN-8/13, UPC.
- Das iPhone fragt in der Home-Bildschirm-App gelegentlich erneut nach der Kamera-Erlaubnis –
  das ist eine Eigenheit von iOS.

## Mehrere Handys synchronisieren (Firebase, kostenlos)

Der gemeinsame Bestand liegt in Google Firebase. Das richtest du **einmal** ein
(ca. 10 Minuten, Google-Konto nötig). Der kostenlose Tarif „Spark“ reicht weit aus.

1. **Projekt anlegen:** console.firebase.google.com → „Projekt hinzufügen“ →
   Name z. B. `kuehltruhe` → Google Analytics ausschalten → erstellen.
2. **Anonyme Anmeldung einschalten:** Links „Build“ → „Authentication“ → „Jetzt starten“ →
   Reiter „Anmeldemethode“ → „Anonym“ → aktivieren → Speichern.
3. **Datenbank anlegen:** „Build“ → „Firestore Database“ → „Datenbank erstellen“ →
   Standort `eur3 (Europa)` → „Im Produktionsmodus starten“.
4. **Regeln setzen:** In Firestore den Reiter „Regeln“ öffnen, alles ersetzen durch
   den folgenden Text und „Veröffentlichen“:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /haushalte/{code}/artikel/{id} {
         allow read, write: if request.auth != null && code.size() >= 20;
       }
     }
   }
   ```

   Damit kommt nur heran, wer den 24-stelligen Haushalts-Schlüssel kennt
   (steckt im QR-Code bzw. Einladungslink).
5. **Zugangsdaten holen:** Zahnrad oben links → „Projekteinstellungen“ → unten bei
   „Meine Apps“ das Symbol `</>` (Web) → App-Name eingeben, Hosting **nicht** anhaken →
   „App registrieren“. Den angezeigten Block `const firebaseConfig = { … };` kopieren.
6. **Erstes Handy:** App öffnen → oben auf „Nur dieses Handy“ → „Erstes Handy: neuen
   Haushalt anlegen“ → Block einfügen → „Haushalt anlegen“. Der bisherige Bestand wird
   hochgeladen, danach erscheint ein QR-Code.
7. **Weitere Handys:** App öffnen → „Nur dieses Handy“ → „QR-Code scannen“ → den QR-Code
   vom ersten Handy abfotografieren. Alternativ den Einladungslink per Messenger
   schicken und im Feld einfügen.

Danach zeigt oben ein grüner Punkt „Synchron“. Änderungen erscheinen auf allen Handys
nach wenigen Sekunden. Ohne Netz zeigt die App „Offline – wird nachgeholt“ und schickt
die Änderungen, sobald wieder Internet da ist.

Hinweis: Ändern zwei Handys **gleichzeitig denselben** Artikel, gewinnt die zuletzt
gesendete Änderung.

## Gut zu wissen

- Ohne Synchronisierung liegt der Bestand nur auf dem Handy. Über den Knopf „⋯“
  lässt sich jederzeit eine Sicherung speichern oder teilen.
- Kategorien schlägt die App selbst vor (Name, Produktdaten, bereits vorhandene Artikel).
  Wählst du eine andere Kategorie, merkt sie sich das für ähnliche Artikel.
- Die Artikelsuche nutzt die freie Datenbank Open Food Facts. Unbekannte Artikel
  (z. B. Eigenmarken) einfach selbst benennen – beim nächsten Scan kennt die App sie.
- Ohne Internet funktioniert alles außer der Online-Suche.
- Update der App: geänderte Dateien erneut hochladen; die App holt sie beim nächsten Öffnen.
