# Shqip Match 🦅

Eine Dating-App speziell für die **albanische Diaspora in der Schweiz** — von Kosovo über Albanien bis nach Nordmazedonien, Montenegro und ins Preshevo-Tal. Komplett zweisprachig **Deutsch / Shqip**, mit echter Swipe-Geste à la Tinder/Bumble.

> ⚠️ **Prototyp.** Demo-Auth über Cookie-Picker (kein Passwort), lokale SQLite-DB, keine echten Foto-Uploads. Nicht für Produktion gedacht.

## Features

- **Swipe-Karten** mit framer-motion-Geste (Drag, Rotate, LIKE/NOPE-Stamps)
- **Mutual-Like → Match** mit animiertem "It's a Match!"-Modal
- **Chat** zwischen Matches mit 3-Sekunden-Polling
- **Albanisch-spezifische Filter:** Herkunftsregion (Kosovo / Albanien / Nordmazedonien / Montenegro / Südserbien), Dialekt (Gegisch / Toskisch), Religion, Schweizer Kanton, Altersrange
- **Profile** mit Foto-URLs (Unsplash-Samples), Bio, Wohnkanton
- **i18n** Deutsch ↔ Albanisch — alle UI-Texte, Kantone und Regionen
- **Demo-User-Picker** zum Testen verschiedener Perspektiven aus dem Profil-Tab
- **18 vorgefertigte Profile** aus 17 Kantonen mit albanischen Namen

## Tech-Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** mit albanisch-inspirierter Palette (Rot/Schwarz/Gold)
- **Prisma** + **SQLite** (lokale `dev.db`)
- **framer-motion** für Swipe-Gesten und Match-Modal
- **lucide-react** für Icons

## Quickstart

```bash
npm install
npm run seed       # DB anlegen + 18 Profile + Demo-User
npm run dev        # → http://localhost:3000
```

Beim ersten Aufruf landest du auf `/onboarding`. Alternativ:

1. Auf der Landing-Seite einen Demo-User wählen, oder
2. Selbst ein Profil über den 3-Schritte-Wizard anlegen, oder
3. In `/profile` → **Demo-User wechseln** zwischen den 19 Seed-Profilen springen.

## Test des Match-Flows

1. Login als **Arben** → `/swipe` → bei **Blerta** nach rechts swipen
2. In `/profile` zu **Blerta** wechseln → `/swipe` → bei **Arben** nach rechts swipen
3. → "It's a Match!"-Modal erscheint
4. In `/chat/[matchId]` "Mirëdita!" senden
5. Zurück zu Arben wechseln → Nachricht erscheint via Polling im Chat

## Filter testen

`/filters` → nur **Kosovo + Gegisch** auswählen → Speichern → `/swipe` zeigt nur passende Profile.

## Sprache wechseln

Oben rechts den **DE / SQ**-Toggle nutzen. Alle UI-Texte, Kantone und Herkunftsregionen werden übersetzt.

## Projekt-Layout

```
app/                Next.js App Router (Pages + API Routes)
  api/              REST-Endpoints (profiles, swipes, matches, messages, filters, session)
  onboarding/       3-Schritte-Wizard
  swipe/            Haupt-Swipe-Deck
  matches/          Match-Liste
  chat/[matchId]/   1-zu-1-Chat
  profile/          Eigenes Profil + Demo-User-Switcher
  filters/          Discovery-Filter
components/         React-Komponenten (SwipeCard, MatchModal, ChatView, FilterPanel, …)
lib/                db, session, matching, filters, constants, i18n
prisma/             schema.prisma + seed.ts
public/             SVG-Assets (Adler, Flaggen)
```

## Skripte

| Script | Zweck |
|---|---|
| `npm run dev` | Dev-Server auf Port 3000 |
| `npm run build` | Production-Build |
| `npm run start` | Production-Server |
| `npm run seed` | DB zurücksetzen + 18 Profile + Demo-User seeden |
| `npm run db:studio` | Prisma Studio öffnen |

## Out of Scope (Prototyp)

- Echter Foto-Upload — nur URL-Felder + Unsplash-Samples
- Passwort/OAuth-Auth — Demo-Cookie genügt für Prototyping
- Push-Notifications, WebSocket-Chat
- Bezahl-/Premium-Features
- Report/Block-Backend

🇦🇱 × 🇨🇭 — Made with ❤️ in der Schweiz.
