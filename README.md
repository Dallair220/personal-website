# paulhermann.me

Persönliche Website von Paul Hermann, Fullstack-Entwickler aus Köln. Einseitige Präsentation von Profil, Projekt-Highlight, Werdegang und Kompetenzen, dazu eine separate Impressum-Seite. Inhaltssprache ist Deutsch.

Live: [paulhermann.me](https://paulhermann.me)

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** für das Design-System (dunkelblaue Flächen, Stahlblau als Akzent)
- **react-icons** für Icons
- **next/font** für Inter, **next/og** für das generierte OpenGraph-Bild
- Keine Animationsbibliothek. Einblendungen laufen über CSS-Keyframes und respektieren `prefers-reduced-motion`.

## Lokale Entwicklung

Voraussetzung: Node 22.x

```bash
npm install
npm run dev          # Dev-Server auf http://localhost:3000
npm run dev:turbo    # Dev-Server mit Turbopack
npm run build        # Produktions-Build
npm run start        # Produktions-Build lokal ausliefern
npm run lint         # ESLint via next lint
```

Ein Test-Setup gibt es nicht.

## Struktur

| Pfad | Inhalt |
|------|--------|
| `lib/data.ts` | Sämtliche Inhalte als typisierte Konstanten. Einzige Datei, die für Textänderungen angefasst werden muss. |
| `app/layout.tsx` | Root-Layout, Metadaten, SEO |
| `app/page.tsx` | Startseite, stapelt die Sektionen, JSON-LD Person-Schema |
| `app/impressum/page.tsx` | Impressum |
| `app/opengraph-image.tsx` | OG-Bild, zur Build-Zeit generiert |
| `components/` | Sektionen (Hero, Profil, Projekt, Werdegang, Kompetenzen, Kontakt) plus Header, Footer und der `Section`-Wrapper |
| `lib/hooks.ts` | `useActiveSection`, hebt den sichtbaren Abschnitt in der Navigation hervor |

Die Navigation ist rein hashbasiert. Die Abschnitts-IDs leiten sich aus `links` in `lib/data.ts` ab, `Section` setzt sie als `id`. Wer einen Abschnitt umbenennt, ändert nur `links` und den Aufruf der jeweiligen Komponente.

Bis auf `components/header.tsx` sind alle Komponenten Server Components.

## Deployment

Gehostet auf **Vercel**, verbunden mit dem GitHub-Repository. Ein Push auf `main` löst den Produktions-Deploy aus, Pushes auf andere Branches erzeugen Preview-Deployments. Es gibt keine Build-Konfiguration im Repo, Vercel erkennt Next.js automatisch. Umgebungsvariablen werden nicht benötigt.

Wird die Domain gewechselt, muss `site.url` in `lib/data.ts` angepasst werden. Der Wert speist `metadataBase`, die Canonical-URLs, `sitemap.xml` und `robots.txt`.

## Hinweis zu `public/`

Alles unter `public/` ist öffentlich abrufbar, auch ohne Verlinkung im Seiteninhalt. Vor dem Ablegen von Dateien dort also prüfen, ob sie wirklich öffentlich sein sollen.
