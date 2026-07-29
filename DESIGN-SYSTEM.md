# La Chocolatera — Design System

> **Version 1.0** · Basis für alle Design- und Entwicklungsmaßnahmen  
> Tokens: `design-tokens.json` · Import via Tokens Studio for Figma

---

## Figma-Einrichtung

### Tokens importieren
1. Plugin **[Tokens Studio for Figma](https://tokens.studio/)** installieren
2. In Tokens Studio: **Sync → Import → JSON** → `design-tokens.json` hochladen
3. Zwei Token-Sets werden angelegt: `global` (Palette) und `semantic` (Verwendung)
4. **Apply to Document** → Figma Variables werden automatisch erstellt
5. Im Design arbeitest du immer mit `semantic`-Tokens — nie direkt mit `global`

### Schriften einrichten
| Font | Quelle | Verwendung |
|---|---|---|
| **Arida Medium** | Lizenz prüfen / Adobe Fonts | Display, H1–H3 |
| **Wotfard** | [Fenotype](https://fenotype.com) | H4–H6, Body, UI |

---

## 1. Markenpersönlichkeit

### Die vier Säulen

| Säule | Kern | Im Design sichtbar durch |
|---|---|---|
| **Authentisch** | Herkunft zeigen, echte Menschen, echter Ort | Fotografie (keine Stock-Bilder), Handschrift-Akzente, Rohheit der Textur |
| **Hedonistisch** | Sinnesfreude, Genuss, Lust am Geschmack | Goldtöne, weiche Kurven, satte Farben, sensorische Copywriting |
| **Caring** | Wir kümmern uns – um Menschen, Bauern, Regenwald | Warme Farbtöne, runde Formen, einladende Typografie |
| **Hochwertig** | Rares Produkt, Handwerk, Präzision | Großzügiges Weißraum, Arida als Display-Font, Gold als Akzentfarbe |

### Tonality
**Do:** Warme Direktansprache (du), Sinnesdetails, konkrete Herkunft, Leidenschaft  
**Don't:** Corporate-Sprech, übertriebene Health-Claims, generisches "Bio & Nachhaltig"-Bingo

> *„Direkt vom Hof in Ecuador, von Miriam handgepflückt"* ✓  
> *„Hochwertiges Bio-Produkt aus nachhaltigem Anbau"* ✗

---

## 2. Farbsystem

### Kernpalette

| Token | Hex | Vorschau | Verwendung |
|---|---|---|---|
| `midnight-900` | `#09192D` | ████ | Primäre Dark-Surface, Headlines auf hell |
| `violet-600` | `#584980` | ████ | Akzent, Links, Illustration-Schatten |
| `lavender-100` | `#F5F4FF` | ████ | Helle Section-BG, Cards |
| `lavender-50` | `#FAFAFF` | ████ | Seiten-Hintergrund (Basis) |
| `gold-700` | `#BA8219` | ████ | Dunkles Gold, Icons, Text auf hell |
| `gold-500` | `#D9A123` | ████ | Primärer Gold-Akzent |
| `gold-300` | `#FFCE60` | ████ | Helles Gold, CTAs, Highlights |
| `cream-50` | `#FEFCFA` | ████ | Warmweiß, Card-Hintergrund |

### Abgeleitete Schattierungen

**Midnight (Navy)**
```
950 #050E1A  →  900 #09192D  →  800 #0D2440  →  700 #1A3A5C
600 #2B5080  →  500 #3A6EA8  →  400 #5A90C8  →  300 #8AB4DA
```

**Violet**
```
950 #1A1030  →  900 #2D2445  →  800 #3D3260  →  700 #4A3D72
600 #584980  →  500 #6F5E98  →  400 #8D7CB0  →  300 #A899C8  →  100 #D4CEEA
```

**Gold**
```
900 #5C3D08  →  800 #7B540F  →  700 #BA8219  →  600 #CC9420
500 #D9A123  →  400 #E8B840  →  300 #FFCE60  →  200 #FFE099  →  50 #FFF5D6
```

### Semantische Farben (immer diese verwenden)

```
color.background.page     → #FAFAFF   (Seitenhintergrund)
color.background.surface  → #FEFCFA   (Cards, Panels)
color.background.raised   → #F5F4FF   (Abgehobene Flächen)
color.background.dark     → #09192D   (Dunkle Sections, Hero)

color.foreground.primary   → #09192D   (Primärtext)
color.foreground.secondary → #1A3A5C   (Sekundärtext)
color.foreground.muted     → #6B7280   (Hinweistext)
color.foreground.inverse   → #FEFCFA   (Text auf Dunkel)

color.accent.primary  → #D9A123   (Haupt-Akzent)
color.accent.bright   → #FFCE60   (CTA, Highlights)
color.accent.deep     → #BA8219   (Dunkles Gold)
color.accent.violet   → #584980   (Violet Akzent)
```

### Farbkombinationen

| Kombination | Verwendung |
|---|---|
| Midnight `#09192D` + Gold `#FFCE60` | Hero, Dark Sections, Premium CTAs |
| Lavender `#FAFAFF` + Midnight `#09192D` | Standard-Seiten, helle Sections |
| Gold `#D9A123` + Cream `#FEFCFA` | Cards, Badges, Featured Elements |
| Violet `#584980` + Lavender `#F5F4FF` | Akzent-Sections, Callouts |

---

## 3. Typografie

### Fonts & Einsatz

**Arida Medium** → Emotionale Headline-Stimme. Persönlichkeit, Wärme, Charakter.  
**Wotfard** → Klare Lesbarkeit für alle Fließtexte und UI-Elemente.

### Wotfard-Schnitte

| Schnitt | Weight | Verwendung |
|---|---|---|
| Wotfard Light | 300 | Lange Fließtexte, Bildunterschriften, Intro-Absätze |
| Wotfard Regular | 400 | Standard Body, Mengentexte |
| Wotfard Medium | 500 | Subheadings, Tab-Labels, Formularbeschriftungen |
| Wotfard SemiBold | 600 | Buttons, H4–H5, starke Labels, Navigation |
| Wotfard Bold | 700 | Badges, Overlines, Emphasis, Tabellenköpfe |

### Type Scale

| Token | Größe | Font | Weight | Line-Height | Letter-Spacing |
|---|---|---|---|---|---|
| `display` | 96px | Arida | Medium | 1.0 | −0.02em |
| `h1` | 72px | Arida | Medium | 1.05 | −0.02em |
| `h2` | 48px | Arida | Medium | 1.1 | −0.01em |
| `h3` | 36px | Arida | Medium | 1.15 | −0.01em |
| `h4` | 28px | Wotfard | SemiBold | 1.25 | 0 |
| `h5` | 20px | Wotfard | SemiBold | 1.3 | 0 |
| `body-lg` | 18px | Wotfard | Light | 1.75 | 0 |
| `body` | 16px | Wotfard | Regular | 1.65 | 0 |
| `body-sm` | 14px | Wotfard | Regular | 1.6 | 0 |
| `caption` | 12px | Wotfard | Medium | 1.5 | +0.04em |
| `overline` | 11px | Wotfard | Bold | 1.4 | +0.12em (uppercase) |

### Typografie-Regeln

- **Overline** immer `text-transform: uppercase`
- **Display / H1–H2** nie unter 40px anzeigen → auf Mobile kürzen, nicht skalieren
- **Zeilenlänge Body-Text:** max. 70 Zeichen (ca. 640px bei 16px)
- **Arida nie für Fließtext** — ausschließlich Headlines

---

## 4. Spacing

Basis: **4px-Grid**. Alle Abstände sind Vielfache von 4.

| Token | px | Verwendung |
|---|---|---|
| `spacing-1` | 4 | Micro-Abstände, Icon-Gaps |
| `spacing-2` | 8 | Inline-Gaps, Badge-Padding |
| `spacing-3` | 12 | Kleine Gaps |
| `spacing-4` | 16 | Standard-Padding, Input-Padding |
| `spacing-6` | 24 | Card-Padding (S), Grid-Gutter |
| `spacing-8` | 32 | Card-Padding (M), Section-Gap |
| `spacing-10` | 40 | — |
| `spacing-12` | 48 | Section-Padding (XS) |
| `spacing-16` | 64 | Section-Padding (S) |
| `spacing-20` | 80 | Section-Padding (M, default) |
| `spacing-24` | 96 | — |
| `spacing-30` | 120 | Section-Padding (L) |
| `spacing-40` | 160 | Hero-Padding (XL) |

### Layout-Grid

| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Columns | 12 | 8 | 4 |
| Gutter | 24px | 20px | 16px |
| Margin | 80px | 40px | 20px |
| Max Width | 1280px | — | — |

---

## 5. Border Radius

| Token | Wert | Verwendung |
|---|---|---|
| `radius-sm` | 6px | Inputs, kleine Tags |
| `radius-md` | 12px | Kleine Cards, Tooltips |
| `radius-lg` | 20px | Standard Cards, Panels, Hero-Elemente |
| `radius-pill` | 9999px | Buttons, Badges |

> `radius-xl` (24px) und `radius-2xl` (32px) sind in Figma/Tokens Studio als Reserve für künftige große Elemente (z.B. Modals) angelegt, aber im Theme-Code (`snippets/css-variables.liquid`) noch nicht implementiert — dort deckt `radius-lg` (20px) aktuell den größten Anwendungsfall ab.

---

## 6. Schatten & Elevation

| Token | Wert | Verwendung |
|---|---|---|
| `shadow-sm` | `0 1px 4px rgba(9,25,45,.08)` | Subtle Cards, Inputs |
| `shadow-md` | `0 4px 16px rgba(9,25,45,.10)` | Standard Cards |
| `shadow-lg` | `0 8px 32px rgba(9,25,45,.14)` | Featured Elements |
| `shadow-xl` | `0 16px 64px rgba(9,25,45,.18)` | Modals, Drawers |
| `shadow-gold` | `0 4px 24px rgba(217,161,35,.35)` | Gold CTA-Glow |

**Elevation-Prinzip:** Je höher das Element in der Hierarchie, desto mehr Schatten. Schatten immer in `midnight-900` — niemals in Schwarz.

---

## 7. Komponenten

### Buttons

**Primary Button** — Haupt-Handlungsaufforderung
```
Background:   gold-500 (#D9A123)
Hover:        gold-300 (#FFCE60)
Text:         midnight-900 (#09192D)
Border-Radius: pill
Padding:      10px 20px
Font:         Wotfard SemiBold, 20px, +0.01em
Shadow:       shadow-gold
```

**Secondary Button (Ghost)**
```
Background:   transparent
Hover:        rgba(9,25,45, 0.05)
Text:         midnight-900
Border:       1.5px solid midnight-900
Border-Radius: pill
Padding:      10px 20px
Font:         Wotfard SemiBold, 20px, +0.01em
```

**Dark Surface Button** (auf dunklem Hintergrund)
```
Background:   rgba(255,255,255, 0.12)
Hover:        rgba(255,255,255, 0.22)
Text:         cream-50
Border:       1px solid rgba(255,255,255, 0.2)
Border-Radius: pill
```

### Badge / Pill
```
Background:   gold-500 oder violet-600
Text:         midnight-900 (auf Gold) / lavender-50 (auf Violet)
Border-Radius: pill
Padding:      3px 10px
Font:         Wotfard Bold, 11px, uppercase, +0.12em
```

### Card
```
Background:   cream-50 (#FEFCFA)
Border-Radius: radius-lg (20px)
Shadow:       shadow-md
Padding:      spacing-8 (32px)
```

---

## 8. Illustrationsstil

### Konzept
**Botanische Illustration trifft Naive Art** — detailreich aber lebendig, organisch und geerdet. Die Illustrationen zeigen: *Dies sind keine Monokulturen, das ist echter Mischwaldregenwald mit wilden Tieren.*

### Motive

**Fauna:**
- Jaguar (Symbol für Kraft und Wildheit)
- Tukan (leuchtende Farben, Kontrast zur Dichte des Waldes)
- Morpho-Schmetterling (Blau/Violet → passt zu Palette)
- Roter Pfeilgiftfrosch (kleine Details, Farbtupfer)
- Kapuzineraffe (Neugier, Verspieltheit → Caring)
- Scharlachara (Rot/Gold-Federn → Brand-Farben)

**Flora:**
- Kakaopod am Baum (Kernmotiv)
- Große Bananenblätter, Palmwedel
- Helikonien (tropische Blüten)
- Lianen, Moos, dichte Blattschicht
- Wassertropfen, Nebelschwaden

### Stil-Regeln

| Eigenschaft | Beschreibung |
|---|---|
| **Linienführung** | Organisch, leicht unregelmäßig — kein perfect-vector. 1–2pt Stroke. |
| **Detailgrad** | Mittel-hoch. Tiere müssen erkennbar sein, kein Cartoon. |
| **Farbgebung** | 2–3 Farben aus Palette: Midnight als Tiefe, Gold als Lichter, Violet als Schatten |
| **Textur** | Leichte Papier-/Körnung im Hintergrund (Authentizität & Wärme) |
| **Vollfarbe vermeiden** | Keine fotorealistische Vollfarbe — Palette bleibt dominant |

### Einsatzorte

| Ort | Format | Behandlung |
|---|---|---|
| Hero-Hintergrund | Großformatig, Fullscreen | Midnight overlay 50–60% darüber |
| Section Divider | Horizontaler Streifen, 120–200px hoch | Dschungel-Silhouette |
| Produkt-Cards | Klein, 80–120px | Tier-Motiv rechte untere Ecke, dezent |
| Blog-Artikel | Vignette als Kapitel-Trenner | 1 Tier pro Artikel, linke Seite |
| Verpackung | Ganzes Label als Illustration | Volle Palette, alle Tiere |

---

## 9. Iconographie

- **Stil:** Outline, 1.5px Stroke, Rounded Caps & Joins
- **Grid:** 24×24px (Standard) · 16×16px (Klein) · 32×32px (Groß)
- **Bibliothek:** [Phosphor Icons](https://phosphoricons.com/) (Regular Weight)
- **Custom Icons:** Kakaoschote, Kakaobohne, Zeremonie-Tasse → eigene SVGs

---

## 10. Fotografiestil

- **Keine** generischen Stock-Fotos
- Echter Ort: Kakaoplantagen in Ecuador, Mischwälder, Bauernhände
- Licht: goldenes Stundenlicht (warm, dramatisch), kein Studioblitz
- Farbgebung: leicht warm getönt, Kontrast betont — passt zu Goldpalette
- Menschen: authentisch, Arbeit zeigend, kein posiertes Lächeln
- Produktfotografie: dunkler Hintergrund (Midnight) oder warmes Holz/Ton

---

## Referenzdateien

| Datei | Inhalt |
|---|---|
| `design-tokens.json` | Alle Tokens im Tokens Studio Format |
| `DESIGN-SYSTEM.md` | Diese Datei |
| `assets/cocoa-bean.svg` | Kakaobohnen-Silhouette (Maske-Asset) |
