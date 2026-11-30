# Hausarztpraxis Nettelnburg – Website-Entwurf

Pitch-Entwurf von Albrecht IT Services GmbH für einen Neuauftritt von
praxis-nettelnburg.de. Statische Seite: Vite + React + TypeScript, Tailwind v4,
wouter. Jede Seite wird beim Build **vorgerendert** (echtes HTML mit eigenem
Titel, Description, Canonical, Open Graph und JSON-LD `MedicalClinic`/`Physician`).

Herkunft: Replit-Entwurf „FirebrickNervousWorkspaces“ (`artifacts/praxis-nettelnburg`),
als eigenständiges Projekt übernommen. Briefing: `UEBERGABE.md` (nicht im Repo).

| | |
|---|---|
| Vorschau | https://nettelnburg.albrecht-its.de (noindex) |
| Deploy-Repo | `albrecht-its/praxis-nettelnburg-web`, lokal `C:\Claude\praxis-nettelnburg-web` |
| VM-Ordner | `E:\Web\PraxisNettelnburg` |

## Schnellstart

```powershell
npm install
npm run dev        # Entwicklung
npm run build      # Produktionsbuild nach dist/public (inkl. Prerendering)
npm run serve      # Build testen wie auf dem Webserver, http://localhost:4174
npm run typecheck
```

## Ausrollen

```powershell
.\scripts\sync-deploy.ps1          # baut und kopiert nach C:\Claude\praxis-nettelnburg-web\site
```

Danach im Deploy-Repo committen und pushen; die VM holt den Stand innerhalb
von drei Minuten selbst ab.

## Konfiguration

- **Online-Rezeption:** `ONLINE_REZEPTION_URL` in `src/config.ts` – die einzige
  Stelle. Leer = alle Schaltflächen öffnen einen Hinweisdialog mit Telefonnummer;
  mit URL führen sie direkt zur Online-Rezeption.
- `VITE_SITE_URL` (Standard `https://nettelnburg.albrecht-its.de`) und
  `VITE_DRAFT_MODE` (Standard `true` = noindex, robots.txt gesperrt), siehe `.env.example`.

Livegang-Build:

```powershell
$env:VITE_SITE_URL="https://praxis-nettelnburg.de"; $env:VITE_DRAFT_MODE="false"; npm run build
```

## Inhalte

- Praxisdaten, Ärzte, Navigation, Fotos: `src/content/practice.ts`
- Schwerpunkte, Leistungen, Nachhaltigkeit: `src/content/services.ts`
- Sprechzeiten (inkl. „Heute geöffnet“, Europe/Berlin): `src/lib/hours.ts`
- Titel/Descriptions je Seite: `src/lib/meta.ts`
- Impressum/Datenschutz: `src/pages/legal.tsx`

## Bilder

Nur echte Praxisfotos von praxis-nettelnburg.de (9 Fotos aus dem Briefing,
dazu das Teamfoto `Gruppenbild-h` als Hero und Open-Graph-Bild sowie das Logo).
Die Originale in voller Auflösung liegen in `assets-src/` (nicht im Repo, ~90 MB).
`npm run images` erzeugt daraus `public/images/`: AVIF + WebP + JPEG-Fallback in
zwei Breiten, Logo-Varianten, Favicons, `og-praxis.jpg`.

## Datenschutz-Technik

Keine externen Requests beim Laden: Systemschriften, keine Tracker, keine CDNs,
keine eingebettete Karte. Google Maps, HVV, Newsletter, Kammer/KV sind normale
Links (neues Fenster). Kein Cookie-Banner nötig.
