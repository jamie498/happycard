# STRIKER ARENA ⚽

Ein responsives Penalty-Shootout-Minispiel mit Konto-UI und Online-Rangliste (Supabase).

## 1. Online stellen
Das Spiel liegt in `striker-arena/index.html`. Wenn GitHub Pages für dieses Repository aus dem Root-Verzeichnis veröffentlicht, sollte es nach dem Deploy unter folgender Adresse erreichbar sein:

https://jamie498.github.io/striker-arena/

## 2. Online-Konten und Rangliste aktivieren
Die Webseite benötigt ein eigenes Supabase-Projekt:
1. Erstelle ein Projekt bei https://supabase.com/.
2. Öffne im Projekt den SQL Editor und führe den Inhalt von `striker-arena/schema.sql` aus.
3. Öffne Project Settings → API und kopiere Project URL und den anon/public key.
4. Ersetze in `index.html` die Werte `YOUR_SUPABASE_PROJECT_URL` und `YOUR_SUPABASE_ANON_KEY`.
5. Aktiviere bei Bedarf E-Mail-Bestätigung unter Authentication → Providers → Email.
6. Committe die geänderte Datei. GitHub Pages veröffentlicht sie anschliessend.

Der anon/public key ist für Browser-Apps vorgesehen; niemals den `service_role`-Key in HTML oder JavaScript eintragen. Die SQL-Regeln erlauben angemeldeten Nutzern nur, Scores unter ihrer eigenen User-ID einzutragen.

## Hinweis zum Wettbewerb
Das ist ein spielbarer Starter. Die Rangliste vertraut noch auf den vom Browser gesendeten Score und ist daher nicht manipulationssicher. Für einen ernsthaften Wettbewerb müsste die Spielrunde serverseitig validiert werden.
