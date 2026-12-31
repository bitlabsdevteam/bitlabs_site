---
name: "BitLabs"
description: "Black ink on white, in light and dark, with vermilion only where a person decides."
colors:
  paper: "#f7f7f6"
  surface: "#ecedec"
  ink: "#17191a"
  muted-ink: "#55585a"
  line: "#d3d5d5"
  field-border: "#85898b"
  action: "#17191a"
  action-ink: "#ffffff"
  action-hover: "#3a3e41"
  surface-hover: "#e2e4e3"
  danger: "#a52414"
  approval: "#d3341b"
  deep: "#17191a"
  deep-panel: "#2a2d2f"
  dark-paper: "#111213"
  dark-surface: "#1e2022"
  dark-ink: "#f4f5f5"
  dark-muted-ink: "#b3b7b9"
  dark-line: "#34383a"
  dark-field-border: "#74797c"
  dark-action-hover: "#cfd3d4"
  dark-danger: "#ff9d8c"
  dark-end: "#060707"
  band-muted-ink: "#c4c7c8"
  band-line: "#4a4f52"
typography:
  display:
    fontFamily: "IBM Plex Sans, IBM Plex Sans JP, sans-serif"
    fontSize: "clamp(2.6rem, 5.3vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "IBM Plex Sans, IBM Plex Sans JP, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "IBM Plex Sans, IBM Plex Sans JP, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "IBM Plex Sans, IBM Plex Sans JP, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Sans, IBM Plex Sans JP, sans-serif"
    fontSize: "12px"
    letterSpacing: "0.12em"
  annotation:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "11px"
    letterSpacing: "0.04em"
  display-ja:
    fontFamily: "IBM Plex Sans JP, IBM Plex Sans, sans-serif"
    fontSize: "clamp(2.3rem, 4.8vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.025em"
rounded:
  control: "3px"
  panel: "3px"
spacing:
  field-gap: "8px"
  form-gap: "22px"
  section-mobile: "56px"
  section-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  field-control:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  status-label:
    textColor: "{colors.muted-ink}"
  surface-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  workflow-demo:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "30px 34px"
---

# Design System: BitLabs

## Overview

**Creative North Star: "Ink"**

Black ink on white, and the same design inverted. The approved direction (options A and D, December 2026) replaces the earlier charcoal-and-gold system. The hero image carries the idea: five cloths, each dipped in ink once more than the last, illustrating "Research depth."

**Key characteristics:**
- Neutral black, white, and grey in both themes. No gold, no blue.
- One colour, vermilion, reserved for a decision made by a person.
- Original ink-dyed artwork instead of stock or generated photography.
- IBM Plex Sans with IBM Plex Sans JP, one family across both languages.
- Full-width ink bands that break long pages into sections.

## Colors

CSS custom properties in `src/app/globals.css` are normative. `:root` holds the light theme and `.dark` the dark theme; frontmatter names prefixed `dark-` are the `.dark` values of the same token.

**Vermilion (`approval`)** echoes the red seal used for approval in Japan. Use it only where a person decides: "Human approval" in the system diagram on the home page and "A person decides" in the workflow demo on its research page. Never for links, buttons, or decoration. `tests/theme.spec.ts` checks this.

**Danger** is a separate functional red for form errors.

**Ink bands (`.ink-band`)** re-point the text, line, and action tokens inside them, so components need no special cases. Security uses `deep`; the closing section and footer use `end`.

## Themes

The site follows the visitor's device setting on first visit. The header toggle (inside the menu at 900px and below) overrides it and the choice is remembered. Both use `next-themes` with a class on `html`. Check every change in both themes.

## Imagery

Artwork lives in `public/images/ink` and is produced by `scripts/generate-artwork.py`. It is original and procedural. `cloth.webp` is transparent, so one file serves both themes; it is also the first frame and fallback of the 3D hero. Each product has a plate named after its id, in steadily darker ink: a branching plan with one path kept, repeated work with one gate, a voice waveform, contour lines settling on a minimum, and a rack of loaded cells. Enterprise AI has no product of its own, so it uses a wide plate of one new piece keyed into an existing structure. World models use a moving field with one part hidden and predicted. New products need a new plate in the same style.

Use real photographs for people and the office. Do not use stock or AI-generated people. The showreel component is kept but not mounted until the film is re-cut with the current logo and colours.

## Typography

Headings are regular weight with balanced wrapping. Labels are 14px, medium weight, sentence case. Do not place small uppercase labels above headings. Monospace is for code and identifiers only. Page headings go through `Phrased`, which keeps Japanese lines from breaking inside a word. Japanese headings keep looser line heights (h1 1.35, h2 1.45) and their own sizes.

## Layout

The shell is capped at 1280px, with side space of 48px on desktop, 32px at 1100px, 20px at 700px, and 16px at 360px. Sections have 96px vertical padding, 56px on mobile.

The hero text takes 44% of the shell beside the cloth, which runs to the viewport edge and stops following it on very wide screens. At 700px the cloth sits above the text. Products are five columns, becoming image-and-text rows at 900px. Services is one list: each service pairs a short description with its product plates, and the technical text sits in a closed "Technical details" block. The system diagram is horizontal, stacking vertically at 900px.

## Elevation and shape

No shadows on interface elements; depth comes from tone and thin rules. The only shadows are inside the cloth artwork. Corners are 3px.

## Components

- **Actions:** ink primary button, bordered secondary button, underlined text link. Minimum heights are 50px and 44px. Focus is a 2px outline offset by 5px.
- **Navigation:** the inquiry action is a filled button; the current page is underlined. Language links stay visible at every width.
- **Forms:** persistent labels, associated errors, polite announcements, and the hidden anti-spam field stay as they are.
- **System diagram:** static HTML nodes and arrows, readable without motion.
- **Motion:** one authored moment, the hero cloth. Everything else is a brief colour transition.
- **Hero cloth:** a 3D scene (`hero-cloth-scene.ts`) that lines up with `cloth.webp` and fades in over it after the page has loaded. Ink climbs in rounds, one more for each cloth, then the fabric settles into a held 3D pose. Everything is at rest within five seconds, so no pause control is needed (WCAG 2.2.2); after that only the pointer or scrolling stirs it. Do not add movement that runs by itself. The still image remains for reduced motion, data saving, no WebGL, and slow devices, so change both together.

## Do's and Don'ts

### Do:
- Keep the original BitLabs mark and lockup.
- Label synthetic examples and distinguish them from findings or client work.
- Keep English and Japanese content equivalent and server rendered.

### Don't:
- Don't explain the same idea twice on a page, or put more than one disclaimer beside an example.
- Don't put engineering terms such as KV cache or QLoRA outside "Technical details".
- Don't use vermilion for anything except a human decision.
- Don't turn every section into a card grid.
- Don't copy external brand assets, logos, copy, or proprietary visuals.
- Don't introduce unverified client claims, credentials, outcomes, or vendor logos.
